console.log(`Insert a nickname for your character:`);

let characterName = Akiza;
let XP = 0;
let level;

switch (true) {
  case XP <= 1000:
    level = "Iron";
    break;
  case XP > 1000 && XP <= 2000:
    level = "Bronze";
    break;
  case XP > 2000 && XP <= 5000:
    level = "Silver";
    break;
  case XP > 5000 && XP <= 7000:
    level = "Gold";
    break;
  case XP > 7000 && XP <= 8000:
    level = "Platin";
    break;
  case XP > 8000 && XP <= 9000:
    level = "Ascendent";
    break;
  case XP > 9000 && XP <= 10000:
    level = "Immortal";
    break;
  case XP >= 10001:
    level = "Radiant";
    break;
  default:
    level = "Unknown";
}

//mostrar na tela
console.log(`The hero named ${characterName} is in ${level} level.`);
