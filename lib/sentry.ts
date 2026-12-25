/** Shared by the browser and the server. Reports errors only, with nothing that identifies a visitor. */
export const sentryOptions = {
  dsn: 'https://c8bd7757cbd15b1a8d232a8538dd6a3a@o4506611249643520.ingest.sentry.io/4506611252461568',
  enabled: process.env.NODE_ENV === 'production',
  dataCollection: {
    userInfo: false,
    cookies: false,
    httpHeaders: false,
    httpBodies: [],
    urlQueryParams: false,
  },
};
