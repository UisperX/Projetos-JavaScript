let option = "";

do {
  option = prompt(
    "escolha uma das opções a seguir:\nOpção 1\nOpção 2\nOpção 3\nOpção 4\nOpção 5"
  );
  alert("A opção " + option + " foi escolhida");
} while (option != "5");

alert("a opção 5 foi escolhida e o programa ira encerrar");
