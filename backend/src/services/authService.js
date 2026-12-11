const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

async function registerUser(userData) {
  const { firstName, surname, email, password } = userData;

  if (!firstName || !surname || !email || !password) {
    throw new Error('All fields are required');
  }

  if (password.length < 6) {
    throw new Error('Password must be at least 6 characters');
  }

  const existingUser = await User.findOne({
    email: email.toLowerCase()
  });

  if (existingUser) {
    throw new Error('Email already registered');
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    firstName,
    surname,
    email: email.toLowerCase(),
    password: hashedPassword
  });

  return user;
}

async function loginUser(email, password) {
  if (!email || !password) {
    throw new Error('Email and password are required');
  }

  const user = await User.findOne({
    email: email.toLowerCase()
  });

  if (!user) {
    throw new Error('Invalid email or password');
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    throw new Error('Invalid email or password');
  }

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  );

  return {
    user: {
      id: user._id,
      firstName: user.firstName,
      surname: user.surname,
      email: user.email,
      role: user.role
    },
    token
  };
}

module.exports = {
  registerUser,
  loginUser
};