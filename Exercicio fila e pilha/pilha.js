let arr = [];
let option = "";

do {
  let cards = "";
  for (let i = 0; i < arr.length; i++) {
    cards += i + 1 + "° - " + arr[i] + "\n";
  }

  option = prompt(
    "Cartas:\n" +
      cards +
      "\nEscolha uma opção:\n1.Adicionar nova carta\n2.Puxar uma carta\n3.Sair"
  );

  switch (option) {
    case "1":
      const inCard = prompt("Qual carta vai ser adicionada?");
      arr.push(inCard);
      break;
    case "2":
      const outcard = arr.pop();
      alert(outcard + " Foi retirada");
      break;
    case "3":
      alert("Saindo...");
      break;
  }
} while (option !== "3");
