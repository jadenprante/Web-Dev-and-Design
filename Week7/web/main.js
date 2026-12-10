// API_URL
const API_URL = "/api/games";

// Observable class
class Observable {
    constructor(value) {
        this.value = value;
        this.listeners = [];
    }

    // Register a listener
    subscribe(listener) {
        this.listeners.push(listener);
    }

    // Update the value and notify listeners
    setValue(value) {
        this.value = value;

        this.listeners.forEach(listener => {
            listener(this.value);
        });
    }

    getValue() {
        return this.value;
    }
}

// Observable game form data
const gameData = new Observable({
    id: null,
    title: "",
    genre: "",
    platform: "",
    releaseYear: "",
    developer: ""
});

// HTML elements
const gameList = document.getElementById("gameList");
const gameForm = document.getElementById("gameForm");

const gameId = document.getElementById("gameId");
const title = document.getElementById("title");
const genre = document.getElementById("genre");
const platform = document.getElementById("platform");
const releaseYear = document.getElementById("releaseYear");
const developer = document.getElementById("developer");

const formTitle = document.getElementById("formTitle");
const formMessage = document.getElementById("formMessage");
const listMessage = document.getElementById("listMessage");

const refreshButton = document.getElementById("refreshButton");
const addButton = document.getElementById("addButton");
const clearButton = document.getElementById("clearButton");

// Update form whenever observable data changes
gameData.subscribe(data => {
    gameId.value = data.id ?? "";
    title.value = data.title;
    genre.value = data.genre;
    platform.value = data.platform;
    releaseYear.value = data.releaseYear;
    developer.value = data.developer;
});

// Fetch and display the list of games
async function loadGames() {
    try {
        listMessage.textContent = "Loading games...";

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load games.");
        }

        const games = await response.json();

        gameList.replaceChildren();

        games.forEach(game => {
            const item = document.createElement("li");
            item.className = "list-group-item";

            const details = document.createElement("div");

            const gameTitle = document.createElement("div");
            gameTitle.className = "game-title";
            gameTitle.textContent = game.title;

            const gameGenre = document.createElement("div");
            gameGenre.className = "game-genre";
            gameGenre.textContent = game.genre;

            details.append(gameTitle, gameGenre);

            // Clicking the game loads its full details
            details.addEventListener("click", () => {
                loadGameDetails(game.id);
            });

            const deleteButton = document.createElement("button");
            deleteButton.className = "btn btn-danger btn-sm delete-button";
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", event => {
                event.stopPropagation();
                deleteGame(game.id);
            });

            item.append(details, deleteButton);
            gameList.appendChild(item);
        });

        listMessage.textContent = `${games.length} game(s) found.`;

    } catch (error) {
        listMessage.textContent = error.message;
    }
}

// Fetch one game's full details
async function loadGameDetails(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);

        if (!response.ok) {
            throw new Error("Unable to load game details.");
        }

        const game = await response.json();

        gameData.setValue(game);

        formTitle.textContent = "Edit Game";
        formMessage.textContent = "";

    } catch (error) {
        formMessage.textContent = error.message;
    }
}

// Prepare the form to add a new game
function prepareNewGame() {
    gameData.setValue({
        id: null,
        title: "",
        genre: "",
        platform: "",
        releaseYear: "",
        developer: ""
    });

    formTitle.textContent = "Add Game";
    formMessage.textContent = "";
}

// Save a new game or update an existing game
gameForm.addEventListener("submit", async event => {
    event.preventDefault();

    const data = gameData.getValue();

    // Read current form values
    const updatedGame = {
        title: title.value.trim(),
        genre: genre.value.trim(),
        platform: platform.value.trim(),
        releaseYear: Number(releaseYear.value),
        developer: developer.value.trim()
    };

    try {
        let response;

        if (data.id === null) {
            // Create a new game
            response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(updatedGame)
            });
        } else {
            // Update an existing game
            response = await fetch(`${API_URL}/${data.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(updatedGame)
            });
        }

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Unable to save game.");
        }

        formMessage.textContent = "Game saved successfully.";

        // Refresh list after modification
        await loadGames();

        // Display the saved game
        gameData.setValue(result);
        formTitle.textContent = "Edit Game";

    } catch (error) {
        formMessage.textContent = error.message;
    }
});

// Delete a game from the dictonary
async function deleteGame(id) {
    const confirmDelete = confirm("Are you sure you want to delete this game?");

    if (!confirmDelete) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Unable to delete game.");
        }

        formMessage.textContent = `Deleted ${result.title}.`;

        // Clear form if deleted game was selected
        if (gameData.getValue().id === id) {
            prepareNewGame();
        }

        // Refresh list after deletion
        await loadGames();

    } catch (error) {
        formMessage.textContent = error.message;
    }
}

// Button events
refreshButton.addEventListener("click", loadGames);

addButton.addEventListener("click", prepareNewGame);

clearButton.addEventListener("click", prepareNewGame);

// Load games when the page starts
loadGames();
prepareNewGame();
