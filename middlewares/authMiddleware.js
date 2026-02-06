import User from '../models/User.js';

export const authenticate = async (req, res, next) => {
    const { apiKey } = req.query;
    if (!apiKey) return res.status(401).json({ message: "No apiKey" });
    
    const parts = apiKey.split('-');
    const userId = parts[1];
    const randomString = parts[3];

    try {
        const user = await User.findById(userId);
        if (user && user.currentRandomString === randomString) {
            req.user = user;
            next();
        } else {
            res.status(401).json({ message: "Invalid apiKey" });
        }
    } catch (e) {
        res.status(401).json({ message: "Error authenticating" });
    }
};
