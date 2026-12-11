const authService = require('../services/authService');

async function register(req, res) {
  try {
    const user = await authService.registerUser(req.body);

    return res.status(201).json({
      message: 'Registration successful',
      user: {
        id: user._id,
        firstName: user.firstName,
        surname: user.surname,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message
    });
  }
}

async function login(req, res) {
  try {
    const result = await authService.loginUser(
      req.body.email,
      req.body.password
    );

    return res.status(200).json({
      message: 'Login successful',
      ...result
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message
    });
  }
}

module.exports = {
  register,
  login
};