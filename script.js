const projetos = [
  {
    nome: "MACCHINA-ENGINE",
    categoria: "Gestão de estoque e operações",
    descricao: "Sistema de loja de autopeças com API FastAPI, PostgreSQL, catálogo, controle de estoque, compatibilidade veicular confirmada, orçamentos versionados, autenticação e permissões no servidor. Funcional e testado localmente; ainda sem publicação em produção.",
    link: "https://github.com/Leandrodev7/MACCHINA-ENGINE#readme",
    acao: "Ler documentação ↗",
    repositorio: "https://github.com/Leandrodev7/MACCHINA-ENGINE",
    status: "PROJETO LOCAL TESTADO",
    principal: true
  },
  {
    nome: "Distribuidora São Judas Tadeu",
    categoria: "Site institucional · cliente autorizado",
    descricao: "Site institucional de uma distribuidora de bebidas, água e gás em Santa Felicidade, Curitiba. Projeto de cliente apresentado com autorização do proprietário.",
    link: "https://site-sao-judas-tadeu.leandromassuquetto.workers.dev/",
    acao: "Abrir site ↗",
    status: "SITE PUBLICADO"
  },
  {
    nome: "A Gás Curitiba",
    categoria: "Site institucional · cliente autorizado",
    descricao: "Site institucional da A Gás Curitiba, com apresentação da empresa e informações para atendimento e pedidos.",
    link: "https://a-gas-curitiba.leandromassuquetto.workers.dev/",
    acao: "Abrir site ↗",
    status: "SITE PUBLICADO"
  },
  {
    nome: "CICLO",
    categoria: "Gestão de assinaturas",
    descricao: "Plataforma de demonstração para gestão de planos e clientes, com fluxo de contratação simulado. Pagamentos reais e envio automático de e-mails estão desabilitados.",
    link: "https://ciclo.leandromassuquetto.workers.dev/",
    repositorio: "https://github.com/Leandrodev7/CICLO"
  },
  {
    nome: "Massu Inteligência Financeira",
    categoria: "Finanças",
    descricao: "Aplicação voltada à organização financeira e ao acompanhamento de informações individuais.",
    link: "https://massu-inteligencia-financeira.leandromassuquetto.workers.dev/",
    repositorio: "https://github.com/Leandrodev7/-Massu-Inteligencia-Financeira"
  },
  {
    nome: "Paraná Log Express",
    categoria: "Logística",
    descricao: "Ferramenta de apoio à gestão de entregas e transporte, com cálculos de frete, combustível, pedágios, despesas, lucro e margem.",
    link: "https://parana-log-express.leandromassuquetto.workers.dev/",
    repositorio: "https://github.com/Leandrodev7/Parana-Log-Express"
  },
  {
    nome: "Macchina Monitor",
    categoria: "Simulação interativa",
    descricao: "Simulador de painel automotivo com indicadores visuais que respondem à interação do usuário.",
    link: "https://macchina-monitor.leandromassuquetto.workers.dev/",
    repositorio: "https://github.com/Leandrodev7/Macchina-Monitor"
  },
  {
    nome: "ROMA Marcenaria",
    categoria: "Site institucional",
    descricao: "Site de apresentação de serviços e soluções do setor de marcenaria.",
    link: "https://roma-marcenaria.leandromassuquetto.workers.dev/",
    repositorio: "https://github.com/Leandrodev7/roma-marcenaria"
  }
];

const grade = document.getElementById("grade");
const vazio = document.getElementById("vazio");
const busca = document.getElementById("busca");
const contador = document.getElementById("contador");

function limpar(texto) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function criarLink(rotulo, endereco) {
  const link = document.createElement("a");
  link.textContent = rotulo;
  link.href = endereco;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function criarCartao(projeto, indice) {
  const cartao = document.createElement("article");
  cartao.className = projeto.principal ? "projeto principal" : "projeto";

  const topo = document.createElement("div");
  topo.className = "projeto-topo";

  const numero = document.createElement("span");
  numero.className = "projeto-numero";
  numero.textContent = String(indice + 1).padStart(2, "0");

  const categoria = document.createElement("span");
  categoria.className = "projeto-categoria";
  categoria.textContent = projeto.categoria;

  topo.append(numero, categoria);

  const titulo = document.createElement("h3");
  titulo.textContent = projeto.nome;

  const descricao = document.createElement("p");
  descricao.textContent = projeto.descricao;
  cartao.append(topo, titulo, descricao);

  if (projeto.status) {
    const status = document.createElement("span");
    status.className = "status";
    status.textContent = projeto.status;
    cartao.append(status);
  }

  const acoes = document.createElement("div");
  acoes.className = "acoes";
  acoes.append(criarLink(projeto.acao || "Abrir demonstração ↗", projeto.link));

  if (projeto.repositorio) {
    acoes.append(criarLink("Ver repositório ↗", projeto.repositorio));
  }

  cartao.append(acoes);
  return cartao;
}

function mostrar(termo = "") {
  const pesquisa = limpar(termo.trim());
  const encontrados = projetos
    .map((projeto, indice) => ({ projeto, indice }))
    .filter(({ projeto }) =>
      limpar(projeto.nome + " " + projeto.categoria + " " + projeto.descricao).includes(pesquisa)
    );

  grade.replaceChildren(...encontrados.map(({ projeto, indice }) => criarCartao(projeto, indice)));
  vazio.hidden = encontrados.length > 0;
  contador.textContent = encontrados.length + (encontrados.length === 1 ? " projeto" : " projetos");
}

busca.addEventListener("input", (evento) => mostrar(evento.target.value));
mostrar();
