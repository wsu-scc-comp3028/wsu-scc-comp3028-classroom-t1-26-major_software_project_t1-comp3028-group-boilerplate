import { skills } from '../models/skillModel.js';

export const getAnalytics = (req, res) => {
  try {
    const totalSkills = skills.length;

    const beginner = skills.filter((skill) => skill.level === 'Beginner').length;
    const intermediate = skills.filter((skill) => skill.level === 'Intermediate').length;
    const advanced = skills.filter((skill) => skill.level === 'Advanced').length;

    return res.status(200).json({
      message: 'Analytics fetched successfully',
      analytics: {
        totalSkills,
        beginner,
        intermediate,
        advanced,
        skills
      }
    });
  } catch (error) {
    return res.status(500).json({ message: 'Server error' });
  }
};