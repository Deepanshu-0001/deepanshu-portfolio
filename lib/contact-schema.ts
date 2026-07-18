import { z } from 'zod';

const optionalShortText = z
  .string()
  .trim()
  .max(120, 'Please use 120 characters or fewer.')
  .optional()
  .or(z.literal(''));

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name.')
    .max(80, 'Please use 80 characters or fewer.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(160),
  phone: optionalShortText,
  company: optionalShortText,
  service: z
    .string()
    .trim()
    .min(2, 'Please select a service.')
    .max(120),
  estimatedBudget: optionalShortText,
  projectTimeline: optionalShortText,
  message: z
    .string()
    .trim()
    .min(20, 'Please provide at least 20 characters.')
    .max(5000, 'Please use 5,000 characters or fewer.'),
  consent: z
    .boolean()
    .refine(
      function consentProvided(value) {
        return value;
      },
      {
        message: 'Consent is required before submitting.',
      }
    ),
  website: z
    .string()
    .max(0, 'Spam protection triggered.')
    .optional()
    .or(z.literal('')),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
