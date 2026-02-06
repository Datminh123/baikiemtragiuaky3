import User from '../models/User.js';
import crypto from 'crypto';

export const register = async (req, res) => {
    try {
        const { userName, email, password } = req.body;
        const newUser = await User.create({ userName, email, password });
        res.status(201).json(newUser);
    } catch (error) {
        res.status(400).json({ message: "Email existed", error: error.message });
    }
};

export const login = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (user && user.password === password) {
        const randomString = crypto.randomBytes(10).toString('hex');
        user.currentRandomString = randomString;
        await user.save();
        const apiKey = `mern-${user._id}-${user.email}-${randomString}`;
        res.json({ apiKey });
    } else {
        res.status(401).json({ message: "Invalid credentials" });
    }
};