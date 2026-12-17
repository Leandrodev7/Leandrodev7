const projetos = [
  {
    nome: "Campeonato Profissional V4",
    descricao: "Plataforma de gerenciamento de campeonatos de futebol, com equipes, classificação, jogos, artilharia e temporadas. Integração com Supabase e controle de acesso administrativo. Testes funcionais de inclusão, exclusão e persistência realizados.",
    link: "https://campeonato-profissional-v4.leandromassuquetto.workers.dev/",
    repositorio: "https://github.com/Leandrodev7/Campeonato-Profissional-V4",
    status: "PUBLICADO · TESTES FUNCIONAIS REALIZADOS",
    principal: true
  },
  {
    nome: "CICLO",
    descricao: "Plataforma de gestão de assinaturas e planos, com cadastro de clientes e fluxo de contratação em ambiente de demonstração. Pagamentos reais desabilitados.",
    link: "https://ciclo.leandromassuquetto.workers.dev/",
    repositorio: "https://github.com/Leandrodev7/CICLO",
    status: "DEMONSTRAÇÃO PÚBLICA"
  },
  {
    nome: "Massu Inteligência Financeira",
    descricao: "Aplicação de gestão financeira e investimentos, com autenticação de usuários, banco de dados e informações individuais.",
    link: "https://massu-inteligencia-financeira.leandromassuquetto.workers.dev/",
    repositorio: "https://github.com/Leandrodev7/-Massu-Inteligencia-Financeira"
  },
  {
    nome: "Paraná Log Express",
    descricao: "Ferramenta de apoio à gestão de entregas e transporte, com cálculo de frete, combustível, pedágios, despesas, lucro e margem.",
    link: "https://parana-log-express.leandromassuquetto.workers.dev/",
    repositorio: "https://github.com/Leandrodev7/Parana-Log-Express"
  },
  {
    nome: "Macchina Monitor",
    descricao: "Simulador interativo de painel automotivo. O conta-giros e os indicadores respondem à aceleração.",
    link: "https://macchina-monitor.leandromassuquetto.workers.dev/",
    repositorio: "https://github.com/Leandrodev7/Macchina-Monitor"
  },
  {
    nome: "ROMA Marcenaria",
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

function criarCartao(projeto) {
  const cartao = document.createElement("article");
  cartao.className = projeto.principal ? "projeto principal" : "projeto";

  const titulo = document.createElement("h3");
  titulo.textContent = projeto.nome;

  const descricao = document.createElement("p");
  descricao.textContent = projeto.descricao;
  cartao.append(titulo, descricao);

  if (projeto.status) {
    const status = document.createElement("span");
    status.className = "status";
    status.textContent = projeto.status;
    cartao.append(status);
  }

  const acoes = document.createElement("div");
  acoes.className = "acoes";
  acoes.append(criarLink("Abrir demonstração", projeto.link));
  acoes.append(criarLink("Repositório GitHub", projeto.repositorio));
  cartao.append(acoes);
  return cartao;
}

function mostrar(termo = "") {
  const pesquisa = limpar(termo.trim());
  const encontrados = projetos.filter((projeto) =>
    limpar(projeto.nome + " " + projeto.descricao).includes(pesquisa)
  );

  grade.replaceChildren(...encontrados.map(criarCartao));
  vazio.hidden = encontrados.length > 0;
  contador.textContent = encontrados.length + (encontrados.length === 1 ? " projeto" : " projetos");
}

busca.addEventListener("input", (evento) => mostrar(evento.target.value));
mostrar();
