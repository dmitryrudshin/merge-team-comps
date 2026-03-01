import { z } from "zod";

const REQUIRED = z.string().trim().min(1);
const OPTIONAL = z.string().optional();

const envSchema = z.object({
  DATABASE_URL: REQUIRED,
  ADMIN_PASSWORD: REQUIRED,
  NEXT_PUBLIC_ANALYTICS_SCRIPT_SRC: OPTIONAL,
  NEXT_PUBLIC_ANALYTICS_WEBSITE_ID: OPTIONAL,
});

export const env = envSchema.parse(process.env);
