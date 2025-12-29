const carro1 = prompt("Digite o nome do 1° Carro: ");
const velocidade1 = prompt("Digite a velocidade do 1° Carro: ");
const carro2 = prompt("Digite o nome do 2° Carro: ");
const velocidade2 = prompt("Digite a velocidade do 2° Carro: ");

if (velocidade1 < velocidade2) {
  alert("O Carro " + carro2 + " é o mais veloz");
} else if (velocidade1 > velocidade2) {
  alert("O Carro " + carro1 + " é o mais veloz");
} else if (velocidade1 == velocidade2) {
  alert("Os Carros possuem a mesma velocidade");
}
