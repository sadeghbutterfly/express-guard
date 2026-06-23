export const formatSuccess = (data: any, message = 'Success') => ({
  success: true,
  message,
  data,
  timestamp: new Date().toISOString(),
});

export const formatError = (error: any) => ({
  success: false,
  message: error.message || 'Internal Server Error',
  error: error.code || 'INTERNAL_ERROR',
  timestamp: new Date().toISOString(),
});