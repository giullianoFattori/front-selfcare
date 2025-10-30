import type { SecurityActivity } from '@/types/account';

export const recentSecurityActivity: SecurityActivity[] = [
  {
    id: 'activity-1',
    platform: 'Web',
    browser: 'Chrome',
    location: 'Buenos Aires, Argentina',
    timestamp: '2025-01-15T09:45:00-03:00'
  },
  {
    id: 'activity-2',
    platform: 'Mobile',
    browser: 'Android App',
    location: 'Sao Paulo, Brasil',
    timestamp: '2025-01-14T21:12:00-03:00'
  },
  {
    id: 'activity-3',
    platform: 'Web',
    browser: 'Safari',
    location: 'Lisboa, Portugal',
    timestamp: '2025-01-13T08:05:00+00:00'
  }
];
