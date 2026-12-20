const defaultMessages = {
  400: 'Bad Request',
  401: 'Unauthorized',
  403: 'Forbidden',
  404: 'Not Found',
  409: 'Conflict',
  500: 'Internal Server Error',
};

const httpError = (status, message = defaultMessages[status] || 'Error') => {
  const error = new Error(message);
  error.status = status;
  return error;
};

module.exports = { httpError, defaultMessages };
