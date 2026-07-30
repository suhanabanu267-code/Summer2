const verifyAdmin = (req, res, next) => {
    // User must already be authenticated
    if (!req.user) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }
  
    // Only admins are allowed
    if (req.user.role !== "admin") {
      return res.status(403).json({
        message: "Access Denied. Admin only.",
      });
    }
  
    next();
  };
  
  module.exports = verifyAdmin;