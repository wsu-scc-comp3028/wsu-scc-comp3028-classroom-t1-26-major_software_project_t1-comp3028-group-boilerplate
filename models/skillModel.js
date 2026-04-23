const skills = [];
export const createSkill = (skill) => {
  skills.push(skill);
  return skill;
};

export const getAllSkills = () => {
  return skills;
};

export const getSkillsByUserId = (userId) => {
  return skills.filter((skill) => skill.userId === userId);
};

export { skills };