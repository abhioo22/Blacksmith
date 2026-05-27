//Starting resources//
let gold = 10;
let ore = 0;
let wood = 5;
let swords = 0;
let axes = 0;

//fire burning variable//
let fireBurning = false;

//Function to display inventory//
function inventory() {
  return `Current Inventory:
Gold: ${gold}
Ore: ${ore}
Wood: ${wood}
Swords: ${swords}
Axes: ${axes}
Fire Burning: ${fireBurning}`;
}

//fire burning function//
function fire() {
  if (fireBurning) {
    fireBurning = false;
    return "Fire stopped.";
  }

  if (wood >= 1) {
    wood--;
    fireBurning = true;
    return "Fire started. 1 wood used.";
  }

  return "Not enough wood to start the fire.";
}

// buy function//
function buy(item) {
  if (fireBurning) {
    return "You cannot buy while the fire is burning.";
  }

  if (item === "ore") {
    if (gold >= 3) {
      gold -= 3;
      ore++;
      return "Bought 1 ore.";
    }

    return "Not enough gold to buy ore.";
  }

  if (item === "wood") {
    if (gold >= 1) {
      gold--;
      wood++;
      return "Bought 1 wood.";
    }

    return "Not enough gold to buy wood.";
  }

  return "You can only buy ore or wood.";
}

//make function//
function make(item) {
  if (!fireBurning) {
    return "You need to start the fire first.";
  }

  if (item === "sword") {
    if (ore >= 2 && wood >= 1) {
      ore -= 2;
      wood--;
      swords++;
      return "Made 1 sword.";
    }

    return "Not enough ore or wood to make a sword.";
  }

  if (item === "axe") {
    if (ore >= 1 && wood >= 2) {
      ore--;
      wood -= 2;
      axes++;
      return "Made 1 axe.";
    }

    return "Not enough ore or wood to make an axe.";
  }

  return "You can only make sword or axe.";
}

//sell function//
function sell(item) {
  if (fireBurning) {
    return "You cannot sell while the fire is burning.";
  }

  if (item === "sword") {
    if (swords >= 1) {
      swords--;
      gold += 5;
      return "Sold 1 sword for 5 gold.";
    }

    return "You do not have a sword to sell.";
  }

  if (item === "axe") {
    if (axes >= 1) {
      axes--;
      gold += 4;
      return "Sold 1 axe for 4 gold.";
    }

    return "You do not have an axe to sell.";
  }

  return "You can only sell sword or axe.";
}



//help function//
function help() {
  return `INSTRUCTIONS:
Blacksmith is a simple text-based game.

As a blacksmith, you buy ore and wood, start a fire, make weapons, and sell weapons for gold.

COMMANDS:
fire()
buy("ore")
buy("wood")
make("sword")
make("axe")
sell("sword")
sell("axe")
inventory()
help()`;
}

console.log(help());