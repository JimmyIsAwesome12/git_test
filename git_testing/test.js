



function Player(name, marker) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor")
    }
    this.name = name;
    this.marker = marker;
    this.sayName = function() {
        console.log(this.name);
    };
}

const player = new Player("steve", "X");
const player2 = new Player("also steve", "O");
player.sayName();
player2.sayName();