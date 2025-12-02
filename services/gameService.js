const { Game, Field } = require('../models');

async function createGame({ fieldId, startTime }) {
  try {
    const game = await Game.create({ fieldId, startTime });
    return game;
  } catch (error) {
    console.error('Error creating game:', error);
    throw error;
  }
}

async function endGame(gameId, endTime) {
  try {
    const game = await Game.findByPk(gameId);
    if (!game) throw new Error('Game not found');
    await game.update({ endTime });
    return game;
  } catch (error) {
    console.error('Error ending game:', error);
    throw error;
  }
}

async function getGamesByField(fieldId) {
  return await Game.findAll({ where: { fieldId } });
}

module.exports = {
  createGame,
  endGame,
  getGamesByField,
};
