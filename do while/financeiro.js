let money = prompt("Insira a quantidade que dinheiro disponivel agora: ");
let option = "";

money = parseFloat(money);

do {
  option = prompt(
    "Você está atualmente com " +
      money +
      "R$, gostaria de:\n1. Adicionar dinheiro\n2. Remover dinheiro\n3. Sair"
  );

  if (option == "1") {
    let adiction = prompt("Quanto voce gostaria de adicionar?");
    adiction = parseFloat(adiction);
    money += adiction;
  }
  if (option == "2") {
    let sub = prompt("Quanto voce gostaria de Remover?");
    sub = parseFloat(sub);
    money -= sub;
  }
} while (option != "3");
alert("Encerrando Programa");
