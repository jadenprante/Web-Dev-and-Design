<script setup>
import { ref, onMounted } from 'vue';

const API_URL = '/api/games';

const emptyGame = () => ({
    id: null,
    title: '',
    genre: '',
    platform: '',
    releaseYear: '',
    developer: ''
});

// Vue reactive state
const games = ref([]);
const game = ref(emptyGame());
const message = ref('');

// Load game list
async function loadGames() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error('Unable to load games.');
        }

        games.value = await response.json();
    } catch (error) {
        message.value = error.message;
    }
}

// Load one game's details
async function loadGame(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);

        if (!response.ok) {
            throw new Error('Unable to load game.');
        }

        game.value = await response.json();
        message.value = '';
    } catch (error) {
        message.value = error.message;
    }
}

// Prepare form for a new game
function newGame() {
    game.value = emptyGame();
    message.value = '';
}

// Save game
async function saveGame() {
    const editing = game.value.id !== null;

    const data = {
        title: game.value.title.trim(),
        genre: game.value.genre.trim(),
        platform: game.value.platform.trim(),
        releaseYear: Number(game.value.releaseYear),
        developer: game.value.developer.trim()
    };

    try {
        const response = await fetch(
            editing ? `${API_URL}/${game.value.id}` : API_URL,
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

        game.value = result;
        message.value = 'Game saved successfully.';

        await loadGames();
    } catch (error) {
        message.value = error.message;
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

        if (game.value.id === id) {
            newGame();
        }

        message.value = `Deleted ${result.title}.`;
        await loadGames();
    } catch (error) {
        message.value = error.message;
    }
}

// Load games when Vue mounts
onMounted(() => {
    loadGames();
});
</script>

<template>
    <div class="container py-5">
        <header class="text-center mb-4">
            <h1>Video Game Library - Vue</h1>
            <p class="text-muted">Manage your favorite games</p>
        </header>

        <div class="row g-4">
            <section class="col-md-7">
                <div class="card shadow-sm">
                    <div class="card-header d-flex justify-content-between">
                        <h2 class="h5">Games</h2>

                        <div>
                            <button
                                class="btn btn-outline-primary btn-sm me-2"
                                @click="loadGames"
                            >
                                Refresh
                            </button>

                            <button
                                class="btn btn-success btn-sm"
                                @click="newGame"
                            >
                                Add Game
                            </button>
                        </div>
                    </div>

                    <ul class="list-group list-group-flush">
                        <li
                            v-for="item in games"
                            :key="item.id"
                            class="list-group-item d-flex justify-content-between align-items-center"
                        >
                            <div
                                class="game-details"
                                @click="loadGame(item.id)"
                            >
                                <strong>{{ item.title }}</strong>
                                <div class="text-muted">
                                    {{ item.genre }}
                                </div>
                            </div>

                            <button
                                class="btn btn-danger btn-sm"
                                @click="deleteGame(item.id)"
                            >
                                Delete
                            </button>
                        </li>
                    </ul>
                </div>
            </section>

            <section class="col-md-5">
                <div class="card shadow-sm">
                    <div class="card-header">
                        <h2 class="h5">
                            {{ game.id === null ? 'Add Game' : 'Edit Game' }}
                        </h2>
                    </div>

                    <div class="card-body">
                        <form @submit.prevent="saveGame">
                            <label class="form-label">ID</label>
                            <input
                                class="form-control mb-3"
                                :value="game.id ?? ''"
                                disabled
                            >

                            <div class="mb-3">
                                <label class="form-label">Title</label>
                                <input
                                    v-model="game.title"
                                    class="form-control"
                                    required
                                >
                            </div>

                            <div class="mb-3">
                                <label class="form-label">Genre</label>
                                <input
                                    v-model="game.genre"
                                    class="form-control"
                                    required
                                >
                            </div>

                            <div class="mb-3">
                                <label class="form-label">Platform</label>
                                <input
                                    v-model="game.platform"
                                    class="form-control"
                                    required
                                >
                            </div>

                            <div class="mb-3">
                                <label class="form-label">Release Year</label>
                                <input
                                    v-model="game.releaseYear"
                                    type="number"
                                    class="form-control"
                                    required
                                >
                            </div>

                            <div class="mb-3">
                                <label class="form-label">Developer</label>
                                <input
                                    v-model="game.developer"
                                    class="form-control"
                                    required
                                >
                            </div>

                            <button class="btn btn-primary me-2">
                                Save Game
                            </button>

                            <button
                                type="button"
                                class="btn btn-secondary"
                                @click="newGame"
                            >
                                Clear
                            </button>
                        </form>

                        <p class="mt-3">{{ message }}</p>
                    </div>
                </div>
            </section>
        </div>
    </div>
</template>