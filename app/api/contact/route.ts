import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { contactSchema } from '@/lib/contact-schema';

export const runtime = 'nodejs';

type RateRecord = {
  count: number;
  resetAt: number;
};

const rateStore = new Map<string, RateRecord>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT = 5;

function requestIdentifier(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const realIp = request.headers.get('x-real-ip');

  return (
    forwarded?.split(',')[0]?.trim() ||
    realIp ||
    'unknown'
  );
}

function isRateLimited(identifier: string): boolean {
  const now = Date.now();
  const record = rateStore.get(identifier);

  if (!record || record.resetAt <= now) {
    rateStore.set(identifier, {
      count: 1,
      resetAt: now + RATE_WINDOW_MS,
    });
    return false;
  }

  if (record.count >= RATE_LIMIT) {
    return true;
  }

  record.count += 1;
  rateStore.set(identifier, record);
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function cleanValue(value: string | undefined): string {
  return (value || '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();
}

export async function POST(request: Request) {
  const identifier = requestIdentifier(request);

  if (isRateLimited(identifier)) {
    return NextResponse.json(
      {
        message:
          'Too many enquiries were submitted from this connection. Please try again later.',
      },
      {
        status: 429,
        headers: {
          'Retry-After': '600',
        },
      }
    );
  }

  const origin = request.headers.get('origin');
  const requestOrigin = new URL(request.url).origin;

  if (
    process.env.NODE_ENV === 'production' &&
    origin &&
    origin !== requestOrigin
  ) {
    return NextResponse.json(
      {
        message: 'The request origin could not be verified.',
      },
      { status: 403 }
    );
  }

  let json: unknown;

  try {
    json = await request.json();
  } catch {
    return NextResponse.json(
      {
        message: 'Invalid request body.',
      },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json(
      {
        message: 'Please review the submitted fields.',
        issues: parsed.error.flatten(),
      },
      { status: 400 }
    );
  }

  if (parsed.data.website) {
    return NextResponse.json(
      {
        message: 'Enquiry accepted.',
      },
      { status: 200 }
    );
  }

  const data = {
    name: cleanValue(parsed.data.name),
    email: cleanValue(parsed.data.email),
    phone: cleanValue(parsed.data.phone),
    company: cleanValue(parsed.data.company),
    service: cleanValue(parsed.data.service),
    estimatedBudget: cleanValue(parsed.data.estimatedBudget),
    projectTimeline: cleanValue(parsed.data.projectTimeline),
    message: cleanValue(parsed.data.message),
  };

  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;

  if (!resendKey || !toEmail || !fromEmail) {
    if (process.env.NODE_ENV === 'production') {
      return NextResponse.json(
        {
          message:
            'Email delivery has not been configured. Please use LinkedIn or try again later.',
        },
        { status: 503 }
      );
    }

    console.info('Development contact submission', data);

    return NextResponse.json({
      message: 'Development enquiry accepted.',
    });
  }

  try {
    const resend = new Resend(resendKey);
    const rows = [
      ['Name', data.name],
      ['Email', data.email],
      ['Phone', data.phone || 'Not supplied'],
      ['Company', data.company || 'Not supplied'],
      ['Service', data.service],
      ['Budget', data.estimatedBudget || 'Not supplied'],
      ['Timeline', data.projectTimeline || 'Not supplied'],
    ]
      .map(function renderRow(row) {
        return (
          '<tr><th style="text-align:left;padding:8px;border:1px solid #dbe4ee">' +
          escapeHtml(row[0] || '') +
          '</th><td style="padding:8px;border:1px solid #dbe4ee">' +
          escapeHtml(row[1] || '') +
          '</td></tr>'
        );
      })
      .join('');

    await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: data.email,
      subject:
        'Portfolio enquiry: ' +
        data.service +
        ' — ' +
        data.name,
      html:
        '<h1>New portfolio enquiry</h1>' +
        '<table style="border-collapse:collapse">' +
        rows +
        '</table>' +
        '<h2>Message</h2>' +
        '<p style="white-space:pre-wrap">' +
        escapeHtml(data.message) +
        '</p>',
      text:
        'New portfolio enquiry\n\n' +
        'Name: ' +
        data.name +
        '\nEmail: ' +
        data.email +
        '\nPhone: ' +
        (data.phone || 'Not supplied') +
        '\nCompany: ' +
        (data.company || 'Not supplied') +
        '\nService: ' +
        data.service +
        '\nBudget: ' +
        (data.estimatedBudget || 'Not supplied') +
        '\nTimeline: ' +
        (data.projectTimeline || 'Not supplied') +
        '\n\nMessage:\n' +
        data.message,
    });

    return NextResponse.json({
      message: 'Enquiry submitted successfully.',
    });
  } catch (error) {
    console.error('Contact email error', error);

    return NextResponse.json(
      {
        message:
          'The enquiry could not be delivered. Please try again or use LinkedIn.',
      },
      { status: 502 }
    );
  }
}
