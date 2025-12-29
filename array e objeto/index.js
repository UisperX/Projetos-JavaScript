let imoveis = [];
let option = "";

do {
  option = prompt(
    "Imoveis:\n" +
      imoveis.length +
      "\nEscolha uma opção:\n1.Adicionar Imóvel\n2.Mostrar todos os imóveis salvos\n3.Sair"
  );
  switch (option) {
    case "1":
      const imovel = {};

      imovel.proprietário = prompt("Insira o nome do proprietário");
      imovel.quartos = prompt("Insira o numero de quartos");
      imovel.banheiros = prompt("Insira a quantidade de banheiros");
      imovel.garagem = prompt("Possui Garagem? S ou N");

      const confirmacao = confirm(
        "Salvar Imovel?\nProprietário: " +
          imovel.proprietário +
          "\nNúmero de quartos: " +
          imovel.quartos +
          "\nNúmero de Banheiros: " +
          imovel.banheiros +
          "\nGaragem: " +
          imovel.garagem
      );

      if (confirmacao) {
        imoveis.push(imovel);
      }
      break;
    case "2":
      for (let i = 0; i < imoveis.length; i++) {
        alert(
          "Imóvel " +
            (i + 1) +
            "\nProprietário: " +
            imoveis[i].proprietário +
            "\nNúmero de quartos: " +
            imoveis[i].quartos +
            "\nNúmero de Banheiros: " +
            imoveis[i].banheiros +
            "\nGaragem: " +
            imoveis[i].garagem
        );
      }
      break;
    case "3":
      alert("Finalizando...");
      break;
    default:
      alert("Opção invalida");
      break;
  }
} while (option != "3");
console.log(imoveis);
