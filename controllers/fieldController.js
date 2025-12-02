const fieldService = require('../services/fieldService');

async function getFields(req, res, next) {
  try {
    const fields = await fieldService.getAllFields();
    res.json({ success: true, data: fields });
  } catch (err) {
    next(err);
  }
}

async function getField(req, res, next) {
  try {
    const field = await fieldService.getFieldById(req.params.id);
    if (!field) return res.status(404).json({ success: false, message: 'Field not found' });
    res.json({ success: true, data: field });
  } catch (err) {
    next(err);
  }
}

async function createField(req, res, next) {
  try {
    const field = await fieldService.createField(req.body);
    res.status(201).json({ success: true, data: field });
  } catch (err) {
    next(err);
  }
}

async function updateField(req, res, next) {
  try {
    const field = await fieldService.updateField(req.params.id, req.body);
    res.json({ success: true, data: field });
  } catch (err) {
    next(err);
  }
}

async function deleteField(req, res, next) {
  try {
    await fieldService.deleteField(req.params.id);
    res.json({ success: true, message: 'Field deleted' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getFields,
  getField,
  createField,
  updateField,
  deleteField,
};
