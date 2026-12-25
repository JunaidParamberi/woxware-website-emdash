declare module 'cloudflare:workers' {
  export const env: {
    DB: {
      prepare(sql: string): { bind(...values: unknown[]): { run(): Promise<unknown> } };
    };
    RESEND_API_KEY?: string;
    NOTIFY_FROM?: string;
    NOTIFY_TO?: string;
  };
}
