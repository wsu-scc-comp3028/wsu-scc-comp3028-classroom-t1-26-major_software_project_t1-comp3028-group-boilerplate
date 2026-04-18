import bcrypt from 'bcrypt';
import { users } from '../models/userModel.js';

export const createUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // ✅ validation
        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        // ✅ duplicate check
        const exists = users.find(u => u.email === email);
        if (exists) {
            return res.status(400).json({ message: "Email already exists" });
        }

        // ✅ hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // ✅ create user
        const newUser = {
            id: users.length + 1,
            name,
            email,
            password: hashedPassword
        };

        users.push(newUser);

        res.status(201).json({
            message: "User created",
            user: newUser
        });

    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
};