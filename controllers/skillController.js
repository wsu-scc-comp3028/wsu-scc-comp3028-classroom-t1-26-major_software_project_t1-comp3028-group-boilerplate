import { skills } from '../models/skillModel.js';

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

    const existingSkill = skills.find(
      (skill) =>
        skill.user_id === user_id &&
        skill.skill_name.toLowerCase() === skill_name.toLowerCase()
    );

    if (existingSkill) {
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