let counter = 0;
let visitas = prompt("Você ja visitou uma cidade? Digite s ou n: ");
let cidades = "";

while (visitas === "s") {
  let cidade = prompt("Qual o nome desta cidade? ");
  cidades += " - " + cidade + "\n";
  counter++;
  visitas = prompt("Você ja visitou uma cidade? Digite s ou n: ");
}
alert("Numero de cidades: " + counter + "\nNome das Cidades: " + cidades);
