const app = require('./app');
const sequelize = require('./config/db');

const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await sequelize.authenticate();
    // For learning/demo purposes we sync automatically.
    // In production you would use migrations instead.
    await sequelize.sync();

    app.listen(PORT, () => {
      console.log(`✅ Server listening on http://localhost:${PORT}`);
    });
  } catch (e) {
    console.error('❌ Failed to start server:', e.message);
    process.exit(1);
  }
})();
