let arr = ["Carlos", "Davi", "Isaac", "José"];
let option = "";

do {
  let pacients = "";
  for (let i = 0; i < arr.length; i++) {
    pacients += i + 1 + "° - " + arr[i] + "\n";
  }

  option = prompt(
    "Pacientes:\n" +
      pacients +
      "\nEscolha uma opção:\n1.Adicionar novo paciente\n2.Atender paciente\n3.Sair"
  );

  switch (option) {
    case "1":
      const inPatient = prompt("Escreva o nome do novo paciente");
      arr.push(inPatient);
      break;
    case "2":
      const outPatient = arr.shift();
      alert(outPatient + " Foi atendido");
      break;
    case "3":
      alert("Saindo...");
      break;
  }
} while (option !== "3");
