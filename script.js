const form = document.getElementById("form-tarefa");
const input = document.getElementById("input-tarefa");
const lista = document.getElementById("lista");
const contador = document.getElementById("contador");
const botaoLimpar = document.getElementById("limpar");
const botoesFiltro = document.querySelectorAll(".filtro");

let tarefas = carregar();
let filtroAtual = "todas";

function carregar() {
  try {
    return JSON.parse(localStorage.getItem("tarefas")) || [];
  } catch {
    return [];
  }
}

function salvar() {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function tarefasFiltradas() {
  if (filtroAtual === "pendentes") return tarefas.filter(t => !t.concluida);
  if (filtroAtual === "concluidas") return tarefas.filter(t => t.concluida);
  return tarefas;
}

function renderizar() {
  lista.innerHTML = "";
  const visiveis = tarefasFiltradas();

  if (visiveis.length === 0) {
    lista.innerHTML = '<li class="vazio">Nenhuma tarefa por aqui ✨</li>';
  }

  visiveis.forEach(tarefa => {
    const li = document.createElement("li");
    li.className = "tarefa" + (tarefa.concluida ? " concluida" : "");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = tarefa.concluida;
    checkbox.addEventListener("change", () => alternar(tarefa.id));

    const texto = document.createElement("span");
    texto.textContent = tarefa.texto;

    const remover = document.createElement("button");
    remover.className = "remover";
    remover.textContent = "×";
    remover.title = "Remover";
    remover.addEventListener("click", () => removerTarefa(tarefa.id));

    li.append(checkbox, texto, remover);
    lista.appendChild(li);
  });

  const pendentes = tarefas.filter(t => !t.concluida).length;
  contador.textContent = `${pendentes} tarefa${pendentes === 1 ? "" : "s"} pendente${pendentes === 1 ? "" : "s"}`;
}

function adicionar(texto) {
  tarefas.push({ id: Date.now(), texto, concluida: false });
  salvar();
  renderizar();
}

function alternar(id) {
  tarefas = tarefas.map(t => (t.id === id ? { ...t, concluida: !t.concluida } : t));
  salvar();
  renderizar();
}

function removerTarefa(id) {
  tarefas = tarefas.filter(t => t.id !== id);
  salvar();
  renderizar();
}

form.addEventListener("submit", evento => {
  evento.preventDefault();
  const texto = input.value.trim();
  if (!texto) return;
  adicionar(texto);
  input.value = "";
  input.focus();
});

botoesFiltro.forEach(botao => {
  botao.addEventListener("click", () => {
    botoesFiltro.forEach(b => b.classList.remove("ativo"));
    botao.classList.add("ativo");
    filtroAtual = botao.dataset.filtro;
    renderizar();
  });
});

botaoLimpar.addEventListener("click", () => {
  tarefas = tarefas.filter(t => !t.concluida);
  salvar();
  renderizar();
});

renderizar();
