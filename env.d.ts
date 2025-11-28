export {};

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      readonly API_KEY: string;
      readonly NODE_ENV: 'development' | 'production' | 'test';
    }
  }
}
