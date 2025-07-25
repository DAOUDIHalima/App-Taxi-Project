import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
    try {
        const { phone} = req.body;

        const existingUser = await User.findOne({ phone });
        if (existingUser) return res.status(400).json({ message: "Phone already exists" });

        const newUser = new User({
            phone,
        });

        await newUser.save();

        res.status(201).json({ message: "User registered successfully" });
    } catch (error) {
        res.status(500).json({ message: "Registration failed", error: error.message });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "Invalid email or password" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid email or password" });

        const token = jwt.sign(
            { id: user._id, isDriver: user.isDriver, isAdmin: user.isAdmin },
            process.env.JWT_SECRET,
            { expiresIn: "15d" }
        );

        res.status(200).json({ token, user });
    } catch (error) {
        res.status(500).json({ message: "Login failed", error: error.message });
    }
};
export const createProfile = async (req, res) => {
    try {
        const { userId, name, email, password } = req.body;

        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: "User not found" });

        user.name = name;
        user.email = email;
        if (password) {
            user.password = await bcrypt.hash(password, 10);
        }

        await user.save();

        res.status(200).json({ message: "Profile created successfully", user });
    } catch (error) {
        res.status(500).json({ message: "Profile creation failed", error: error.message });
    }
};
export const logout = async (req, res) => {
    try {
        res.status(200).json({ message: "User logged out successfully" });
    } catch (error) {
        res.status(500).json({ message: "Logout failed", error: error.message });
    }
};