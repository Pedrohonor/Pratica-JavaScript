function inicio() {
  let mensagem = "Escolha seu candidato:\n";
  mensagem += "1 - Candidato A\n";
  mensagem += "2 - Candidato B\n";
  mensagem += "3 - Candidato C\n";
  mensagem += "4 - Candidato D\n";

  let voto = parseInt(prompt(mensagem), 10);

  alert("Você votou no candidato número " + voto);
}

inicio();
