// Constan Variables
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());

// Serve the web interface
app.use(express.static(path.join(__dirname, "../web")));

// Hard-coded video game data (I like video games)
const games = [
    {
        id: 1,
        title: "The Legend of Zelda: Breath of the Wild",
        genre: "Adventure",
        platform: "Nintendo Switch",
        releaseYear: 2017,
        developer: "Nintendo"
    },
    {
        id: 2,
        title: "Minecraft",
        genre: "Sandbox",
        platform: "PC",
        releaseYear: 2011,
        developer: "Mojang"
    },
    {
        id: 3,
        title: "Super Mario Odyssey",
        genre: "Platformer",
        platform: "Nintendo Switch",
        releaseYear: 2017,
        developer: "Nintendo"
    }
];

// Helper function to find a game by ID
function findGame(id) {
    return games.find(game => game.id === Number(id));
}

// GET: Retrieve a list of games
// Only return selected properties
app.get("/api/games", (req, res) => {
    const gameList = games.map(game => ({
        id: game.id,
        title: game.title,
        genre: game.genre
    }));

    res.status(200).json(gameList);
});

// GET: Retrieve one game by ID
app.get("/api/games/:id", (req, res) => {
    const game = findGame(req.params.id);

    if (!game) {
        return res.status(404).json({
            error: "Game not found."
        });
    }

    res.status(200).json(game);
});

// POST: Create a new game
app.post("/api/games", (req, res) => {
    const { title, genre, platform, releaseYear, developer } = req.body;

    if (!title || !genre || !platform || !releaseYear || !developer) {
        return res.status(400).json({
            error: "All game properties are required."
        });
    }

    const newGame = {
        id: Math.max(0, ...games.map(game => game.id)) + 1,
        title,
        genre,
        platform,
        releaseYear: Number(releaseYear),
        developer
    };

    games.push(newGame);

    res.status(201).json(newGame);
});

// PUT: Update an existing game
app.put("/api/games/:id", (req, res) => {
    const game = findGame(req.params.id);

    if (!game) {
        return res.status(404).json({
            error: "Game not found."
        });
    }

    const { title, genre, platform, releaseYear, developer } = req.body;

    if (!title || !genre || !platform || !releaseYear || !developer) {
        return res.status(400).json({
            error: "All game properties are required."
        });
    }

    game.title = title;
    game.genre = genre;
    game.platform = platform;
    game.releaseYear = Number(releaseYear);
    game.developer = developer;

    res.status(200).json(game);
});

// DELETE: Delete a game by ID
app.delete("/api/games/:id", (req, res) => {
    const index = games.findIndex(
        game => game.id === Number(req.params.id)
    );

    if (index === -1) {
        return res.status(404).json({
            error: "Game not found."
        });
    }

    const deletedGame = games.splice(index, 1)[0];

    res.status(200).json(deletedGame);
});

// GET: HTTP 418 I'm a teapot
app.get("/api/teapot", (req, res) => {
    res.status(418).json({
        message: "I'm a teapot. I cannot brew coffee."
    });
});

// Handle invalid API routes
app.use("/api", (req, res) => {
    res.status(404).json({
        error: "API endpoint not found."
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});