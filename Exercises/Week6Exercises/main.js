import { GameCharacter } from "./hobby.js";

const character = new GameCharacter();

console.log("Character name:", character.name);
console.log("Private health:", character["#health"]);

console.log(character.getDescription());