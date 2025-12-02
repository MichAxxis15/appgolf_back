const { User } = require('../models');
const { hashPassword } = require('../utils/hash');

async function createUser({ name, email, role, memberNumber, password }) {
  try {
    const passwordHash = await hashPassword(password);
    const user = await User.create({
      name,
      email,
      role,
      memberNumber,
      passwordHash,
    });
    return user;
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
}

async function getUsers() {
  return await User.findAll();
}

async function getUserByEmail(email) {
  return await User.findOne({ where: { email } });
}

async function getUserById(id) {
  return await User.findByPk(id);
}

async function updateUser(id, data) {
  try {
    const user = await User.findByPk(id);
    if (!user) throw new Error('User not found');
    await user.update(data);
    return user;
  } catch (error) {
    console.error('Error updating user:', error);
    throw error;
  }
}

async function deleteUser(id) {
  try {
    const user = await User.findByPk(id);
    if (!user) throw new Error('User not found');
    await user.destroy();
    return true;
  } catch (error) {
    console.error('Error deleting user:', error);
    throw error;
  }
}

module.exports = {
  createUser,
  getUsers,
  getUserByEmail,
  getUserById,
  updateUser,
  deleteUser,
};
