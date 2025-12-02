const gameService = require('../services/gameService');

async function createGame(req, res, next) {
  try {
    const game = await gameService.createGame(req.body);
    res.status(201).json({ success: true, data: game });
  } catch (err) {
    next(err);
  }
}

async function endGame(req, res, next) {
  try {
    const game = await gameService.endGame(req.params.id, req.body.endTime);
    res.json({ success: true, data: game });
  } catch (err) {
    next(err);
  }
}

async function getGamesByField(req, res, next) {
  try {
    const games = await gameService.getGamesByField(req.params.fieldId);
    res.json({ success: true, data: games });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createGame,
  endGame,
  getGamesByField,
};
