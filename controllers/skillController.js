import { createSkill, getAllSkills, getSkillsByUserId } from '../models/skillModel.js';

export const addSkill = (req, res) => {
  try {
    const { skillName, level, category } = req.body;

    if (!skillName || !level) {
      return res.status(400).json({ message: 'Skill name and level are required' });
    }

    const validLevels = ['Beginner', 'Intermediate', 'Advanced'];
    if (!validLevels.includes(level)) {
      return res.status(400).json({ message: 'Invalid skill level' });
    }

    const newSkill = {
      id: Date.now().toString(),
      userId: req.userId || 'guest',
      skillName,
      level,
      category: category || ''
    };

    createSkill(newSkill);

    return res.status(201).json({
      message: 'Skill added successfully',
      skill: newSkill
    });
  } catch (error) {
    return res.status(500).json({ message: 'Server error' });
  }
};

export const getSkills = (req, res) => {
  try {
    const userSkills = req.userId ? getSkillsByUserId(req.userId) : getAllSkills();

    return res.status(200).json({
      message: 'Skills retrieved successfully',
      skills: userSkills
    });
  } catch (error) {
    return res.status(500).json({ message: 'Server error' });
  }
};