import { z } from "zod";

const publicEnvSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z
    .string()
    .url()
    .default("https://arthtechsupports.com"),
  NEXT_PUBLIC_SITE_NAME: z.string().min(1).default("Arthtech Supports"),
  NEXT_PUBLIC_API_BASE_URL: z.string().url().optional(),
});

const parsedPublicEnv = publicEnvSchema.safeParse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_SITE_NAME: process.env.NEXT_PUBLIC_SITE_NAME,
  NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || undefined,
});

if (!parsedPublicEnv.success) {
  throw new Error(
    `Invalid public environment variables: ${parsedPublicEnv.error.message}`
  );
}

export const publicEnv = parsedPublicEnv.data;
