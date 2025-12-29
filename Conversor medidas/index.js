const number = prompt("Digite o valor que será convertido: ");
const mesure = prompt(
  "Escolha uma opção de conversão: \nMilímetro(1)\nCentímetro(2)\nDecímetro(3)\nDecâmetro(4)\nHectômetro(5)\nQuilômetro(6)"
);

const numberNum = parseFloat(number);

switch (mesure) {
  case "1":
    alert("A conversão para Milímetros é " + numberNum * 1000);
    break;

  case "2":
    alert("A conversão para Centímetros é " + numberNum * 100);
    break;

  case "3":
    alert("A conversão para Decímetros é " + numberNum * 10);
    break;

  case "4":
    alert("A conversão para Decâmetro é " + numberNum * 0.1);
    break;

  case "5":
    alert("A conversão para Hectômetro é " + numberNum * 0.01);
    break;

  case "6":
    alert("A conversão para Quilômetro é " + numberNum * 0.001);
    break;

  default:
    alert("Opção Inválida");
    break;
}
