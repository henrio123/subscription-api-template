export interface SubscriptionConfig {
  apiUrl: string
  tenantId: string
  stripePublishableKey: string
}

export interface CheckoutOptions {
  planId: string
  successUrl?: string
  cancelUrl?: string
  customerEmail?: string
  metadata?: Record<string, string>
}

export interface ManagerOptions {
  customerId?: string
  subscriptionId?: string
  onUpdate?: (subscription: any) => void
  onCancel?: () => void
}

export interface PaywallOptions {
  plans: Array<{
    id: string
    name: string
    price: number
    interval: string
    features: string[]
  }>
  currentPlanId?: string
  onSelect?: (planId: string) => void
}

export interface Subscription {
  id: string
  status: 'active' | 'canceled' | 'past_due' | 'unpaid' | 'trial'
  planId: string
  planName: string
  price: number
  currency: string
  interval: string
  currentPeriodStart: Date
  currentPeriodEnd: Date
  cancelAtPeriodEnd: boolean
}

export interface Customer {
  id: string
  email: string
  name?: string
  subscriptions: Subscription[]
}
