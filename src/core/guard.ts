import { GuardConfig, ValidationSchemas } from '../types';
import { ValidationError } from './errors';

export function createGuard(config: GuardConfig = {}) {
  const finalConfig = {
    sanitize: true,
    validationErrorStatus: 422,
    debug: false,
    ...config,
  };

  return {
    /**
     * Validation Middleware - Powered by Zod
     */
    validate: (schemas: ValidationSchemas) => {
      return (req: any, _res: any, next: any) => {
        try {
          if (finalConfig.debug) {
            console.log('[express-guard] Validating request');
          }

          // Body Validation
          if (schemas.body) {
            const result = schemas.body.safeParse(req.body);
            if (!result.success) {
              throw new ValidationError('Body validation failed', result.error.errors);
            }
            // Replace with validated and sanitized data
            req.body = result.data;
          }

          // Query Validation
          if (schemas.query) {
            const result = schemas.query.safeParse(req.query);
            if (!result.success) {
              throw new ValidationError('Query validation failed', result.error.errors);
            }
            req.query = result.data;
          }

          next();
        } catch (error: any) {
          // Ensure all errors go through ValidationError for consistent handling
          next(error instanceof ValidationError ? error : new ValidationError('Validation failed', error));
        }
      };
    },

    /**
     * Centralized Error Handler Middleware
     */
    errorHandler: () => {
      return (err: any, _req: any, res: any, _next: any) => {
        const statusCode = err.statusCode || 500;

        const response: any = {
          success: false,
          message: err.message || 'Internal Server Error',
          error: err.code || 'INTERNAL_ERROR',
          timestamp: new Date().toISOString(),
        };

        if (err.details) {
          response.errors = err.details;
        }

        res.status(statusCode).json(response);
      };
    },
  };
}