# SaaS Business Model — Running LIO API as a Service

LIO API is not just a self-hosted gateway. It's a **complete SaaS platform** that lets you offer Chinese AI model access to your own users. You deploy it once, configure Chinese provider channels with your API keys, and your users can sign up, create API tokens, and start making requests — all through a single OpenAI-compatible endpoint.

---

## How It Works

```
You (Operator)
     │
     ├── 1. Deploy LIO API (Fly.io / Render / your own server)
     ├── 2. Configure Chinese provider channels
     │      (add YOUR API keys for DeepSeek, Qwen, Kimi, etc.)
     ├── 3. Set up Stripe for payments
     │
     └── Your Users (US developers)
            │
            ├── Browser → https://your-domain.com
            │     ├── Register / Login
            │     ├── Create API Token (sk-xxx)
            │     ├── Top up balance / Subscribe to a plan
            │     └── View usage analytics
            │
            └── OpenAI SDK → https://your-domain.com/v1/...
                  └── Authorization: Bearer sk-xxx
                        │
                        ▼
                  LIO API routes to DeepSeek / Qwen / Kimi / etc.
```

---

## The Business Opportunity

Chinese LLMs are **5-50x cheaper** than equivalent US models. By bundling access to these models through your own LIO API instance, you can:

- **Offer competitive pricing**: Even with a 2-3x markup, your prices beat OpenAI directly
- **One-click integration**: Your users use any OpenAI SDK — zero migration friction
- **Managed access**: Users don't need Chinese bank accounts or phone numbers
- **Recurring revenue**: Subscriptions or pay-as-you-go via Stripe

### Example Pricing Strategy

| Model | Your Cost (per 1M tokens) | Your Price (2x markup) | OpenAI Equivalent Price | User Savings |
|-------|------------------------:|----------------------:|------------------------:|------------:|
| DeepSeek R1 | $0.55 | $1.10 | o1: $15.00 | **93%** |
| Qwen-Plus | $0.80 | $1.60 | GPT-4o: $5.00 | **68%** |
| Doubao Pro 1.5 | $0.40 | $0.80 | GPT-4o-mini: $0.60 | **-33%** (but higher quality) |
| Kimi K2 | $1.20 | $2.40 | GPT-4o: $5.00 | **52%** |

---

## Built-In Platform Features

LIO API comes with everything you need to run a production API service:

### User Management

| Feature | Endpoint / UI | Description |
|---------|--------------|-------------|
| Self-registration | `/api/user/register` | Users can register with email/password |
| Password login | `/api/user/login` | Standard login with optional 2FA |
| OAuth login | GitHub, Discord, Telegram, LinuxDO, OIDC | Social login for users |
| Passkey login | WebAuthn | Passwordless login |
| Admin controls | Dashboard | Approve, suspend, manage users |
| User groups | Dashboard | Group users by tier/plan |

### Token & API Access

| Feature | Description |
|---------|-------------|
| Token creation | Users create API tokens from dashboard |
| Token permissions | Restrict tokens to specific models or groups |
| Token expiration | Set expiry dates for tokens |
| Usage tracking | Per-token and per-user token counting |
| Rate limiting | Per-user and per-model rate limits |

### Billing & Payments

| Feature | Provider | Description |
|---------|----------|-------------|
| One-time top-up | Stripe | Users add funds to their balance |
| Subscriptions | Stripe | Recurring monthly plans |
| Webhook handling | Stripe | Automatic balance updates on payment |
| EPay (China) | go-epay | Alternative payment for Chinese users |
| Quota deduction | Built-in | Automatic per-request cost deduction |
| Affiliate transfers | Built-in | Transfer quota between users |

### Operations

| Feature | Description |
|---------|-------------|
| Dashboard | Web UI for managing channels, users, tokens |
| Channel management | Add/remove/edit provider API keys |
| Model pricing | Set custom pricing per model per user group |
| Logging | Request logs, error logs, audit logs |
| Analytics | Usage charts, revenue tracking |
| Multi-node | Distributed deployment with Redis |

---

## Getting Started as an Operator

### 1. Deploy

```bash
docker run --name new-api -d --restart always \
  -p 3000:3000 \
  -e TZ=America/New_York \
  -e SESSION_SECRET=your-random-string \
  -e BATCH_UPDATE_ENABLED=true \
  -v ./data:/data \
  calciumion/new-api:latest
```

### 2. Configure Channels

- Open the dashboard at `http://localhost:3000`
- Log in with the default admin account
- Go to **Channels → Add Channel**
- Add each Chinese provider's API key

### 3. Enable User Registration

Set environment variables:
```bash
REGISTER_ENABLED=true
PASSWORD_REGISTER_ENABLED=true
```

Or enable it in the dashboard: **Settings → Operation Settings**

### 4. Set Up Stripe

- Create a Stripe account
- Set `STRIPE_SECRET_KEY` and `STRIPE_PUBLISHABLE_KEY` environment variables
- Configure pricing in the dashboard: **Settings → Pricing**

### 5. Your Users Can Now

1. Visit `https://your-domain.com`
2. Register an account
3. Create an API token
4. Make requests with any OpenAI SDK

---

## End-User Experience

### Registration
Users visit your site, click "Register", fill in their email and password, and log in immediately (or wait for admin approval, depending on your settings).

### Creating a Token
In the dashboard, users go to **Tokens → Add Token**, give it a name, and optionally restrict it to specific models. The token starts with `sk-`.

### Making API Calls
Users use standard OpenAI SDKs — just change the `base_url`:

```python
from openai import OpenAI
client = OpenAI(
    base_url="https://your-domain.com/v1",
    api_key="sk-xxxxxxxx"
)
```

### Checking Usage
Users can see their token usage, remaining balance, and billing history in the dashboard.

---

## Marketing Hook for Your Users

> **"Access DeepSeek R1, Qwen-Max, Kimi K2, and 12+ other Chinese AI models through a single OpenAI-compatible API — no Chinese bank account, no VPN, no separate SDKs needed. Pay as you go via Stripe."**

---

> **Next**: See the [Channel Setup Guide](./configuration/channel-setup.md) for provider configuration details.
