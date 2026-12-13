const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { User } = require('../models');

const publicUser = (user) => { const data = user.toJSON(); delete data.password; return data; };

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (typeof name !== 'string' || !name.trim() || typeof email !== 'string' || !email.includes('@') || typeof password !== 'string' || password.length < 8 || Buffer.byteLength(password) > 72) return res.status(400).json({ error: 'Invalid registration details' });
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email: email.trim().toLowerCase(),
      password: hashedPassword,
      role: 'user',
    });

    const token = generateToken(user.id);
    res.status(201).send({ user: publicUser(user), token });
  } catch (error) {
    res.status(400).send({ error: 'Authentication request failed' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (typeof email !== 'string' || typeof password !== 'string') return res.status(400).json({ error: 'Invalid credentials' });
    const user = await User.findOne({ where: { email: email.trim().toLowerCase() } });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).send({ error: 'Invalid login credentials' });
    }

    const token = generateToken(user.id);
    res.send({ user: publicUser(user), token });
  } catch (error) {
    res.status(400).send({ error: 'Authentication request failed' });
  }
};

exports.getMe = async (req, res) => {
  res.send(publicUser(req.user));
};

exports.updateProfile = async (req, res) => {
  const updates = Object.keys(req.body);
  const allowedUpdates = [
    'name', 'email', 'height', 'weight', 'goal', 'dob', 'activityLevel', 'allergies',
    'dailyStepGoal', 'dailyCalorieGoal', 'dailyWaterGoal', 'dailySleepGoal'
  ];
  const isValidOperation = updates.every((update) => allowedUpdates.includes(update));

  if (!isValidOperation) {
    return res.status(400).send({ error: 'Invalid updates!' });
  }

  try {
    updates.forEach((update) => (req.user[update] = req.body[update]));
    await req.user.save();
    res.send(publicUser(req.user));
  } catch (error) {
    res.status(400).json({ error: 'Invalid request' });
  }
};
