let num = prompt("Insira o numero que será tabuado: ");
let resultado = "";
let multi = 0;

num = parseFloat(num);

for (let i = 0; i <= 20; i++) {
  multi = num * i;
  resultado += num + " X " + i + " = " + multi + "\n";
}
alert("A tabuada do " + num + " é\n" + resultado);
