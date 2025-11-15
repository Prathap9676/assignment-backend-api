const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Optional authentication - doesn't fail if no token provided
exports.optionalAuth = async (req, res, next) => {
  try {
    let token;

    // Check for token in headers
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (token) {
      try {
        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
        
        // Get user from token
        const user = await User.findById(decoded.id).select('-password');

        if (user && user.isActive) {
          req.user = user;
        }
      } catch (err) {
        // Invalid token, but continue without user
        req.user = undefined;
      }
    }

    next();
  } catch (error) {
    // Continue without user on error
    req.user = undefined;
    next();
  }
};

