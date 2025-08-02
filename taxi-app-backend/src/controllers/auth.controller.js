import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import { sendSMS, sendEmail } from "../utils/sendCode.js";

export const register = async (req, res) => {
  try {
    const { contact } = req.body;

    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    const isPhone = /^\+?[1-9]\d{7,14}$/.test(contact);


    if (!isEmail && !isPhone) {
      return res.status(400).json({ message: "Invalid email or phone number." });
    }

    const existingUser = await User.findOne({
      $or: [{ email: contact }, { phone: contact }],
    });
    if (existingUser) return res.status(400).json({ message: "User already exists" });

    const newUser = new User(isEmail ? { email: contact } : { phone: contact });
    await newUser.save();

    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();

    // Store code somewhere (e.g. DB, Redis, or in user model temporarily)
    newUser.verificationCode = verificationCode;
    await newUser.save();

    if (isPhone) {
      await sendSMS(contact, verificationCode); // Use Twilio or similar
    } else {
      await sendEmail(contact, verificationCode); // Use Nodemailer or similar
    }

    res.status(201).json({ message: `Verification code sent to ${contact}` });
  } catch (error) {
    res.status(500).json({ message: "Registration failed", error: error.message });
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