export interface GuardConfig {
  sanitize?: boolean;
  validationErrorStatus?: number;
  debug?: boolean;
}

export interface ValidationSchemas {
  body?: any;
  query?: any;
  params?: any;
  headers?: any;
}