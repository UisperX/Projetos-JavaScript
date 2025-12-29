let num1 = prompt("Digite o primeiro numero");
let num2 = prompt("Digite o segundo numero");

num1 = parseFloat(num1);
num2 = parseFloat(num2);

let subtracao = num1 - num2;
let divisao = num1 / num2;
let multiplicacao = num1 * num2;
let soma = num1 + num2;

alert(
  "A Soma dos Numeros é: " +
    soma +
    "\n A Subtração dos Numeros é: " +
    subtracao +
    "\n A divisão dos Numeros é: " +
    divisao +
    "\n A multiplicação dos Numeros é: " +
    multiplicacao
);
