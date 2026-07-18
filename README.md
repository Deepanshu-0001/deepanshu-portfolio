# Deepanshu Kumar Prajapati Portfolio

Production-oriented personal portfolio built with Next.js, TypeScript,
Tailwind CSS, Motion, React Hook Form, Zod and Resend.

## Requirements

- Node.js 20.9 or newer
- npm
- A Resend account and verified sending domain for production email
- A Vercel account for the recommended deployment workflow

## Local setup

1. Copy the example environment file:

   cp .env.example .env.local

2. Update NEXT_PUBLIC_SITE_URL and the contact values.

3. Install dependencies:

   npm install

4. Start development:

   npm run dev

5. Open http://localhost:3000

The predev and prebuild scripts generate safe placeholder assets when the
expected files do not already exist.

## Validation commands

Run all static checks:

   npm run typecheck
   npm run lint
   npm run build

Run the combined check:

   npm run check

## Environment variables

NEXT_PUBLIC_SITE_URL  
Canonical production origin without a trailing slash.

CONTACT_TO_EMAIL  
Private destination for contact-form notifications.

CONTACT_FROM_EMAIL  
Verified Resend sender, for example:
Portfolio <portfolio@yourdomain.com>

RESEND_API_KEY  
Private Resend API key. Never expose it with a NEXT_PUBLIC prefix.

NEXT_PUBLIC_CONTACT_EMAIL  
Displayed professional email address.

NEXT_PUBLIC_PHONE  
Optional displayed business phone number.

NEXT_PUBLIC_WHATSAPP_URL  
Full approved WhatsApp enquiry URL.

NEXT_PUBLIC_SCALLAR_URL  
Scallar IT Solution website URL.

NEXT_PUBLIC_GITHUB_URL  
Public GitHub profile URL.

NEXT_PUBLIC_INSTAGRAM_URL  
Optional professional Instagram URL.

NEXT_PUBLIC_CALENDLY_URL  
Optional consultation-booking URL.

NEXT_PUBLIC_GA_ID  
Optional Google Analytics 4 measurement ID.

NEXT_PUBLIC_GTM_ID  
Optional Google Tag Manager container ID.

NEXT_PUBLIC_CLARITY_ID  
Optional Microsoft Clarity project ID.

NEXT_PUBLIC_LINKEDIN_PARTNER_ID  
Optional LinkedIn Insight Tag partner ID.

Optional analytics load only after consent.

## Contact-form architecture

The form includes:

- React Hook Form client handling
- Shared Zod validation
- Server-side Zod validation
- Honeypot field
- Same-origin validation in production
- Basic per-IP in-memory rate limiting
- HTML escaping before email generation
- Safe error responses
- Resend email delivery

The included rate limiter is appropriate as an application-level fallback.
For distributed or high-volume serverless deployment, replace the in-memory
map with a shared store such as Vercel KV or Upstash Redis.

The form returns a configuration error in production if Resend variables are
missing instead of pretending that an email was delivered.

## Photo replacement

The default image is a clearly labelled SVG placeholder.

1. Prepare Deepanshu's real professional photograph.
2. Crop it close to a 4:5 portrait ratio.
3. Export an optimized WebP file.
4. Save it at:

   public/images/deepanshu-kumar-prajapati.webp

5. Open data/site.ts.
6. Change profileImage from:

   /images/profile-placeholder.svg

   to:

   /images/deepanshu-kumar-prajapati.webp

Keep the existing descriptive alt text unless the image context changes.

A high-quality source around 1000 to 1400 pixels wide is normally sufficient.
Do not upscale a small photograph.

## Resume replacement

The asset script creates a valid placeholder PDF only when the expected file
does not exist.

Replace:

   public/resume/deepanshu-kumar-prajapati-resume.pdf

with the verified professional resume using the same filename.

The generator will not overwrite the replacement.

## Content editing

All primary content is stored in data/site.ts.

Edit this module to update:

- Personal information
- Profile image path
- Resume path
- Social links
- Company information
- Roles
- Navigation
- Education
- Experience
- Skills and self-assessed levels
- Services
- Projects
- Achievements
- Testimonials
- Blog posts

The exported TypeScript types define the CMS contract. A future Sanity,
Contentful or Strapi adapter can return the same structures without changing
the presentational components.

## Publishing blog articles

Every starter article is deliberately marked as a draft.

Before publication:

1. Complete editorial and factual review.
2. Add an ISO publication date, for example 2026-08-01.
3. Add an updated date when applicable.
4. Set isDraft to false.
5. Run npm run build.
6. Confirm the article appears in sitemap.xml and rss.xml.
7. Test Article structured data.
8. Request indexing only after the canonical production page is live.

Draft articles are noindex and excluded from the sitemap and RSS feed.

## Updating project case studies

Before publishing a case study:

- Replace every bracketed result placeholder.
- Only add measurements supported by reports or client approval.
- Confirm project names may be published.
- Add permission-cleared screenshots.
- Add live and GitHub URLs only when public.
- Remove confidential implementation details.
- Confirm claims with the relevant client or project owner.

