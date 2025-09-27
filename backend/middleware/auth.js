import jwt from 'jsonwebtoken';
import User from '../models/User.js'; // Keep this single, correct import

// ❌ REMOVED: import User from '../models/User.js'; 

const auth = async (req, res, next) => {
    try {
        // Safely extract and clean the 'Bearer' token
        const token = req.header('Authorization')?.replace('Bearer ', '');
        
        if (!token) {
            return res.status(401).json({ message: 'No token, authorization denied' });
        }

        // Verify the token using the secret key
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // Find the user associated with the token ID, excluding the password field
        const user = await User.findById(decoded.userId).select('-password');
        
        if (!user) {
            return res.status(401).json({ message: 'Token is not valid' });
        }

        // Attach the user object to the request for subsequent handlers
        req.user = user;
        next();
    } catch (error) {
        // Handles expired, malformed, or invalid tokens
        res.status(401).json({ message: 'Token is not valid' });
    }
};

const adminAuth = async (req, res, next) => {
    try {
        // Assumes 'auth' middleware has already run and attached req.user
        if (req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Admin access required' });
        }
        next();
    } catch (error) {
        // Catches errors if req.user is missing or other server issues
        res.status(500).json({ message: 'Server error' });
    }
};

// Use ES Module named exports
export { auth, adminAuth };