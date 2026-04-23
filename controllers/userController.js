import bcrypt from 'bcrypt';
import {
  createUser,
  findUserByEmail,
  getUserById,
  updateUserById
} from '../models/userModel.js';

export const registerUser = async (req, res) => {
  try {
    const { name, email, password ,studentId, course,yearLevel,careerInterest} = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Invalid email format' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    const existingUser = findUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password: hashedPassword,
      studentId: studentId || '',
      course: course || '',
      yearLevel: yearLevel || '',
      careerInterest: careerInterest || ''
    };

    createUser(newUser);

    return res.status(201).json({
      message: 'User created successfully',
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        studentId: newUser.studentId,
        course: newUser.course,
        yearLevel: newUser.yearLevel,
        careerInterest: newUser.careerInterest
      }
    });
  } catch (error) {
    return res.status(500).json({ message: 'Server error' });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = findUserByEmail(email);
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    return res.status(200).json({
      message: 'Login successful',
      token: user.id
    });
  } catch (error) {
    return res.status(500).json({ message: 'Server error' });
  }
};

export const getProfile = (req, res) => {
  try {
    const user = getUserById(req.userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json({
      id: user.id,
      name: user.name,
      email: user.email,
       studentId: user.studentId,
      course: user.course,
      yearLevel: user.yearLevel,
      careerInterest: user.careerInterest
    });
  } catch (error) {
    return res.status(500).json({ message: 'Server error' });
  }
};

export const updateProfile = (req, res) => {
  try {
    const {
      name,
      studentId,
      course,
      yearLevel,
      careerInterest
    } = req.body;

    const updatedUser = updateUserById(req.userId, {
      name,
      studentId,
      course,
      yearLevel,
      careerInterest
    });

    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json({
      message: 'Profile updated successfully',
      user: {
        id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email,
        studentId: updatedUser.studentId,
        course: updatedUser.course,
        yearLevel: updatedUser.yearLevel,
        careerInterest: updatedUser.careerInterest
      }
    });
  } catch (error) {
    return res.status(500).json({ message: 'Server error' });
  }
};
