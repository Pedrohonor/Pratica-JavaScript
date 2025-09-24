// Importa o módulo readline para ler dados digitados pelo usuário no terminal
const readline = require("readline");

// Configuração da interface de leitura/escrita
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Variáveis que vamos preencher
let jogo, plataforma, unidades, preco, pre_venda;

// Função principal
function inicio() {
  console.log("=== Sistema de cadastro de jogos da loja ===\n");

  // Pergunta o nome do jogo
  rl.question("Digite o nome do jogo: ", (resposta1) => {
    jogo = resposta1;

    // Pergunta a plataforma
    rl.question("Digite a plataforma do jogo: ", (resposta2) => {
      plataforma = resposta2;

      // Pergunta o número de cópias
      rl.question("Digite o número de cópias disponíveis: ", (resposta3) => {
        unidades = parseInt(resposta3, 10); // converte string para número inteiro

        // Pergunta o preço
        rl.question("Digite o preço do jogo (R$): ", (resposta4) => {
          preco = parseFloat(resposta4); // converte string para número decimal

          // Pergunta se é pré-venda
          rl.question("Produto em pré-venda? (true = Sim, false = Não): ", (resposta5) => {
            pre_venda = (resposta5.toLowerCase() === "true"); 
            // converte para booleano (true/false)

            // Exibição dos dados cadastrados
            console.log("\n=== Resumo do jogo cadastrado ===\n");
            console.log("Jogo: " + jogo);
            console.log("Plataforma: " + plataforma);
            console.log("Unidades disponíveis: " + unidades);
            console.log("Preço: R$ " + preco.toFixed(2));
            console.log("Pré-venda: " + pre_venda);

            rl.close(); // encerra o programa
          });
        });
      });
    });
  });
}

// Executa a função
inicio();
