const logger = (req, res, next) => {
  res.send(req.method);

  next();
};

export default logger;
