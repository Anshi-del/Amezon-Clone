function requireFields(fields) {
  return (req, _res, next) => {
    const missing = fields.filter((field) => {
      const value = req.body[field];
      return value === undefined || value === null || value === "";
    });

    if (missing.length) {
      const error = new Error(`Missing required fields: ${missing.join(", ")}`);
      error.statusCode = 400;
      return next(error);
    }

    return next();
  };
}

function validatePositiveInteger(fieldName) {
  return (req, _res, next) => {
    const value = Number(req.body[fieldName]);

    if (!Number.isInteger(value) || value < 1) {
      const error = new Error(`${fieldName} must be a positive integer`);
      error.statusCode = 400;
      return next(error);
    }

    req.body[fieldName] = value;
    return next();
  };
}

module.exports = {
  requireFields,
  validatePositiveInteger,
};
