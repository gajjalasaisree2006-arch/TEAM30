const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    req.userRole = decoded.role;
    req.userBranch = decoded.branch;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token', error: error.message });
  }
};

const checkRole = (allowedRoles) => {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.userRole)) {
      return res.status(403).json({ message: 'Access denied' });
    }
    next();
  };
};

const checkBranchAccess = (req, res, next) => {
  const requestedBranch = req.body.branch || req.params.branch || req.query.branch;
  
  if (req.userRole === 'Admin') {
    return next(); // Admin can access all branches
  }
  
  if (requestedBranch && requestedBranch !== req.userBranch) {
    return res.status(403).json({ message: 'Cannot access other branches' });
  }
  
  next();
};

const setScopedBranch = (req, _res, next) => {
  if (req.userRole !== 'Admin') {
    req.scopedBranch = req.userBranch;
  } else {
    req.scopedBranch = req.body.branch || req.query.branch || req.params.branch || null;
  }

  next();
};

module.exports = { authMiddleware, checkRole, checkBranchAccess, setScopedBranch };
