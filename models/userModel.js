const users = [];

export const createUser = (user) => {
  users.push(user);
  return user;
};

export const findUserByEmail = (email) => {
  return users.find((user) => user.email === email);
};

export const getUserById = (id) => {
  return users.find((user) => user.id === id);
};
export const updateUserById = (id, updatedFields) => {
  const user = users.find((u) => u.id === id);

  if (!user) {
    return null;
  }

  if (updatedFields.name !== undefined) {
    user.name = updatedFields.name;
  }

  if (updatedFields.studentId !== undefined) {
    user.studentId = updatedFields.studentId;
  }

  if (updatedFields.course !== undefined) {
    user.course = updatedFields.course;
  }

  if (updatedFields.yearLevel !== undefined) {
    user.yearLevel = updatedFields.yearLevel;
  }

  if (updatedFields.careerInterest !== undefined) {
    user.careerInterest = updatedFields.careerInterest;
  }

  return user;
};

export { users };
