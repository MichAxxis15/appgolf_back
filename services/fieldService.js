const { Field } = require('../models');

async function createField(data) {
  try {
    const field = await Field.create(data);
    return field;
  } catch (error) {
    console.error('Error creating field:', error);
    throw error;
  }
}

async function getAllFields() {
  return await Field.findAll();
}

async function getFieldById(id) {
  return await Field.findByPk(id);
}

async function updateField(id, data) {
  try {
    const field = await Field.findByPk(id);
    if (!field) throw new Error('Field not found');
    await field.update(data);
    return field;
  } catch (error) {
    console.error('Error updating field:', error);
    throw error;
  }
}

async function deleteField(id) {
  try {
    const field = await Field.findByPk(id);
    if (!field) throw new Error('Field not found');
    await field.destroy();
    return true;
  } catch (error) {
    console.error('Error deleting field:', error);
    throw error;
  }
}

module.exports = {
  createField,
  getAllFields,
  getFieldById,
  updateField,
  deleteField,
};
