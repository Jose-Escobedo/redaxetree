import { site } from '@/config/site';

export const dynamic = 'force-static';

export default function manifest() {
  return {
    name: site.name,
    short_name: site.shortName,
    start_url: '/',
    display: 'browser',
    background_color: '#f7f4ec',
    theme_color: '#121814',
    icons: [
      { src: '/favicon.ico', sizes: '48x48', type: 'image/x-icon' },
      { src: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { src: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
