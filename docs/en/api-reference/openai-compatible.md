# API Reference — OpenAI-Compatible Interface

LIO API exposes a fully **OpenAI-compatible** API. Any client built for OpenAI can work with LIO API by simply changing the `base_url`.

---

## Quick Reference

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/v1/chat/completions` | POST | Chat completions (streaming and non-streaming) |
| `/v1/responses` | POST | OpenAI Responses API |
| `/v1/messages` | POST | Claude Messages format (routed to compatible providers) |
| `/v1/models` | GET | List available models |
| `/v1/images/generations` | POST | Image generation |
| `/v1/audio/speech` | POST | Text-to-speech |
| `/v1/audio/transcriptions` | POST | Speech-to-text |
| `/v1/embeddings` | POST | Text embeddings |
| `/v1/video/generations` | POST | Video generation |
| `/v1/realtime` | WebSocket | Real-time API sessions |
| `/v1/rerank` | POST | Reranking |

---

## Authentication

All requests require an API key in the `Authorization` header:

```
Authorization: Bearer sk-your-new-api-token
```

Tokens are created in the LIO API dashboard under **Tokens**.

---

## Chat Completions

**Endpoint**: `POST /v1/chat/completions`

Fully compatible with the [OpenAI Chat Completions API](https://platform.openai.com/docs/api-reference/chat).

### Request Body

```json
{
  "model": "deepseek-chat",
  "messages": [
    {"role": "system", "content": "You are a helpful assistant."},
    {"role": "user", "content": "Hello!"}
  ],
  "temperature": 0.7,
  "max_tokens": 1000,
  "stream": false
}
```

### Key Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `model` | string | **Required.** Model ID (e.g., `deepseek-chat`, `qwen-max`) |
| `messages` | array | **Required.** Array of message objects |
| `temperature` | number | Sampling temperature (0-2). Default: 1 |
| `max_tokens` | integer | Maximum tokens to generate |
| `stream` | boolean | Whether to stream the response. Default: false |
| `top_p` | number | Nucleus sampling parameter |
| `stop` | string/array | Stop sequences |

### Streaming

When `stream: true`, the response uses Server-Sent Events (SSE) with OpenAI-compatible chunk format:

```
data: {"id":"...","object":"chat.completion.chunk","choices":[{"delta":{"content":"Hello"},"index":0}]}

data: [DONE]
```

### Reasoning Content

For reasoning models (DeepSeek R1, QwQ-32B, Kimi K2-Thinking, etc.), the response includes a `reasoning_content` field:

```json
{
  "choices": [{
    "message": {
      "role": "assistant",
      "content": "The final answer is 3.",
      "reasoning_content": "Let me think step by step..."
    }
  }]
}
```

You can also enable `thinking_to_content` in channel settings to convert `reasoning_content` to `<think>` tags.

---

## Image Generation

**Endpoint**: `POST /v1/images/generations`

Compatible with [OpenAI Image API](https://platform.openai.com/docs/api-reference/images).

```bash
curl http://localhost:3000/v1/images/generations \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer sk-your-token" \
  -d '{
    "model": "jimeng_high_aes_general_v21_L",
    "prompt": "A mountain landscape at sunset",
    "n": 1,
    "size": "1024x1024"
  }'
```

---

## Text-to-Speech

**Endpoint**: `POST /v1/audio/speech`

```bash
curl http://localhost:3000/v1/audio/speech \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer sk-your-token" \
  -d '{
    "model": "speech-2.5-hd-preview",
    "input": "Hello world",
    "voice": "male-qn-qingse"
  }' \
  --output output.mp3
```

---

## Text Embeddings

**Endpoint**: `POST /v1/embeddings`

```bash
curl http://localhost:3000/v1/embeddings \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer sk-your-token" \
  -d '{
    "model": "text-embedding-v1",
    "input": "The quick brown fox jumps over the lazy dog"
  }'
```

---

## List Models

**Endpoint**: `GET /v1/models`

Returns all models available through your token's authorized channels.

---

## Error Handling

LIO API returns standard HTTP status codes:

| Code | Meaning |
|------|---------|
| 200 | Success |
| 400 | Bad request (invalid parameters) |
| 401 | Authentication error (invalid or missing API key) |
| 402 | Insufficient balance (quota exhausted) |
| 429 | Rate limit exceeded |
| 500 | Internal server error |
| 502 | Upstream provider error |

Error responses follow the OpenAI error format:

```json
{
  "error": {
    "message": "Insufficient balance",
    "type": "insufficient_quota",
    "code": 402
  }
}
```

---

## SDK Compatibility

Any OpenAI SDK can be used with LIO API by setting a custom `base_url`:

| Language | SDK | Configuration |
|----------|-----|---------------|
| Python | `openai` | `OpenAI(base_url="http://localhost:3000/v1", api_key="sk-...")` |
| JavaScript | `openai` | `new OpenAI({ baseURL: 'http://localhost:3000/v1', apiKey: 'sk-...' })` |
| Go | `openai-go` | Set `baseURL` to `http://localhost:3000/v1` |
| Java | `openai-java` | Set `baseUrl` to `http://localhost:3000/v1` |
| Ruby | `ruby-openai` | Set `uri_base` to `http://localhost:3000/v1` |
| cURL | - | Use `http://localhost:3000/v1` in the URL |
| LangChain | `langchain-openai` | Set `openai_api_base="http://localhost:3000/v1"` |

---

> **Back to [Documentation Home](../index.md)**
