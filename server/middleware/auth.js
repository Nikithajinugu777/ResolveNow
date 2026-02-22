const jwt = require('jsonwebtoken');

/**
 * Verify JWT and attach user id and userType to req.user.
 * Use on routes that require login.
 */
const auth = (req, res, next) => {
    const token = req.header('Authorization')?.replace('Bearer ', '') || req.header('x-auth-token');
    if (!token) {
        return res.status(401).json({ msg: 'No token, authorization denied' });
    }
    try {
        const secret = process.env.JWT_SECRET || 'secret_key';
        const decoded = jwt.verify(token, secret);
        req.user = { id: decoded.id, userType: decoded.userType };
        next();
    } catch (err) {
        res.status(401).json({ msg: 'Token is not valid' });
    }
};

/** Require user to be admin */
const requireAdmin = (req, res, next) => {
    if (req.user?.userType !== 'admin') {
        return res.status(403).json({ msg: 'Admin access required' });
    }
    next();
};

/** Require user to be agent or admin */
const requireAgentOrAdmin = (req, res, next) => {
    if (req.user?.userType !== 'agent' && req.user?.userType !== 'admin') {
        return res.status(403).json({ msg: 'Agent or admin access required' });
    }
    next();
};

module.exports = { auth, requireAdmin, requireAgentOrAdmin };
