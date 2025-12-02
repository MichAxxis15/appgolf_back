const { Hole } = require('../models');

async function createHole(data) {
  try {
    const hole = await Hole.create(data);
    return hole;
  } catch (error) {
    console.error('Error creating hole:', error);
    throw error;
  }
}

async function getHolesByField(fieldId) {
  return await Hole.findAll({ where: { fieldId } });
}

async function getHoleById(id) {
  return await Hole.findByPk(id);
}

async function getAllHoles() {
  return await Hole.findAll();
}

async function updateHole(id, data) {
  try {
    const hole = await Hole.findByPk(id);
    if (!hole) throw new Error('Hole not found');
    await hole.update(data);
    return hole;
  } catch (error) {
    console.error('Error updating hole:', error);
    throw error;
  }
}

async function deleteHole(id) {
  try {
    const hole = await Hole.findByPk(id);
    if (!hole) throw new Error('Hole not found');
    await hole.destroy();
    return true;
  } catch (error) {
    console.error('Error deleting hole:', error);
    throw error;
  }
}

module.exports = {
  createHole,
  getAllHoles,
  getHolesByField,
  getHoleById,
  updateHole,
  deleteHole,
};
