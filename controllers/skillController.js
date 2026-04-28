import { skills } from "../models/skillModel.js";

export const addSkill = (req, res) => {
  const { skillName, level, targetLevel, category, progress, notes } = req.body;

  if (!skillName || !level) {
    return res.status(400).json({ message: "Skill name and level are required" });
  }

  const validLevels = ["Beginner", "Intermediate", "Advanced"];
  if (!validLevels.includes(level)) {
    return res.status(400).json({ message: "Invalid skill level" });
  }

  const progressNumber = Number(progress || 0);

  if (progressNumber < 0 || progressNumber > 100) {
    return res.status(400).json({ message: "Progress must be between 0 and 100" });
  }

  const newSkill = {
    id: skills.length + 1,
    userId: req.userId,
    skillName,
    level,
    targetLevel,
    category,
    progress: progressNumber,
    notes
  };

  skills.push(newSkill);

  return res.status(201).json({
    message: "Skill added successfully",
    skill: newSkill
  });
};

export const getSkills = (req, res) => {
  const userSkills = skills.filter(skill => skill.userId === req.userId);

  return res.status(200).json({
    message: "Skills retrieved successfully",
    skills: userSkills
  });
};