import bcrypt from 'bcrypt';
import { users } from '../models/userModel.js';

export const createUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existingUser = users.find((user) => user.email === email);
    if (existingUser) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
      id: users.length + 1,
      name,
      email,
      password: hashedPassword
    };

    users.push(newUser);

    return res.status(201).json({
      message: 'User created successfully',
      user: newUser
    });
  } catch (error) {
    return res.status(500).json({ message: 'Server error' });
  }
};