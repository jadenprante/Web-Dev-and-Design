const pokemonName = document.querySelector("#pokemon-name");
const pokemonImage = document.querySelector("#pokemon-image");
const height = document.querySelector("#height");
const weight = document.querySelector("#weight");
const experience = document.querySelector("#experience");
const abilities = document.querySelector("#abilities");
const errorMessage = document.querySelector("#error-message");

async function getPokemon() {
    try {
        const response = await fetch(
            "https://pokeapi.co/api/v2/pokemon/charizard"
        );

        if (!response.ok) {
            throw new Error("Pokemon could not be found.");
        }

        const pokemon = await response.json();

        pokemonName.textContent =
            pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);

        pokemonImage.src = pokemon.sprites.front_default;
        pokemonImage.alt = pokemon.name;

        height.textContent = pokemon.height;
        weight.textContent = pokemon.weight;
        experience.textContent = pokemon.base_experience;

        pokemon.abilities.forEach((ability) => {
            const listItem = document.createElement("li");
            listItem.textContent = ability.ability.name;
            abilities.appendChild(listItem);
        });

    } catch (error) {
        errorMessage.textContent = error.message;
        console.error(error);
    }
}

getPokemon();