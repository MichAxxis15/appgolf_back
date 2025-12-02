const { User } = require('../models');
const { verifyPassword } = require('../utils/hash');
const { generateToken } = require('../utils/token');

async function login(email, password) {
  try {
    const user = await User.findOne({ where: { email } });
    if (!user) throw new Error('Invalid credentials');

    const isValid = await verifyPassword(password, user.passwordHash);
    if (!isValid) throw new Error('Invalid credentials');

    const token = generateToken({ id: user.id, role: user.role });

    return { user, token };
  } catch (error) {
    console.error('Error in login:', error);
    throw error;
  }
}

module.exports = {
  login,
};
