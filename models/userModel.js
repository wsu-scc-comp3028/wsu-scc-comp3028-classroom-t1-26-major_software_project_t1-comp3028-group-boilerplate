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

export { users };