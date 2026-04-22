import { skills } from '../models/skillModel.js';
import { progressHistory } from '../models/progressModel.js';

export const addSkill = (req, res) => {
  try {
    const { user_id, skill_name, level } = req.body;

    if (!user_id || !skill_name || !level) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const validLevels = ['Beginner', 'Intermediate', 'Advanced'];

    if (!validLevels.includes(level)) {
      return res.status(400).json({
        message: 'Level must be Beginner, Intermediate, or Advanced'
      });
    }

    const existing = skills.find(
      (s) =>
        s.user_id === user_id &&
        s.skill_name.toLowerCase() === skill_name.toLowerCase()
    );

    if (existing) {
      return res.status(400).json({
        message: 'Skill already exists for this user'
      });
    }

    const newSkill = {
      id: skills.length + 1,
      user_id,
      skill_name,
      level
    };

    skills.push(newSkill);

    return res.status(201).json({
      message: 'Skill added successfully',
      skill: newSkill
    });
  } catch (error) {
    return res.status(500).json({ message: 'Server error' });
  }
};

export const updateSkill = (req, res) => {
  try {
    const { user_id, skill_name, level } = req.body;

    if (!user_id || !skill_name || !level) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const validLevels = ['Beginner', 'Intermediate', 'Advanced'];

    if (!validLevels.includes(level)) {
      return res.status(400).json({ message: 'Invalid level' });
    }

    const skill = skills.find(
      (s) =>
        s.user_id === user_id &&
        s.skill_name.toLowerCase() === skill_name.toLowerCase()
    );

    if (!skill) {
      return res.status(404).json({ message: 'Skill not found' });
    }

    progressHistory.push({
      id: progressHistory.length + 1,
      user_id,
      skill_name: skill.skill_name,
      old_level: skill.level,
      new_level: level,
      updated_at: new Date().toLocaleString()
    });

    skill.level = level;

    return res.status(200).json({
      message: 'Skill updated successfully',
      skill
    });
  } catch (error) {
    return res.status(500).json({ message: 'Server error' });
  }
};