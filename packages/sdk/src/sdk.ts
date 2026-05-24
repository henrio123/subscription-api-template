import type { SubscriptionConfig, Subscription, Customer } from './types'

export class SubscriptionSDK {
  private config: SubscriptionConfig

  constructor(config: SubscriptionConfig) {
    this.config = config
  }

  async createCheckoutSession(options: {
    planId: string
    customerEmail?: string
    successUrl?: string
    cancelUrl?: string
    metadata?: Record<string, string>
  }) {
    const response = await fetch(`${this.config.apiUrl}/api/checkout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        tenantId: this.config.tenantId,
        ...options,
      }),
    })

    if (!response.ok) {
      throw new Error('Failed to create checkout session')
    }

    return response.json()
  }

  async getSubscription(subscriptionId: string): Promise<Subscription> {
    const response = await fetch(`${this.config.apiUrl}/api/subscriptions/${subscriptionId}`)
    
    if (!response.ok) {
      throw new Error('Failed to fetch subscription')
    }

    return response.json() as Promise<Subscription>
  }

  async cancelSubscription(subscriptionId: string, cancelAtPeriodEnd = true) {
    const response = await fetch(`${this.config.apiUrl}/api/subscriptions/${subscriptionId}/cancel`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ cancelAtPeriodEnd }),
    })

    if (!response.ok) {
      throw new Error('Failed to cancel subscription')
    }

    return response.json()
  }

  async getCustomer(customerId: string): Promise<Customer> {
    const response = await fetch(`${this.config.apiUrl}/api/customers/${customerId}`)
    
    if (!response.ok) {
      throw new Error('Failed to fetch customer')
    }

    return response.json() as Promise<Customer>
  }
}
