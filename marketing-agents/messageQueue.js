// Simple RabbitMQ wrapper using amqplib
// Provides helper methods for initializing a connection, sending messages
// and consuming messages. If RabbitMQ is unreachable the module will still
// resolve and the agents will operate in a degraded mode.

import amqp from 'amqplib';
import winston from 'winston';

const logger = winston.createLogger({
  transports: [new winston.transports.Console()],
});

let channel; // AMQP channel reused by helpers

// Initialize the connection and declare the queues used by agents
export async function init() {
  const url = process.env.RABBITMQ_URL || 'amqp://localhost';
  try {
    const connection = await amqp.connect(url);
    channel = await connection.createChannel();
    await channel.assertQueue('seo_tasks', { durable: false });
    await channel.assertQueue('ads_tasks', { durable: false });
    logger.info('Connected to RabbitMQ');
  } catch (err) {
    logger.warn(`RabbitMQ not available: ${err.message}`);
  }
}

// Send a message to a queue if the channel is available
export function sendToQueue(queue, message) {
  if (!channel) {
    logger.warn('sendToQueue skipped – no channel');
    return;
  }
  channel.sendToQueue(queue, Buffer.from(JSON.stringify(message)));
}

// Consume messages from a queue and pass them to the handler
export function consume(queue, handler) {
  if (!channel) {
    logger.warn('consume skipped – no channel');
    return;
  }
  channel.consume(queue, (msg) => {
    if (!msg) return;
    try {
      const content = JSON.parse(msg.content.toString());
      handler(content);
    } catch (e) {
      logger.error('Failed to parse message', e);
    } finally {
      channel.ack(msg);
    }
  });
}

// Close the connection when shutting down
export async function close() {
  try {
    await channel?.close();
  } catch (e) {
    // ignore
  }
}

