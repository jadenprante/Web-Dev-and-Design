export class GameCharacter {
    name = "Hero";
    #health = 100;

    getDescription() {
        return `${this.name} has ${this.#health} health points.`;
    }
}
