let word = prompt("Qual a palavra que deve ser verificada?");
let inverted = "";

for (let i = word.length - 1; i >= 0; i--) {
  inverted += word[i];
}

if (word === inverted) {
  alert("A Palavra " + word + " é um palindromo");
} else {
  alert("A Palavra " + word + " não é um palindromo: " + inverted);
}
