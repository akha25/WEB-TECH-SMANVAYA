const { HealthLog } = require('../models');

const metrics = {
  steps: [0, 1000000, true],
  calories: [0, 100000, true],
  weight: [0.01, 1000, false],
  water: [0, 100, false],
  sleep: [0, 24, false],
  heartRate: [0, 400, true],
};
const moods = ['great', 'good', 'okay', 'bad'];

exports.createLog = async (req, res) => {
  const { date, ...body } = req.body || {};
  const parsedDate = typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date)
    ? new Date(date)
    : null;
  if (!parsedDate || !Number.isFinite(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== date) {
    return res.status(400).json({ error: 'Choose a valid log date.' });
  }

  const values = {};
  for (const [name, [min, max, integer]] of Object.entries(metrics)) {
    const raw = body[name];
    if (raw === undefined || raw === '') continue;
    const value = typeof raw === 'number' || (typeof raw === 'string' && raw.trim())
      ? Number(raw)
      : NaN;
    if (!Number.isFinite(value) || value < min || value > max || (integer && !Number.isInteger(value))) {
      return res.status(400).json({ error: `Enter a valid value for ${name} (${min} to ${max}${integer ? ', whole number' : ''}).` });
    }
    values[name] = value;
  }
  if (body.mood !== undefined && body.mood !== '') {
    if (!moods.includes(body.mood)) return res.status(400).json({ error: 'Choose a valid mood.' });
    values.mood = body.mood;
  }
  if (!Object.keys(values).length) {
    return res.status(400).json({ error: 'Enter at least one measurement or select a mood.' });
  }

  const where = { userId: req.user.id, date };
  // Updating only supplied fields preserves measurements entered from the dashboard.
  const [updated] = await HealthLog.update(values, { where });
  if (updated) return res.json(await HealthLog.findOne({ where }));
  try {
    const log = await HealthLog.create({ ...where, ...values });
    return res.status(201).json(log);
  } catch (error) {
    if (error.name !== 'SequelizeUniqueConstraintError') throw error;
    // A concurrent request inserted this date after our initial update.
    await HealthLog.update(values, { where });
    return res.json(await HealthLog.findOne({ where }));
  }
};

exports.getLogs = async (req, res) => {
  res.json(await HealthLog.findAll({
    where: { userId: req.user.id },
    order: [['date', 'DESC']],
  }));
};

exports.getStats = async (req, res) => {
  res.json(await HealthLog.findAll({
    where: { userId: req.user.id },
    order: [['date', 'ASC']],
  }));
};
