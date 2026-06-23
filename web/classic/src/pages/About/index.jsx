/*
Copyright (C) 2025 QuantumNous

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

import React, { useEffect, useState } from 'react';
import { API, showError } from '../../helpers';
import { marked } from 'marked';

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
- Website: https://liousa.site`;

const About = () => {
  const [about, setAbout] = useState('');
  const [aboutLoaded, setAboutLoaded] = useState(false);
  const currentYear = new Date().getFullYear();

  const displayAbout = async () => {
    const aboutFromStorage = localStorage.getItem('about');
    if (aboutFromStorage) {
      setAbout(aboutFromStorage);
      localStorage.removeItem('about');
    }
    const res = await API.get('/api/about');
    const { success, message, data } = res.data;
    if (success) {
      if (data) {
        let aboutContent = data;
        if (!data.startsWith('https://')) {
          aboutContent = marked.parse(data);
        }
        setAbout(aboutContent);
        localStorage.setItem('about', aboutContent);
      }
    } else {
      showError(message);
    }
    setAboutLoaded(true);
  };

  useEffect(() => {
    displayAbout().then();
  }, []);

  return (
    <div className='classic-page-fill flex flex-col pt-[60px] px-2'>
      {aboutLoaded && about === '' ? (
        <div className='flex flex-1 justify-center p-6 md:p-10'>
          <div
            className='max-w-4xl w-full prose prose-neutral dark:prose-invert'
            dangerouslySetInnerHTML={{ __html: marked.parse(defaultAboutContent) }}
          />
        </div>
      ) : (
        <>
          {about.startsWith('https://') ? (
            <iframe
              src={about}
              style={{
                width: '100%',
                flex: '1 1 auto',
                minHeight: 0,
                border: 'none',
              }}
            />
          ) : (
            <div
              style={{ fontSize: 'larger' }}
              dangerouslySetInnerHTML={{ __html: about }}
            ></div>
          )}
        </>
      )}
    </div>
  );
};

export default About;
