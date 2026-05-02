const logger = (req, res, next) => {
  const start = Date.now();



                                                                    
console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} - Started`);  // Log request details
  
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} - ${res.statusCode} - ${duration}ms`);   //  finish event
  });
  
  next();
};

module.exports = logger;