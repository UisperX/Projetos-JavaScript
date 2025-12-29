let char1 = prompt("Insira o Nome do 1° Personagem: ");
let damage1 = prompt("Insira o Dano do 1° Personagem: ");
let char2 = prompt("Insira o Nome do 2° Personagem: ");
let health2 = prompt("Insira a Vida do 2° Personagem: ");
let defense = prompt("Insira o Poder de Defesa 2° Personagem: ");
let shield = prompt("O Segundo personagem possui um escudo? Insira s ou n");

damage1 = parseFloat(damage1);
defense = parseFloat(defense);
health2 = parseFloat(health2);

if (damage1 > defense && shield === "n") {
  damage1 = damage1 - defense;
  health2 = health2 - damage1;
} else if (damage1 > defense && shield === "s") {
  damage1 = (damage1 - defense) / 2;
  health2 = health2 - damage1;
} else if (damage1 <= defense) {
  damage1 = damage1 - damage1;
}
alert(
  "O personagem " +
    char2 +
    " Recebeu " +
    damage1 +
    " De dano e agora está com " +
    health2 +
    " De Vida!"
);
