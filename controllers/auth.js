import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'prototype-secret-key';
const JWT_EXPIRES_IN = '1h';
const BCRYPT_ROUNDS = 10;

let users = [];
let nextUserId = 1;

function renderWithErrors(res, view, title, errors = [], old = {}) {
  return res.status(400).render(view, {
    title,
    errors,
    old
  });
}

export async function getLogin(req, res) {
  res.render('login', {
    title: 'Login',
    errors: [],
    old: {}
  });
}

export async function getSignup(req, res) {
  res.render('signup', {
    title: 'Sign Up',
    errors: [],
    old: {}
  });
}

export async function signup(req, res, next) {
  try {
    const { email, password, confirmPassword } = req.body;
    const errors = [];

    if (!email?.trim()) errors.push('Email is required.');
    if (!password) errors.push('Password is required.');
    if (!confirmPassword) errors.push('Confirm password is required.');
    if (password && password.length < 6) errors.push('Password must be at least 6 characters.');
    if (password !== confirmPassword) errors.push('Passwords do not match.');

    if (errors.length > 0) {
      return renderWithErrors(res, 'signup', 'Sign Up', errors, { email });
    }

    const existingUser = users.find(
      (user) => user.email === email.trim().toLowerCase()
    );

    if (existingUser) {
      return renderWithErrors(res, 'signup', 'Sign Up', ['An account with this email already exists.'], { email });
    }

    const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);

    const user = {
      userid: nextUserId++,
      email: email.trim().toLowerCase(),
      passwordhash: passwordHash,
      role: 'student'
    };

    users.push(user);

    const token = jwt.sign(
      { userid: user.userid, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    res.cookie('token', token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: false,
      maxAge: 60 * 60 * 1000
    });

    return res.redirect('/profile');
  } catch (error) {
    next(error);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const errors = [];

    if (!email?.trim()) errors.push('Email is required.');
    if (!password) errors.push('Password is required.');

    if (errors.length > 0) {
      return renderWithErrors(res, 'login', 'Login', errors, { email });
    }

    const user = users.find(
      (item) => item.email === email.trim().toLowerCase()
    );

    if (!user) {
      return renderWithErrors(res, 'login', 'Login', ['Invalid email or password.'], { email });
    }

    const isMatch = await bcrypt.compare(password, user.passwordhash);

    if (!isMatch) {
      return renderWithErrors(res, 'login', 'Login', ['Invalid email or password.'], { email });
    }

    const token = jwt.sign(
      { userid: user.userid, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    res.cookie('token', token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: false,
      maxAge: 60 * 60 * 1000
    });

    return res.redirect('/profile');
  } catch (error) {
    next(error);
  }
}

export async function logout(req, res) {
  res.clearCookie('token');
  res.redirect('/auth/login');
}