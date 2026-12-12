import mongoose from 'mongoose';

const READY_STATES = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
};

/**
 * Health check handler for GET /api/health.
 */
export const getHealth = (req, res) => {
  const dbState = READY_STATES[mongoose.connection.readyState] || 'unknown';

  res.status(200).json({
    status: 'ok',
    message: 'JobTrack API is running',
    database: dbState,
    timestamp: new Date().toISOString(),
  });
};
