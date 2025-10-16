/**
 * Environment variable validation utilities
 */

type RequiredEnvVars = {
  POSTGRES_URL: string;
  AUTH_SECRET: string;
};

type OptionalEnvVars = {
  REDIS_URL?: string;
  NEXTAUTH_URL?: string;
  NODE_ENV?: string;
};

/**
 * Validates required environment variables at runtime
 * @throws Error if any required environment variable is missing
 */
export function validateEnvVars(): RequiredEnvVars & OptionalEnvVars {
  const required: (keyof RequiredEnvVars)[] = ['POSTGRES_URL', 'AUTH_SECRET'];
  const missing: string[] = [];

  for (const key of required) {
    if (!process.env[key]) {
      missing.push(key);
    }
  }

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(', ')}`
    );
  }

  return {
    POSTGRES_URL: process.env.POSTGRES_URL!,
    AUTH_SECRET: process.env.AUTH_SECRET!,
    REDIS_URL: process.env.REDIS_URL,
    NEXTAUTH_URL: process.env.NEXTAUTH_URL,
    NODE_ENV: process.env.NODE_ENV,
  };
}

/**
 * Get environment variables with validation
 * Use this function to safely access environment variables
 */
export function getEnvVars() {
  try {
    return validateEnvVars();
  } catch (error) {
    console.error('Environment validation failed:', error);
    throw error;
  }
}
