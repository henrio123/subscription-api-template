declare global {
  interface Window {
    location: Location
  }
  interface HTMLElement {
    attachShadow(init: ShadowRootInit): ShadowRoot
    shadowRoot: ShadowRoot | null
    getAttribute(name: string): string | null
  }
  interface ShadowRoot {
    innerHTML: string
    getElementById(elementId: string): HTMLElement | null
  }
  interface HTMLElement {
    addEventListener(type: string, listener: EventListener): void
  }
  var customElements: {
    define(name: string, constructor: CustomElementConstructor): void
  }
}

export class SubscriptionCheckout extends HTMLElement {
  private config: any

  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
  }

  connectedCallback() {
    this.config = JSON.parse(this.getAttribute('config') || '{}')
    this.render()
  }

  private render() {
    if (!this.shadowRoot) return

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }
        .checkout-container {
          padding: 20px;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          background: white;
        }
        .checkout-button {
          background: #3b82f6;
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 6px;
          cursor: pointer;
          font-size: 16px;
          font-weight: 500;
        }
        .checkout-button:hover {
          background: #2563eb;
        }
      </style>
      <div class="checkout-container">
        <h3>Subscribe to Premium</h3>
        <p>Get access to all features</p>
        <button class="checkout-button" id="checkout-btn">
          Start Subscription
        </button>
      </div>
    `

    const button = this.shadowRoot.getElementById('checkout-btn')
    if (button) {
      button.addEventListener('click', () => this.handleCheckout())
    }
  }

  private async handleCheckout() {
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          planId: this.getAttribute('plan-id'),
          tenantId: this.config.tenantId,
        }),
      })

      const data = await response.json() as { url: string }
      if (typeof window !== 'undefined') {
        window.location.href = data.url
      }
    } catch (error) {
      console.error('Checkout error:', error)
    }
  }
}

if (typeof customElements !== 'undefined') {
  customElements.define('subscription-checkout', SubscriptionCheckout)
}
