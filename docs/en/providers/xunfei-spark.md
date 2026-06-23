# iFlyTek Spark — Provider Guide

**Website**: [xinghuo.xfyun.cn](https://xinghuo.xfyun.cn)  
**API Base URL**: Configured per model (iFlyTek uses a custom auth flow)  
**Channel Type**: Xunfei  
**Status**: Fully supported

---

## Overview

**iFlyTek** (科大讯飞) is China's leader in **voice and speech technology** — the company's core competency spans decades. Their **Spark** (星火/Xinghuo) model family is optimized for voice interaction, multimodal understanding, and education applications. iFlyTek's models excel at Chinese speech recognition, voice interaction, and tasks requiring deep Chinese cultural/language knowledge.

**Key Differentiators:**
- Best-in-class Chinese speech recognition and voice interaction
- Multimodal (text + voice + image)
- Strong in education and knowledge domains
- Deep Chinese language expertise
- Mature enterprise ecosystem

---

## Supported Models

| Model ID | Type | Description |
|----------|------|-------------|
| `SparkDesk` | Chat | Default Spark model |
| `SparkDesk-v4.0` | Chat | Latest version |
| `SparkDesk-v3.5` | Chat | Mature, well-tested version |
| `SparkDesk-v3.1` | Chat | Previous generation |
| `SparkDesk-v2.1` | Chat | Earlier version |
| `SparkDesk-v1.1` | Chat | Original model |

---

## Configuration

### 1. Get Your API Key
- Register at [xinghuo.xfyun.cn](https://xinghuo.xfyun.cn)
- Create a new application
- Obtain your **APPID**, **APIKey**, and **APISecret**

### 2. Add Channel in LIO API
- Open the LIO API dashboard
- Go to **Channels → Add Channel**
- Set **Type** to `Xunfei`
- Enter your iFlyTek credentials
- Save

### 3. Create Token and Use

---

## Usage Example

```bash
curl http://localhost:3000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer sk-your-new-api-token" \
  -d '{
    "model": "SparkDesk-v4.0",
    "messages": [
      {"role": "user", "content": "Explain neural networks."}
    ]
  }'
```

---

## Tips

- iFlyTek Spark is best suited for Chinese-language applications and voice interaction
- The model uses a custom WebSocket protocol natively, but LIO API handles the translation to OpenAI format transparently
- Spark has excellent performance on Chinese language understanding and generation
- For voice applications, consider pairing Spark (understanding) with MiniMax (synthesis)

---

> **Back to [Provider Index](../index.md)**
