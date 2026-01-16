// middleware/validateRequest.js
export const validateRequest = (validator) => {
  return (req, res, next) => {
    try {
      const validatedData = validator.parse(req.body);
      req.validatedData = validatedData;
      next();
    } catch (error) {
      if (error.name === 'ZodError') {
        const errors = error.issues.map(issue => ({
          field: issue.path.join('.'),
          message: issue.message,
          code: issue.code,
          expected: issue.expected,
          received: issue.received
        }));
        console.log("❌ Validation Failed for body:", JSON.stringify(req.body, null, 2));
        console.log("❌ Errors:", JSON.stringify(errors, null, 2));
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors
        });
      }
      next(error);
    }
  };
};