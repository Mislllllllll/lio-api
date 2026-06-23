# DeepSeek — Provider Guide

**Website**: [platform.deepseek.com](https://platform.deepseek.com)  
**API Base URL**: `https://api.deepseek.com`  
**Channel Type**: DeepSeek  
**Status**: Fully supported

---

## Overview

DeepSeek is the company behind the model that shook the AI world in late 2024. Their **DeepSeek R1** demonstrated reasoning capabilities matching OpenAI o1 at roughly 1/20th the cost, causing a historic stock market reaction and fundamentally changing the conversation about AI pricing. DeepSeek V3 and the newer V4 series offer state-of-the-art general chat at similarly aggressive prices.

DeepSeek is based in Hangzhou, China, but their APIs are fully accessible from the US without a VPN.

**Key Differentiators:**
- World-class reasoning at 10-20x lower cost than OpenAI o1
- Open-weight models (V3, R1 weights are publicly available)
- Extremely fast inference
- Strong coding and math capabilities

---

## Supported Models

| Model ID | Type | Description |
|----------|------|-------------|
| `deepseek-chat` | Chat (V3) | General-purpose chat model. Best for most use cases. |
| `deepseek-reasoner` | Reasoning (R1) | Chain-of-thought reasoning model. Excels at math, logic, coding. |
| `deepseek-v4-flash` | Chat (V4) | Fast, cost-efficient V4 variant. |
| `deepseek-v4-flash-none` | Chat (V4) | Flash variant without chain-of-thought. |
| `deepseek-v4-flash-max` | Chat (V4) | Maximum-quality flash variant. |
| `deepseek-v4-pro` | Chat (V4) | Premium V4 model. |
| `deepseek-v4-pro-none` | Chat (V4) | Pro variant without chain-of-thought. |
| `deepseek-v4-pro-max` | Chat (V4) | Maximum-quality pro variant. |

---

## Configuration

### 1. Get Your API Key
- Sign up at [platform.deepseek.com](https://platform.deepseek.com)
- Navigate to the API keys section
- Create a new API key

### 2. Add Channel in LIO API
- Open the LIO API dashboard (`http://localhost:3000`)
- Go to **Channels → Add Channel**
- Set **Type** to `DeepSeek`
- Enter your DeepSeek API key
- (Optional) Set a custom name and model list
- Save

### 3. Create a Token
- Go to **Tokens → Add Token**
- Select the DeepSeek channel (or let it auto-route)
- Save and copy the token key (starts with `sk-`)

---

## Usage Examples

### Chat Completion (DeepSeek-Chat)

```bash
curl http://localhost:3000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer sk-your-new-api-token" \
  -d '{
    "model": "deepseek-chat",
    "messages": [
      {"role": "system", "content": "You are a helpful assistant."},
      {"role": "user", "content": "Explain quantum computing in simple terms."}
    ]
  }'
```

### Reasoning (DeepSeek-Reasoner)

```bash
curl http://localhost:3000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer sk-your-new-api-token" \
  -d '{
    "model": "deepseek-reasoner",
    "messages": [
      {"role": "user", "content": "How many Rs are in the word strawberry?"}
    ]
  }'
```

The response will include a `reasoning_content` field showing the model's chain-of-thought.

### Python (OpenAI SDK)

```python
from openai import OpenAI

client = OpenAI(
    base_url="http://localhost:3000/v1",
    api_key="sk-your-new-api-token"
)

response = client.chat.completions.create(
    model="deepseek-reasoner",
    messages=[{"role": "user", "content": "Solve: x^2 + 5x + 6 = 0"}]
)
print(response.choices[0].message.content)
```

### JavaScript (OpenAI SDK)

```javascript
import OpenAI from 'openai';

const client = new OpenAI({
  baseURL: 'http://localhost:3000/v1',
  apiKey: 'sk-your-new-api-token'
});

const response = await client.chat.completions.create({
  model: 'deepseek-chat',
  messages: [{ role: 'user', content: 'Hello!' }]
});
```

---

## Pricing (Approximate)

| Model | Input (per 1M tokens) | Output (per 1M tokens) | Cache Hit |
|-------|----------------------:|-----------------------:|----------:|
| deepseek-chat | $0.27 | $1.10 | $0.07 |
| deepseek-reasoner | $0.55 | $2.19 | $0.14 |
| deepseek-v4-flash | $0.30 | $1.50 | - |
| deepseek-v4-pro | $0.50 | $2.50 | - |

*Prices are in USD and approximate. Check DeepSeek's official page for current rates.*

---

## Tips

- DeepSeek R1 (reasoner) works best with detailed, explicit instructions
- For coding, `deepseek-reasoner` is often superior to `deepseek-chat`
- The reasoning model supports streaming — the `reasoning_content` field streams in real-time
- DeepSeek has excellent English proficiency despite being a Chinese company
- Consider using `deepseek-chat` for general tasks and `deepseek-reasoner` only when you need deep reasoning to save costs

---

> **Back to [Provider Index](../index.md)**
