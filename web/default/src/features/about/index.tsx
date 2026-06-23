/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { Markdown } from '@/components/ui/markdown'
import { Skeleton } from '@/components/ui/skeleton'
import { PublicLayout } from '@/components/layout'
import { getAboutContent } from './api'

function isValidUrl(value: string) {
  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

function isLikelyHtml(value: string) {
  return /<\/?[a-z][\s\S]*>/i.test(value)
}

const defaultAboutContent = `## About LIO API

LIO API is a **unified gateway for Chinese large language models**, built to simplify access to top-tier domestic models like DeepSeek, Tongyi Qianwen, and ERNIE.

### Our Mission
To make powerful Chinese AI accessible to global developers, teams, and businesses—with seamless integration, stable cross-border performance, and transparent pay-as-you-go pricing.

### Key Features
- 🔌 **One API, All Chinese Models**: Use a single OpenAI-compatible endpoint to access any model in our marketplace.
- 💰 **Pay-as-you-go Pricing**: No subscriptions, no minimums—only pay for the tokens you use.
- 🌍 **Global Network**: Optimized for low-latency access from Australia, Southeast Asia, and beyond.
- 🛡️ **Enterprise-Grade Security**: Rate limiting, usage monitoring, and automatic failover for reliability.

### Open Source Compliance
This service is a modified version of **[New API](https://github.com/QuantumNous/new-api)**, licensed under **AGPL v3.0**.
- Original Project: New API © 2026 QuantumNous
- Derivative Work: LIO API © 2026 LIO

### Contact
For support or partnerships:
- Email:  liousca@zohomail.com
- Website: https://liousa.site`

export function About() {
  const { t } = useTranslation()
  const { data, isLoading } = useQuery({
    queryKey: ['about-content'],
    queryFn: getAboutContent,
  })

  const rawContent = data?.data?.trim() ?? ''
  const hasContent = rawContent.length > 0
  const isUrl = hasContent && isValidUrl(rawContent)
  const isHtml = hasContent && !isUrl && isLikelyHtml(rawContent)

  if (isLoading) {
    return (
      <PublicLayout>
        <div className='mx-auto flex max-w-4xl flex-col gap-4 py-12'>
          <Skeleton className='h-8 w-[45%]' />
          <Skeleton className='h-4 w-full' />
          <Skeleton className='h-4 w-[90%]' />
          <Skeleton className='h-4 w-[80%]' />
        </div>
      </PublicLayout>
    )
  }

  if (!hasContent) {
    return (
      <PublicLayout>
        <div className='flex min-h-[60vh] items-start justify-center p-6 md:py-16'>
          <div className='max-w-4xl w-full'>
            <Markdown className='prose-neutral dark:prose-invert max-w-none'>
              {defaultAboutContent}
            </Markdown>
          </div>
        </div>
      </PublicLayout>
    )
  }

  if (isUrl) {
    return (
      <PublicLayout showMainContainer={false}>
        <iframe
          src={rawContent}
          className='h-[calc(100vh-3.5rem)] w-full border-0'
          title={t('About')}
        />
      </PublicLayout>
    )
  }

  return (
    <PublicLayout>
      <div className='mx-auto max-w-6xl px-4 py-8'>
        {isHtml ? (
          <div
            className='prose prose-neutral dark:prose-invert max-w-none'
            dangerouslySetInnerHTML={{ __html: rawContent }}
          />
        ) : (
          <Markdown className='prose-neutral dark:prose-invert max-w-none'>
            {rawContent}
          </Markdown>
        )}
      </div>
    </PublicLayout>
  )
}
