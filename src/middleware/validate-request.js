export const validateRequest = (schema) => {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const flattened = result.error.flatten();
      const flatErrors = Object.values(flattened.fieldErrors)
        .flat()
        .filter(Boolean);
      return res.status(400).json({
        message: flatErrors.join(", "),
      });
    }
    req.body = result.data; // Use validated data
    next();
  };
};
