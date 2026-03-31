import { farmaciaConfig } from '@pos/config/feature-flags';

export const environment = {
  production: true,
  apiBaseUrl: 'https://api.pos-farmacia.example.com/api',
  vertical: farmaciaConfig,
};
