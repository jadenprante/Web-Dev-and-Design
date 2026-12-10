import { MemoryGame } from './MemoryGame.js';

// Get HTML elements
const gameBoard = document.getElementById('gameBoard');
const gameTimer = document.getElementById('gameTimer');
const cardTemplate = document.getElementById('gameCard');
const newGameButton = document.getElementById('newGame');
const errorMessage = document.getElementById('errorMessage');

// Keep the button disabled until the game loads
newGameButton.disabled = true;

// Create the game object
const game = new MemoryGame(gameBoard, gameTimer, cardTemplate);

// Wait for card definitions to load
try {

    await game.ready;

    // Start the initial game
    game.newGame(10);

    // Connect the New Game button
    newGameButton.addEventListener('click', () => {
        game.newGame(10);
    });

    // Enable the button
    newGameButton.disabled = false;

} catch (error) {

    console.error('Unable to initialize the game:', error);

    errorMessage.textContent = 'Unable to start the game. Check the browser console and reload the page.';
}