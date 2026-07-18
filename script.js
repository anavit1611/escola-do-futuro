const perguntas = [
  {
    enunciado:
      "Na Escola do Futuro, qual experiência você escolhe para a primeira aula na sala holográfica?",
    alternativas: [
      {
        texto: "Mergulhar em um recife de corais virtual.",
        afirmacao:
          "Na sala holográfica, mergulhou em um recife de corais cheio de criaturas luminosas.",
      },
      {
        texto: "Caminhar por uma cidade do Egito Antigo.",
        afirmacao:
          "Na sala holográfica, caminhou por uma cidade do Egito Antigo e conheceu suas construções.",
      },
    ],
  },
  {
    enunciado:
      "Um robô ajudante se oferece para acompanhar você durante o dia. Qual habilidade ele terá?",
    alternativas: [
      {
        texto: "Organizar livros, materiais e projetos.",
        afirmacao:
          "Seu robô ajudante organizou os materiais e deixou cada projeto pronto para a próxima aula.",
      },
      {
        texto: "Traduzir conversas com estudantes de outros países.",
        afirmacao:
          "Seu robô ajudante traduziu conversas e apresentou colegas de várias partes do mundo.",
      },
    ],
  },
  {
    enunciado:
      "No laboratório tecnológico, qual experiência você gostaria de realizar?",
    alternativas: [
      {
        texto: "Construir uma pequena estufa para Marte.",
        afirmacao:
          "No laboratório, construiu uma estufa capaz de cultivar plantas em uma futura base de Marte.",
      },
      {
        texto: "Criar uma maquete de cidade movida a energia limpa.",
        afirmacao:
          "No laboratório, criou uma cidade em miniatura iluminada por fontes de energia limpa.",
      },
    ],
  },
  {
    enunciado:
      "Na atividade criativa, o que você decide produzir com as ferramentas de inteligência artificial?",
    alternativas: [
      {
        texto: "Uma música com instrumentos futuristas.",
        afirmacao:
          "Na atividade criativa, compôs uma música com instrumentos que ainda nem existem.",
      },
      {
        texto: "Uma animação sobre uma viagem entre planetas.",
        afirmacao:
          "Na atividade criativa, produziu uma animação sobre uma divertida viagem entre planetas.",
      },
    ],
  },
  {
    enunciado:
      "A última aula será uma excursão tecnológica. Qual destino você escolhe?",
    alternativas: [
      {
        texto: "Uma cidade inteligente cheia de transportes voadores.",
        afirmacao:
          "Para terminar o dia, visitou uma cidade inteligente e passeou em um transporte voador.",
      },
      {
        texto: "Uma base de pesquisas construída na Lua.",
        afirmacao:
          "Para terminar o dia, conheceu uma base lunar e observou a Terra pela janela do laboratório.",
      },
    ],
  },
];

function avancarJogo(estado, opcaoSelecionada) {
  return {
    atual: estado.atual + 1,
    historia: [...estado.historia, opcaoSelecionada.afirmacao],
  };
}

function iniciarInterface() {
  const caixaPerguntas = document.querySelector(".caixa-perguntas");
  const caixaAlternativas = document.querySelector(".caixa-alternativas");
  const textoResultado = document.querySelector(".texto-resultado");
  const progresso = document.querySelector(".progresso");
  let estado = { atual: 0, historia: [] };

  function mostraResultado() {
    progresso.textContent = "Missão concluída";
    caixaPerguntas.textContent = "Em 2049...";
    caixaAlternativas.replaceChildren();
    textoResultado.textContent = estado.historia.join(" ");
  }

  function mostraPergunta() {
    const perguntaAtual = perguntas[estado.atual];

    if (!perguntaAtual) {
      mostraResultado();
      return;
    }

    progresso.textContent = `Pergunta ${estado.atual + 1} de ${perguntas.length}`;
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.replaceChildren();

    for (const opcao of perguntaAtual.alternativas) {
      const botao = document.createElement("button");
      botao.type = "button";
      botao.textContent = opcao.texto;
      botao.addEventListener("click", () => {
        estado = avancarJogo(estado, opcao);
        mostraPergunta();
      });
      caixaAlternativas.appendChild(botao);
    }
  }

  mostraPergunta();
}

if (typeof document !== "undefined") {
  iniciarInterface();
}

// ponytail: este export permite testar o script do navegador sem instalar ferramentas.
if (typeof module !== "undefined") {
  module.exports = { perguntas, avancarJogo };
}
