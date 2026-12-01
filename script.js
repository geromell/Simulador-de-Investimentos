// BLOCO 1 — Cenário e memória do jogo.
// Todos os valores de dinheiro são centavos: 100000 = 1.000,00 moedas.
const CAPITAL_INICIAL = 100000;
const APORTE = 10000;
const semanas = [ 
  {
    noticia: "A RobôTech prepara um lançamento com primeiras avaliações favoráveis. A Vale Verde negocia novas entregas.",
    desfecho: "O lançamento foi bem recebido e a Vale Verde conseguiu novos clientes.",
    robo: 10, vale: 5
  },
  {
    noticia: "Compradores relatam possíveis falhas nos robôs. Uma rede de mercados considera ampliar as compras da Vale Verde.",
    desfecho: "A RobôTech precisou reparar produtos. A Vale Verde fechou o contrato.",
    robo: -10, vale: 8
  },
  {
    noticia: "A previsão de temporais ameaça as rotas de entrega das duas empresas.",
    desfecho: "Os temporais interromperam transportes e prejudicaram as duas empresas.",
    robo: -15, vale: -5
  },
  {
    noticia: "As estradas começam a reabrir. A RobôTech testa uma atualização para seus produtos.",
    desfecho: "As entregas se recuperaram e a atualização funcionou.",
    robo: 12, vale: 4
  },
  {
    noticia: "Uma concorrente anuncia um robô mais barato. A Vale Verde negocia o fornecimento de um festival.",
    desfecho: "A concorrência prejudicou a RobôTech. O festival aumentou as vendas da Vale Verde.",
    robo: -8, vale: 10
  },
  {
    noticia: "Uma universidade considera comprar robôs. Após o festival, ANVISA investiga fábricas da Vale Verde devido ao surto de Salmonella na cidade",
    desfecho: "A universidade fechou a compra. A ANVISA suspende operações da Vale Verde.",
    robo: 6, vale: -20
  }
];

// MISSÃO 1 — ESCREVA A MEMÓRIA DO JOGO AQUI
let saldo = CAPITAL_INICIAL
let robo = 0
let vale  = 0
let semana = 0
let fase = "decisao"
let ultimaRobo = null
let ultimaVale = null
let ganhoRobo = 0
let ganhoVale = 0
let mensagem = "Bem vindo ao Simulador de Investimentos"
// Consulte a tabela de nomes e significados no capítulo 4.
// As constantes e o calendário acima são apoio; as variáveis serão suas.

// BLOCO 2 — Transformar números em textos para a tela.
function formatar(centavos) {
  return (centavos / 100).toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}
function formatarTaxa(taxa) {
  if (taxa === null) return "Sem rodada anterior";
  if (taxa > 0) return "+" + taxa + "%";
  return taxa + "%";
}

// BLOCO 3 — Mostrar a memória do jogo e atualizar os botões.
function atualizarTela() {
  const patrimonio = saldo + robo + vale;
  const podeOperar = fase === "decisao";
  document.getElementById("semanaAtual").innerText = "Semana " + (semana + 1) + " de " + semanas.length;
  document.getElementById("faseAtual").innerText = "Hora de decidir";
  if (fase === "resultado") document.getElementById("faseAtual").innerText = "Leia o resultado antes de continuar";
  if (fase === "fim") document.getElementById("faseAtual").innerText = "Partida encerrada";
  document.getElementById("saldoAtual").innerText = formatar(saldo);
  document.getElementById("patrimonioAtual").innerText = formatar(patrimonio);
  document.getElementById("roboAtual").innerText = formatar(robo);
  document.getElementById("valeAtual").innerText = formatar(vale);
  document.getElementById("ultimaRobo").innerText = formatarTaxa(ultimaRobo);
  document.getElementById("ultimaVale").innerText = formatarTaxa(ultimaVale);
  document.getElementById("noticia").innerText = semanas[semana].noticia;
  document.getElementById("aviso").innerText = mensagem;

  // disabled impede clicar; as funções também verificam as regras.
  document.getElementById("investirRobo").disabled = !podeOperar || saldo < APORTE;
  document.getElementById("investirVale").disabled = !podeOperar || saldo < APORTE;
  document.getElementById("resgatarRobo").disabled = !podeOperar || robo === 0;
  document.getElementById("resgatarVale").disabled = !podeOperar || vale === 0;
  document.getElementById("encerrar").disabled = !podeOperar;
  document.getElementById("encerrar").hidden = !podeOperar;
  document.getElementById("proxima").disabled = fase !== "resultado";
  document.getElementById("proxima").hidden = fase !== "resultado";
  document.getElementById("painelNoticia").hidden = !podeOperar;
  document.getElementById("painelResultado").hidden = podeOperar;
  document.getElementById("painelFinal").hidden = fase !== "fim";

  document.getElementById("desfecho").innerText = "";
  document.getElementById("resultadoRobo").innerText = "";
  document.getElementById("resultadoVale").innerText = "";
  document.getElementById("resultadoSemana").innerText = "";
  if (!podeOperar) {
    document.getElementById("desfecho").innerText = semanas[semana].desfecho;
    document.getElementById("resultadoRobo").innerText = "RobôTech: " + formatarTaxa(ultimaRobo) + ". Resultado da sua aplicação: " + formatar(ganhoRobo) + " moedas.";
    document.getElementById("resultadoVale").innerText = "Vale Verde: " + formatarTaxa(ultimaVale) + ". Resultado da sua aplicação: " + formatar(ganhoVale) + " moedas.";
    document.getElementById("resultadoSemana").innerText = "Resultado da semana: " + formatar(ganhoRobo + ganhoVale) + " moedas.";
  }
  document.getElementById("patrimonioFinal").innerText = formatar(patrimonio);
  document.getElementById("resultadoFinal").innerText = formatar(patrimonio - CAPITAL_INICIAL);
  const percentual = (patrimonio - CAPITAL_INICIAL) / CAPITAL_INICIAL * 100;
  document.getElementById("percentualFinal").innerText = percentual.toFixed(2).replace(".", ",") + "%";
}

