
import { shuffle } from './ArrayShuffle.js';

export class MemoryGame {

    // Array of different card images and names
    cardDefinitions = null;

    // Array of card objects that represent the cards on the game board
    gameCards = [];

    // Value of the timer displayed to the user
    gameTime = 0;

    // Reference to the timer created by setInterval
    gameTimer = null;

    // References to HTML elements
    gameBoardElement = null;
    gameTimerElement = null;
    cardTemplate = null;

    // Tracks the currently flipped cards
    flippedCards = [];

    // Tracks how many matches have been found
    matchesFound = 0;
    totalMatches = 0;

    // Reference to the timeout for mismatched cards
    mismatchTimer = null;

    // Stores the promise from the fetch request
    ready = null;

    constructor(gameBoardElement, gameTimerElement, cardTemplate) {

        this.gameBoardElement = gameBoardElement;
        this.gameTimerElement = gameTimerElement;
        this.cardTemplate = cardTemplate;

        this.ready = fetch(new URL('../json/CardDef.json', import.meta.url))
            .then(response => {
                if (!response.ok) {
                    throw new Error(
                        `Unable to load card definitions: HTTP ${response.status}`
                    );
                }

                return response.json();
            })
            .then(data => {
                this.cardDefinitions = data;
            });
    }

    // Updates the game timer
    updateGameTime() {
        this.gameTime++;
        this.gameTimerElement.textContent = this.gameTime;
    }

    // Starts a new game
    newGame(numMatches) {

        // Do not allow more than 10 matches
        if (numMatches > 10) {
            alert("You cannot have more than 10 matches.");
            return;
        }

        // Reset the previous timers
        clearInterval(this.gameTimer);
        clearTimeout(this.mismatchTimer);

        this.gameTimer = null;
        this.mismatchTimer = null;

        // Reset game information
        this.gameTime = 0;
        this.gameTimerElement.textContent = 0;

        this.flippedCards = [];
        this.matchesFound = 0;
        this.totalMatches = numMatches;

        // Remove previous cards
        this.gameBoardElement.replaceChildren();

        // Create an empty array for the cards
        this.gameCards = [];

        // Check that enough card definitions exist
        if (!Array.isArray(this.cardDefinitions) ||
            this.cardDefinitions.length < numMatches) {
            throw new Error("Not enough card definitions were loaded.");
        }

        // Create matching card pairs
        for (let i = 0; i < numMatches; i++) {

            // Create the first card
            let card1 = this.cardTemplate.content.cloneNode(true);
            let cardElement1 = card1.querySelector("li");

            cardElement1.dataset.name = this.cardDefinitions[i].name;
            cardElement1.dataset.url = this.cardDefinitions[i].url;
            cardElement1.dataset.active = "false";
            cardElement1.dataset.matched = "false";

            cardElement1.addEventListener("click", () => {
                this.flipCard(cardElement1);
            });

            this.gameCards.push(card1);

            // Create the second card
            let card2 = this.cardTemplate.content.cloneNode(true);
            let cardElement2 = card2.querySelector("li");

            cardElement2.dataset.name = this.cardDefinitions[i].name;
            cardElement2.dataset.url = this.cardDefinitions[i].url;
            cardElement2.dataset.active = "false";
            cardElement2.dataset.matched = "false";

            cardElement2.addEventListener("click", () => {
                this.flipCard(cardElement2);
            });

            this.gameCards.push(card2);
        }

        // Shuffle the cards
        shuffle(this.gameCards);

        // Add cards to the game board
        for (let card of this.gameCards) {
            this.gameBoardElement.append(card);
        }

        // Start the timer
        this.gameTimer = setInterval(() => {
            this.updateGameTime();
        }, 1000);
    }

    // Flips a card when clicked
    flipCard(card) {

        // Do not allow another click while two cards are being checked
        if (this.flippedCards.length >= 2) {
            return;
        }

        // Do not flip cards that are already active or matched
        if (card.dataset.active === "true" ||
            card.dataset.matched === "true") {
            return;
        }

        // Flip the card over
        card.dataset.active = "true";
        card.style.backgroundImage = `url('${card.dataset.url}')`;

        // Add the card to the flipped cards array
        this.flippedCards.push(card);

        // Check for a match when two cards are flipped
        if (this.flippedCards.length === 2) {
            this.checkMatch();
        }
    }

    // Checks whether two flipped cards match
    checkMatch() {

        let card1 = this.flippedCards[0];
        let card2 = this.flippedCards[1];

        // Check if the card names match
        if (card1.dataset.name === card2.dataset.name) {

            // Mark both cards as matched
            card1.dataset.matched = "true";
            card2.dataset.matched = "true";

            // Set active to false
            card1.dataset.active = "false";
            card2.dataset.active = "false";

            // Increase the match count
            this.matchesFound++;

            // Clear the flipped cards
            this.flippedCards = [];

            // Check if all matches have been found
            if (this.matchesFound === this.totalMatches) {
                this.endGame();
            }

        } else {

            // Wait two seconds before flipping the cards back
            this.mismatchTimer = setTimeout(() => {

                card1.dataset.active = "false";
                card2.dataset.active = "false";

                // Return cards to their default image
                card1.style.backgroundImage = "url('./img/animemory.png')";
                card2.style.backgroundImage = "url('./img/animemory.png')";

                // Clear the flipped cards
                this.flippedCards = [];

                this.mismatchTimer = null;

            }, 2000);
        }
    }

    // Ends the game when all matches are found
    endGame() {

        // Stop the game timer
        clearInterval(this.gameTimer);
        this.gameTimer = null;

        // Display the winning message
        alert(
            `Congratulations! You found all the matches in ${this.gameTime} seconds!`
        );
    }
}
