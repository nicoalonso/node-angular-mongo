export interface Configuration {
  env: string;
  database: Database;
  transport: TransportConfig;
}

export interface Database {
  dsn: string;
}

export interface TransportConfig {
  dsn: string;
  exchange: string;
  queue: string;
}
