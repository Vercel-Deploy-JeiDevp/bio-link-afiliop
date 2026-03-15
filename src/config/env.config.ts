import { z } from 'zod';

const envSchema = z.object({
	// APPS
	NEXT_PUBLIC_APP_NAME: z.string().min(1),
});

const parsedEnv = envSchema.safeParse({
	NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME
});

if (!parsedEnv.success) {
	console.error("❌ Invalid environment variables:");
	console.error(parsedEnv.error.flatten().fieldErrors);
	throw new Error("Invalid environment variables");
}

const env = parsedEnv.data;

export const appConfig = {
	name: env.NEXT_PUBLIC_APP_NAME
}