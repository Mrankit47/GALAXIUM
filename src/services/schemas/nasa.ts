import { z } from 'zod';

/**
 * NASA APOD (Astronomy Picture of the Day) Schema
 */
export const ApodSchema = z.object({
  date: z.string(),
  explanation: z.string(),
  hdurl: z.string().optional(),
  media_type: z.enum(['image', 'video']),
  service_version: z.string(),
  title: z.string(),
  url: z.string(),
  copyright: z.string().optional(),
});

export type ApodData = z.infer<typeof ApodSchema>;