// MISSÃO 2 — ESCREVA O CORPO DE investir AQUI.
function investir(empresa) {
  if (saldo < APORTE) {
    mensagem = "Saldo disponível insuficiente"
    return
  }

  saldo = saldo - APORTE

  if (empresa === "robo") {
    robo = robo + APORTE
  }

  if (empresa === "vale") {
    vale = vale + APORTE
  }

  mensagem = "Investimento realizado com sucesso!"
  atualizarTela()
  
}

//Veja, Gui



// MISSÃO 3 — ESCREVA O CORPO DE resgatar AQUI.
function resgatar(empresa) {
  
  if (empresa === "robo") {
    saldo = saldo + robo
    robo = robo - robo
  }

  if (empresa === "vale") {
    saldo = saldo + vale
    vale = vale - vale
  }

  mensagem = "Investimento resgatado com sucesso!"
  atualizarTela()
}

// MISSÃO 4 — ESCREVA O CORPO DE encerrar AQUI.
function encerrar() {

  if (fase !== "decisao") {
    return;
  }
  
  const dadosSemana = semanas[semana]
  const roboAntes = robo; // guarda o valor antigo
  robo = Math.round(robo + robo * dadosSemana.robo / 100);
  ganhoRobo = robo - roboAntes; // novo menos antigo
  const ultimaRobo = dadosSemana
  
  const valeAntes = vale; // guarda o valor antigo
  vale = Math.round(vale + vale * dadosSemana.vale / 100);
  ganhoVale = vale - valeAntes; // novo menos antigo
  const ultimaVale = dadosSemana

  

  if (semana === semanas.length - 1) {
    fase = "fim"
  } else {
    fase = "resultado"
  }

  mensagem = "Semana encerrada, confira seus resultados abaixo ↓"

  atualizarTela()
}

// MISSÃO 5 — ESCREVA O CORPO DE proxima AQUI.
function proxima() {
  if (fase !== "resultado") {
    return;
  }

  if (semana >= noticia.length - 1) {
    fase = "fim";
    mensagem = "Fim do jogo!";
    atualizarTela();
    return;
  }

  semana+=1;
  fase = "decisao";
  mensagem = "Nova semana! Tome suas decisões.";
  atualizarTela();
}


// MISSÃO 6 — ESCREVA O CORPO DE reiniciar AQUI.
function reiniciar() {
  saldo = CAPITAL_INICIAL
  robo = 0
  vale  = 0
  semana = 0
  fase = "decisao"
  ultimaRobo = null
  ultimaVale = null
  ganhoRobo = 0
  ganhoVale = 0
  mensagem = "Bem vindo ao Simulador de Investimentos"

  atualizarTela()
}

// INICIAR A TELA
atualizarTela()
// Após declarar toda a memória na missão 1, escreva aqui a chamada
// da função de apoio que mostra os valores. Chame-a uma única vez.
