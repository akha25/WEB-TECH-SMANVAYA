const { HealthLog } = require('../src/models');
const sequelize = require('../src/utils/db');

async function migrate() {
  const indexes = sequelize.getQueryInterface();
  const table = HealthLog.getTableName();
  const name = 'health_logs_user_date_unique';
  if ((await indexes.showIndex(table)).some((index) => index.name === name && index.unique)) return;

  const duplicates = await HealthLog.findOne({
    attributes: ['userId', 'date'],
    group: ['userId', 'date'],
    having: sequelize.literal('COUNT(*) > 1'),
    raw: true,
  });
  if (duplicates) throw new Error('Duplicate daily logs exist. Reconcile them before adding the index.');
  await indexes.addIndex(table, ['userId', 'date'], { name, unique: true });
}

migrate().catch((error) => {
  console.error('Health log index migration stopped:', error.name === 'Error' ? error.message : error.name);
  process.exitCode = 1;
}).finally(() => sequelize.close());
