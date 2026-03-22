import { Configuration } from '../configuration';
import * as process from 'process';

export const getDevConfig = (): Configuration => ({
  env: 'dev',
  database: {
    dsn: process.env.MONGODB_DSN || '',
  },
  transport: {
    dsn: process.env.TRANSPORT_DSN || '',
    exchange: process.env.TRANSPORT_EXCHANGE || '',
    queue: process.env.TRANSPORT_QUEUE || '',
  },
});
