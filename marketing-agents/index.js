// Entry point for the autonomous marketing agents system.
// Sets up configuration, connects to services and schedules tasks.

import dotenv from 'dotenv';
import cron from 'node-cron';
import winston from 'winston';

import * as mq from './messageQueue.js';
import * as db from './db.js';
import * as seoAgent from './agents/seoAgent.js';
import * as adsAgent from './agents/adsAgent.js';

dotenv.config(); // load .env if present

const logger = winston.createLogger({
  transports: [new winston.transports.Console()],
});

async function bootstrap() {
  await db.connect();
  await mq.init();

  // Set up consumers for inter-agent communication
  mq.consume('seo_tasks', seoAgent.handleMessage);
  mq.consume('ads_tasks', adsAgent.handleMessage);

  // Schedule daily tasks if not in dry-run mode
  if (process.env.DRY_RUN) {
    logger.info('DRY_RUN enabled – skipping schedules');
  } else {
    cron.schedule('0 2 * * *', () => seoAgent.runDailyTasks()); // 02:00 daily
    cron.schedule('0 3 * * *', () => adsAgent.runDailyTasks()); // 03:00 daily
    logger.info('Cron schedules initialised');
  }
}

bootstrap();

// Graceful shutdown
process.on('SIGINT', async () => {
  logger.info('Shutting down agents');
  await mq.close();
  await db.close();
  process.exit(0);
});

