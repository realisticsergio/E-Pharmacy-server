const bcrypt = require('bcryptjs');

const User = require('../models/User');
const { httpError } = require('../utils/httpError');
const { signToken } = require('../services/tokenService');

const SALT_ROUNDS = 10;

const toPublicUser = ({ name, email, phone }) => ({ name, email, phone });

// Signs a fresh token and stores it on the user (one active session per user).
const issueToken = async (user) => {
  const token = signToken(user._id.toString());
  await User.updateOne({ _id: user._id }, { token });
  return token;
};

const register = async (req, res) => {
  const { name, email, phone, password } = req.body;

  if (await User.exists({ email })) {
    throw httpError(409, 'Email in use');
  }

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
  const user = new User({ name, email, phone, password: hashedPassword });
  // Token is returned so the client can sign the user in right after registration.
  // It is signed before saving, so a signing failure never leaves a half-created user.
  const token = signToken(user._id.toString());
  user.token = token;
  await user.save();

  res.status(201).json({ token, user: toPublicUser(user) });
};

const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password');
  const isValid = user && (await bcrypt.compare(password, user.password));
  if (!isValid) {
    throw httpError(401, 'Email or password is wrong');
  }

  const token = await issueToken(user);

  res.status(200).json({ token, user: toPublicUser(user) });
};

const logout = async (req, res) => {
  await User.updateOne({ _id: req.user._id }, { token: null });
  res.status(200).json({ message: 'Logout successful' });
};

const getUserInfo = (req, res) => {
  const { name, email } = req.user;
  res.status(200).json({ name, email });
};

module.exports = { register, login, logout, getUserInfo };
