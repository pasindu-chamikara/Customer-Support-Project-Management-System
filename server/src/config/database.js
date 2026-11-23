import mongoose from 'mongoose';
import { env } from './env.js';
import { logger } from './logger.js';

let isConnected = false;

export const connectDatabase = async (uri = env.MONGODB_URI) => {
  if (isConnected) {
    logger.info('Using existing MongoDB connection.');
    return mongoose.connection;
  }

  // Guard against placeholder strings in .env
  if (uri.includes('<') || uri.includes('>')) {
    logger.warn('MONGODB_URI contains placeholder tags (e.g. <CLUSTER_HOSTNAME>). Please provide your actual MongoDB cluster host.');
    return null;
  }

  try {
    const conn = await mongoose.connect(uri, {
      maxPoolSize: env.MONGODB_MAX_POOL_SIZE,
      minPoolSize: env.MONGODB_MIN_POOL_SIZE,
      serverSelectionTimeoutMS: 5000,
    });

    isConnected = true;
    logger.info(`MongoDB Connected successfully to ${conn.connection.host}:${conn.connection.port}/${conn.connection.name}`);

    mongoose.connection.on('error', (err) => {
      logger.error('MongoDB runtime connection error:', { error: err.message });
    });

    mongoose.connection.on('disconnected', () => {
      isConnected = false;
      logger.warn('MongoDB connection lost. Reconnecting...');
    });

    return conn;
  } catch (error) {
    logger.error('MongoDB initial connection failure:', { error: error.message });
    throw error;
  }
};

export const disconnectDatabase = async () => {
  if (!isConnected) return;
  try {
    await mongoose.disconnect();
    isConnected = false;
    logger.info('MongoDB disconnected gracefully.');
  } catch (error) {
    logger.error('Error disconnecting from MongoDB:', { error: error.message });
  }
};

export const getDatabaseStatus = () => {
  const stateMap = {
    0: 'DISCONNECTED',
    1: 'CONNECTED',
    2: 'CONNECTING',
    3: 'DISCONNECTING',
  };
  const readyState = mongoose.connection.readyState;
  return {
    state: stateMap[readyState] || 'UNKNOWN',
    isConnected: readyState === 1,
    host: mongoose.connection.host || null,
    name: mongoose.connection.name || null,
  };
};
