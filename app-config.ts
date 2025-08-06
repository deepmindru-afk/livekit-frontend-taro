import type { AppConfig } from './lib/types';

export const APP_CONFIG_DEFAULTS: AppConfig = {
  companyName: '91Astrology',
  pageTitle: '91Astrology: AI Astrologer',
  pageDescription: 'A voice agent built with LiveKit',

  supportsChatInput: true,
  supportsVideoInput: true,
  supportsScreenShare: true,
  isPreConnectBufferEnabled: true,

  logo: 'https://www.91astrology.com/_next/image?url=https%3A%2F%2Fdgnwtc8qwiv0c.cloudfront.net%2Fhome_circle.png&w=1080&q=75',
  accent: '#002cf2',
  logoDark: 'https://www.91astrology.com/_next/image?url=https%3A%2F%2Fdgnwtc8qwiv0c.cloudfront.net%2Fhome_circle.png&w=1080&q=75',
  accentDark: '#1fd5f9',
  startButtonText: 'Start call',
};
