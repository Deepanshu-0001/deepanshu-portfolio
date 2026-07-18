'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  useForm,
  type FieldError,
} from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { LoaderCircle, Send } from 'lucide-react';
import { services } from '@/data/site';
import {
  contactSchema,
  type ContactFormValues,
} from '@/lib/contact-schema';
import { trackEvent } from '@/components/client-shell';

function ErrorMessage({ error }: { error?: FieldError }) {
  if (!error) {
    return null;
  }

  return (
    <p className="mt-2 text-sm font-medium text-red-500" role="alert">
      {error.message}
    </p>
  );
}

export function ContactForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      company: '',
      service: '',
      estimatedBudget: '',
      projectTimeline: '',
      message: '',
      consent: false,
      website: '',
    },
  });

  async function submit(values: ContactFormValues) {
    setServerError('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      });

      const body = (await response.json()) as {
        message?: string;
      };

      if (!response.ok) {
        throw new Error(
          body.message || 'The enquiry could not be submitted.'
        );
      }

      trackEvent('contact_form_submission', {
        service: values.service,
      });

      router.push('/thank-you');
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : 'An unexpected error occurred.'
      );
    }
  }

  return (
    <form
      noValidate
      className="surface grid gap-5 p-6 sm:p-8"
      onSubmit={handleSubmit(submit)}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <label>
          <span className="label">Name *</span>
          <input
            className="field"
            autoComplete="name"
            {...register('name')}
          />
          <ErrorMessage error={errors.name} />
        </label>

        <label>
          <span className="label">Email *</span>
          <input
            type="email"
            className="field"
            autoComplete="email"
            {...register('email')}
          />
          <ErrorMessage error={errors.email} />
        </label>

        <label>
          <span className="label">Phone number</span>
          <input
            type="tel"
            className="field"
            autoComplete="tel"
            {...register('phone')}
          />
          <ErrorMessage error={errors.phone} />
        </label>

        <label>
          <span className="label">Company</span>
          <input
            className="field"
            autoComplete="organization"
            {...register('company')}
          />
          <ErrorMessage error={errors.company} />
        </label>

        <label>
          <span className="label">Service required *</span>
          <select className="field" {...register('service')}>
            <option value="">Select a service</option>
            {services.map(function renderService(service) {
              return (
                <option key={service.slug} value={service.title}>
                  {service.title}
                </option>
              );
            })}
          </select>
          <ErrorMessage error={errors.service} />
        </label>

        <label>
          <span className="label">Estimated budget</span>
          <select className="field" {...register('estimatedBudget')}>
            <option value="">Prefer not to say</option>
            <option value="Under INR 50,000">Under INR 50,000</option>
            <option value="INR 50,000–1,50,000">
              INR 50,000–1,50,000
            </option>
            <option value="INR 1,50,000–5,00,000">
              INR 1,50,000–5,00,000
            </option>
            <option value="Above INR 5,00,000">
              Above INR 5,00,000
            </option>
            <option value="Need guidance">Need guidance</option>
          </select>
          <ErrorMessage error={errors.estimatedBudget} />
        </label>

        <label className="md:col-span-2">
          <span className="label">Project timeline</span>
          <input
            className="field"
            placeholder="For example: within 8–12 weeks"
            {...register('projectTimeline')}
          />
          <ErrorMessage error={errors.projectTimeline} />
        </label>

        <label className="md:col-span-2">
          <span className="label">Project details *</span>
          <textarea
            className="field min-h-40 resize-y"
            placeholder="Describe the problem, desired outcome and any important constraints."
            {...register('message')}
          />
          <ErrorMessage error={errors.message} />
        </label>
      </div>

      <label className="sr-only" aria-hidden="true">
        Website
        <input
          tabIndex={-1}
          autoComplete="off"
          {...register('website')}
        />
      </label>

      <label className="flex items-start gap-3 text-sm leading-6 text-[var(--muted)]">
        <input
          type="checkbox"
          className="mt-1 size-4 accent-sky-400"
          {...register('consent')}
        />
        <span>
          I consent to the use of this information for responding to my
          enquiry. *
        </span>
      </label>
      <ErrorMessage error={errors.consent} />

      {serverError ? (
        <div
          className="rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-sm font-medium text-red-500"
          role="alert"
        >
          {serverError}
        </div>
      ) : null}

      <button
        type="submit"
        className="btn-primary w-fit"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <LoaderCircle
            className="size-4 animate-spin"
            aria-hidden="true"
          />
        ) : (
          <Send className="size-4" aria-hidden="true" />
        )}
        {isSubmitting ? 'Submitting…' : 'Send enquiry'}
      </button>
    </form>
  );
}
