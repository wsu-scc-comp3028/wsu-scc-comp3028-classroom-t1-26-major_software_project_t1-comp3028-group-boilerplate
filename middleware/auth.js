import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'prototype-secret-key';

export function requireAuth(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.redirect('/auth/login');
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.clearCookie('token');
    return res.redirect('/auth/login');
  }
}

export function requireStudent(req, res, next) {
  if (!req.user || req.user.role !== 'student') {
    return res.status(403).render('error', {
      title: 'Forbidden',
      message: 'Only students can access this page.',
      error: { status: 403, message: 'Forbidden', stack: '' }
    });
  }

  next();
}