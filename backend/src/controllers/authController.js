const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { User } = require('../models');

const publicUser = (user) => {
  const { password, ...profile } = user.get({ plain: true });
  return profile;
};

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body || {};
    if (typeof name !== 'string' || !name.trim() || name.trim().length > 100 ||
        typeof email !== 'string' || email.length > 254 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
        typeof password !== 'string' || password.length < 8 || Buffer.byteLength(password) > 72) {
      return res.status(400).send({ error: 'Enter a name, valid email and a password of 8 or more characters (72 bytes maximum).' });
    }
    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await User.create({
      name: name.trim(),
      email: email.trim(),
      password: hashedPassword,
      role: 'user',
    });

    const token = generateToken(user.id);
    res.status(201).send({ user: publicUser(user), token });
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).send({ error: 'An account already uses that email.' });
    }
    throw error;
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
      return res.status(400).send({ error: 'Email and password are required.' });
    }
    const user = await User.findOne({ where: { email: email.trim() } });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).send({ error: 'Invalid login credentials' });
    }

    const token = generateToken(user.id);
    res.send({ user: publicUser(user), token });
  } catch (error) {
    throw error;
  }
};

exports.getMe = async (req, res) => {
  res.send(publicUser(req.user));
};

exports.updateProfile = async (req, res) => {
  const updates = Object.keys(req.body || {});
  const allowedUpdates = [
    'name', 'email', 'height', 'weight', 'goal', 'dob', 'activityLevel', 'allergies',
    'dailyStepGoal', 'dailyCalorieGoal', 'dailyWaterGoal', 'dailySleepGoal'
  ];
  const isValidOperation = updates.every((update) => allowedUpdates.includes(update));

  if (!updates.length || !isValidOperation) {
    return res.status(400).send({ error: 'Invalid updates!' });
  }

  try {
    updates.forEach((update) => (req.user[update] = req.body[update]));
    await req.user.save();
    res.send(publicUser(req.user));
  } catch (error) {
    if (['SequelizeValidationError', 'SequelizeUniqueConstraintError'].includes(error.name)) {
      return res.status(400).send({ error: 'Check your profile fields and try again.' });
    }
    throw error;
  }
};
