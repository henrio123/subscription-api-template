import { z } from 'zod'

// Env validation. Strict format checks - misconfigured environments fail at boot.
// Note: .env.example uses neutral CHANGEME placeholders. Developers replace them in their local .env, where validation runs at runtime.
export const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  STRIPE_SECRET_KEY: z.string().startsWith('sk_', { message: 'STRIPE_SECRET_KEY must start with sk_' }),
  STRIPE_PUBLISHABLE_KEY: z.string().startsWith('pk_', { message: 'STRIPE_PUBLISHABLE_KEY must start with pk_' }),
  STRIPE_WEBHOOK_SECRET: z.string().startsWith('whsec_', { message: 'STRIPE_WEBHOOK_SECRET must start with whsec_' }),
  RESEND_API_KEY: z.string().startsWith('re_', { message: 'RESEND_API_KEY must start with re_' }),
  AUTH_SECRET: z.string().min(32, { message: 'AUTH_SECRET must be at least 32 characters' }),
  SENTRY_DSN: z.string().url().optional(),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.string().transform(Number).default('3000'),
  API_PORT: z.string().transform(Number).default('3001'),
  CORS_ORIGIN: z.string().default('http://localhost:3000'),
  REDIS_URL: z.string().url().optional(),
  AWS_ACCESS_KEY_ID: z.string().optional(),
  AWS_SECRET_ACCESS_KEY: z.string().optional(),
  AWS_REGION: z.string().default('us-east-1'),
  AWS_S3_BUCKET: z.string().optional(),
  DATADOG_API_KEY: z.string().optional(),
  DATADOG_APP_KEY: z.string().optional(),
  ENABLE_ANALYTICS: z.string().transform(val => val === 'true').default('true'),
  ENABLE_EMAIL_NOTIFICATIONS: z.string().transform(val => val === 'true').default('true'),
})

// Tenant configuration schema
export const tenantConfigSchema = z.object({
  name: z.string().min(1),
  domain: z.string().url(),
  stripeAccountId: z.string().optional(),
  features: z.object({
    analytics: z.boolean().default(true),
    emailNotifications: z.boolean().default(true),
    customBranding: z.boolean().default(false),
  }).default({}),
  subscriptionPlans: z.array(z.object({
    id: z.string(),
    name: z.string(),
    price: z.number().positive(),
    interval: z.enum(['month', 'year']),
    features: z.array(z.string()),
  })),
})

// Subscription schema
export const subscriptionSchema = z.object({
  id: z.string(),
  userId: z.string(),
  tenantId: z.string(),
  stripeCustomerId: z.string().optional(),
  stripeSubscriptionId: z.string().optional(),
  status: z.enum(['ACTIVE', 'CANCELED', 'PAST_DUE', 'UNPAID', 'TRIAL']),
  planId: z.string(),
  planName: z.string(),
  price: z.number().positive(),
  currency: z.string().default('USD'),
  interval: z.string().default('month'),
  currentPeriodStart: z.date().optional(),
  currentPeriodEnd: z.date().optional(),
  cancelAtPeriodEnd: z.boolean().default(false),
})

// User schema
export const userSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  name: z.string().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
})

// API response schemas
export const apiResponseSchema = z.object({
  success: z.boolean(),
  data: z.unknown().optional(),
  error: z.string().optional(),
})

export type EnvConfig = z.infer<typeof envSchema>
export type TenantConfig = z.infer<typeof tenantConfigSchema>
export type Subscription = z.infer<typeof subscriptionSchema>
export type User = z.infer<typeof userSchema>
export type ApiResponse = z.infer<typeof apiResponseSchema>

// Validate environment variables
export function validateEnv() {
  return envSchema.parse(process.env)
}
