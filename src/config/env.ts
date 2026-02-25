import { z } from "zod";

const REQUIRED = z.string().trim().min(1);

const envSchema = z.object({
  DB_HOST: REQUIRED,
  DB_USER: REQUIRED,
  DB_PASSWORD: REQUIRED,
  DB_NAME: REQUIRED,
  DB_PORT: z.coerce.number(),
  DATABASE_URL: REQUIRED,
  NEXT_PUBLIC_ANALYTICS_SCRIPT_SRC: REQUIRED,
  NEXT_PUBLIC_ANALYTICS_WEBSITE_ID: REQUIRED,
}).transform((env) => {
  if (env.DATABASE_URL.includes("${")) {
    env.DATABASE_URL = `postgresql://${env.DB_USER}:${env.DB_PASSWORD}@${env.DB_HOST}:${env.DB_PORT}/${env.DB_NAME}`;
  }
  return env;
});

export const env = envSchema.parse(process.env);
