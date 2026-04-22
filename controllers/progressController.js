import { progressHistory } from '../models/progressModel.js';

export const getProgressHistory = (req, res) => {
  try {
    return res.status(200).json({
      message: 'Progress history fetched successfully',
      history: progressHistory
    });
  } catch (error) {
    return res.status(500).json({ message: 'Server error' });
  }
};