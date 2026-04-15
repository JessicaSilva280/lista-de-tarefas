const campoTarefas = document.querySelector(".tarefa");
const addBotao = document.querySelector(".add-btn");
const listaTarefas = document.querySelector(".lista");
const rmvBotao = document.querySelector(".rmv-btn");

addBotao.addEventListener("click", adicionarTarefa);
rmvBotao.addEventListener("click", limparTudo);

let tarefas = [];

function mostrarTarefas() {
  let html = "";

  for (let i = 0; i < tarefas.length; i++) {
    html +=
      "<li>" +
      tarefas[i] +
      " <button onclick='removerTarefa(" +
      i +
      ")';>Remover</button></li>";
  }

  listaTarefas.innerHTML = html;
}

function adicionarTarefa() {
  let texto = campoTarefas.value;

  if (texto === "") {
    return;
  }

  tarefas.push(texto);

  campoTarefas.value = "";
  salvarTarefas();
  mostrarTarefas();
}

function removerTarefa(i) {
  tarefas.splice(i, 1);
  salvarTarefas();
  mostrarTarefas();
}

function limparTudo() {
  tarefas = [];
  salvarTarefas();
  mostrarTarefas();
}

function salvarTarefas() {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function carregarTarefas() {
  let salvo = localStorage.getItem("tarefas");

  if (salvo !== null) {
    tarefas = JSON.parse(salvo);
  }
}

carregarTarefas();
mostrarTarefas();
