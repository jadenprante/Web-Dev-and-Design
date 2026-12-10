import { useEffect, useState } from 'react';
import './App.css';

const API_URL = '/api/games';

const emptyGame = {
    id: null,
    title: '',
    genre: '',
    platform: '',
    releaseYear: '',
    developer: ''
};

function App() {
    const [games, setGames] = useState([]);
    const [game, setGame] = useState(emptyGame);
    const [message, setMessage] = useState('');

    // Load game list
    async function loadGames() {
        try {
            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error('Unable to load games.');
            }

            setGames(await response.json());
        } catch (error) {
            setMessage(error.message);
        }
    }

    // Load one game's details
    async function loadGame(id) {
        try {
            const response = await fetch(`${API_URL}/${id}`);

            if (!response.ok) {
                throw new Error('Unable to load game.');
            }

            setGame(await response.json());
            setMessage('');
        } catch (error) {
            setMessage(error.message);
        }
    }

    // Clear form for a new game
    function newGame() {
        setGame(emptyGame);
        setMessage('');
    }

    // Save game
    async function saveGame(event) {
        event.preventDefault();

        const data = {
            title: game.title.trim(),
            genre: game.genre.trim(),
            platform: game.platform.trim(),
            releaseYear: Number(game.releaseYear),
            developer: game.developer.trim()
        };

        const editing = game.id !== null;

        try {
            const response = await fetch(
                editing ? `${API_URL}/${game.id}` : API_URL,
                {
                    method: editing ? 'PUT' : 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(data)
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || 'Unable to save game.');
            }

            setGame(result);
            setMessage('Game saved successfully.');

            await loadGames();
        } catch (error) {
            setMessage(error.message);
        }
    }

    // Delete game
    async function deleteGame(id) {
        if (!confirm('Are you sure you want to delete this game?')) {
            return;
        }

        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'DELETE'
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || 'Unable to delete game.');
            }

            if (game.id === id) {
                newGame();
            }

            setMessage(`Deleted ${result.title}.`);
            await loadGames();
        } catch (error) {
            setMessage(error.message);
        }
    }

    // Load games when React first renders
    useEffect(() => {
        loadGames();
    }, []);

    // Update one property of the game form
    function updateField(event) {
        const { name, value } = event.target;

        setGame(previous => ({
            ...previous,
            [name]: value
        }));
    }

    return (
        <div className="container py-5">
            <header className="text-center mb-4">
                <h1>Video Game Library - React</h1>
                <p className="text-muted">Manage your favorite games</p>
            </header>

            <div className="row g-4">
                <section className="col-md-7">
                    <div className="card shadow-sm">
                        <div className="card-header d-flex justify-content-between">
                            <h2 className="h5">Games</h2>

                            <div>
                                <button
                                    className="btn btn-outline-primary btn-sm me-2"
                                    onClick={loadGames}
                                >
                                    Refresh
                                </button>

                                <button
                                    className="btn btn-success btn-sm"
                                    onClick={newGame}
                                >
                                    Add Game
                                </button>
                            </div>
                        </div>

                        <ul className="list-group list-group-flush">
                            {games.map(item => (
                                <li
                                    key={item.id}
                                    className="list-group-item d-flex justify-content-between align-items-center"
                                >
                                    <div
                                        className="game-details"
                                        onClick={() => loadGame(item.id)}
                                    >
                                        <strong>{item.title}</strong>
                                        <div className="text-muted">
                                            {item.genre}
                                        </div>
                                    </div>

                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => deleteGame(item.id)}
                                    >
                                        Delete
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section className="col-md-5">
                    <div className="card shadow-sm">
                        <div className="card-header">
                            <h2 className="h5">
                                {game.id === null ? 'Add Game' : 'Edit Game'}
                            </h2>
                        </div>

                        <div className="card-body">
                            <form onSubmit={saveGame}>
                                <label className="form-label">ID</label>
                                <input
                                    className="form-control mb-3"
                                    value={game.id ?? ''}
                                    disabled
                                />

                                {[
                                    ['title', 'Title'],
                                    ['genre', 'Genre'],
                                    ['platform', 'Platform'],
                                    ['releaseYear', 'Release Year'],
                                    ['developer', 'Developer']
                                ].map(([name, label]) => (
                                    <div className="mb-3" key={name}>
                                        <label className="form-label">
                                            {label}
                                        </label>

                                        <input
                                            className="form-control"
                                            name={name}
                                            type={name === 'releaseYear' ? 'number' : 'text'}
                                            value={game[name]}
                                            onChange={updateField}
                                            required
                                        />
                                    </div>
                                ))}

                                <button className="btn btn-primary me-2">
                                    Save Game
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={newGame}
                                >
                                    Clear
                                </button>
                            </form>

                            <p className="mt-3">{message}</p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}

export default App;