## Testimonials

The included testimonials are visibly labelled placeholders. They must never
be presented as real reviews.

For each verified testimonial add:

- Client name
- Designation
- Company
- Project
- Approved quotation
- Approved profile image
- LinkedIn or company website
- Written publication permission

## Vercel deployment

1. Push the repository to GitHub.
2. Import the repository into Vercel.
3. Select the Next.js framework preset.
4. Add all production environment variables.
5. Deploy.
6. Add the verified custom domain.
7. update NEXT_PUBLIC_SITE_URL to the final HTTPS origin.
8. Redeploy after changing the canonical URL.
9. Test the contact endpoint from the production domain.
10. Confirm security headers in browser developer tools.

Vercel automatically runs npm install and npm run build using vercel.json.

## Resend configuration

1. Add and verify the sending domain in Resend.
2. Create an API key restricted to the required sending permission.
3. Add RESEND_API_KEY to Vercel.
4. Set CONTACT_FROM_EMAIL to an address on the verified domain.
5. Set CONTACT_TO_EMAIL to the private destination.
6. Submit a test enquiry.
7. Confirm reply-to uses the visitor's email.
8. Review SPF, DKIM and DMARC configuration.

## Google Search Console

1. Deploy the final production domain.
2. Add a Domain property in Google Search Console.
3. Verify ownership using the supplied DNS TXT record.
4. Submit:

   https://your-domain.com/sitemap.xml

5. Inspect the home, project and published article URLs.
6. Test live URLs after major deployments.
7. Review Page indexing, Core Web Vitals and Enhancements.
8. Do not request indexing for draft articles.
9. Monitor canonical and redirect reports after migrations.

## GA4 and GTM

For direct GA4 integration:

1. Create a GA4 property and web stream.
2. Add NEXT_PUBLIC_GA_ID.
3. Accept analytics in the consent banner.
4. Confirm page_view and custom events in DebugView.
5. Mark meaningful events as key events where appropriate.

For Google Tag Manager:

1. Create a web container.
2. Add NEXT_PUBLIC_GTM_ID.
3. Configure GA4 inside GTM if GTM will be the primary deployment method.
4. Avoid installing duplicate GA4 configurations.
5. Configure triggers for dataLayer events.

Prepared events include:

- contact_form_submission
- whatsapp_click
- email_click
- linkedin_click
- resume_download
- project_view
- consultation_booking
- outbound_website_click
- article_share

## SEO checklist

- Replace example.com with the production domain.
- Add the final professional photograph.
- Replace the placeholder resume.
- Add verified contact information.
- Review each page title and description.
- Add final project URLs and screenshots.
- Replace result placeholders with verified evidence.
- Publish only completed blog articles.
- Validate Person, Organization, Article and Breadcrumb schema.
- Confirm canonical URLs.
- Confirm draft pages remain noindex.
- Test robots.txt and sitemap.xml.
- Test RSS output.
- Confirm one H1 per page.
- Review internal links.
- Check alt text.
- Create a suitable production Open Graph image.
- Verify the site in Search Console.
- Submit the sitemap.
- Check redirect behavior.
- Review index coverage after launch.

## Performance checklist

- Use an optimized WebP or AVIF profile photograph.
- Keep project screenshots correctly sized.
- Avoid adding autoplay video.
- Avoid unnecessary third-party scripts.
- Load optional analytics only after consent.
- Review image sizes values when layouts change.
- Test production rather than development performance.
- Review Largest Contentful Paint.
- Review Interaction to Next Paint.
- Review Cumulative Layout Shift.
- Test on a mid-range mobile device.
- Use the Vercel bundle analyzer before adding large dependencies.
- Keep Motion effects limited to meaningful interactions.
- Respect reduced-motion preferences.
- Review server and client component boundaries after new features.

## Security checklist

- Never commit .env.local.
- Rotate exposed API keys immediately.
- Verify the Resend sending domain.
- Keep Next.js and React patched.
- Run npm audit and review results.
- Keep the Content Security Policy updated when adding vendors.
- Remove unused analytics domains from the policy.
- Replace the in-memory limiter for distributed high-volume traffic.
- Keep server-side validation.
- Keep same-origin request validation.
- Escape untrusted content in email templates.
- Do not render user HTML.
- Validate every external link.
- Use rel="noopener noreferrer" for new-tab links.
- Review data retention.
- Add a verified privacy contact.
- Obtain permission for client assets and testimonials.
- Test security headers after deployment.

## Pre-launch content checklist

- Verify all dates.
- Verify education wording.
- Verify internship title and organization.
- Confirm every project may be publicly named.
- Confirm Scallar's final URL and logo.
- Add approved social profiles.
- Remove unused social icons.
- Replace every placeholder.
- Proofread on mobile and desktop.
- Test keyboard navigation.
- Test screen-reader labels.
- Submit the contact form.
- Download the resume.
- Check every outbound link.
