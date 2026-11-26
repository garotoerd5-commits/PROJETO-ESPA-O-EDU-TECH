// Selecione o contêiner, a busca e a mensagem de status.
const listaCursos = document.querySelector("#listaCursos");
const buscaCursos = document.querySelector("#buscaCursos");
const statusCursos = document.querySelector("#statusCursos");

// A lista começa vazia e será preenchida com os dados do JSON.
let cursos = [];

async function carregarCursos() {
  try {
    // 1. Peça o arquivo. O caminho começa na página cursos.html.
    const resposta = await fetch("../data/cursos.json");
    if (!resposta.ok) throw new Error("HTTP " + resposta.status);

    // 2. Leia a resposta e preencha a lista.
    cursos = await resposta.json();

    // 3. Mostre os cursos e habilite a busca.
    renderizarCursos(cursos);
    buscaCursos.disabled = false;
  } catch (erro) {
    statusCursos.textContent = "Não foi possível carregar os cursos.";
    console.error(erro);
  }
} 

function renderizarCursos(lista) {
  // Limpe os cards antigos para evitar duplicatas.
  listaCursos.innerHTML = "";
  statusCursos.textContent = lista.length ? "" : "Nenhum curso encontrado.";

  // Monte um card para cada curso da lista.
  lista.forEach((curso) => {
    const card = document.createElement("div");
    card.classList.add("card-curso");
    card.innerHTML = `
      <h3>${curso.titulo}</h3>
      <p><strong>Nível:</strong> ${curso.nivel}</p>
      <p><strong>Carga horária:</strong> ${curso.cargaHoraria}h</p>
      <p>${curso.descricao}</p>
      <button type="button" class="btn-detalhes">Ver detalhes</button>
    `;
    listaCursos.appendChild(card);

    // O botão pertence a este card e usa o título deste curso.
    const btn = card.querySelector(".btn-detalhes");
    btn.addEventListener("click", function () {
      alert("Você escolheu: " + curso.titulo);
    });
  });
}

// A cada digitação, filtre a lista original e mostre o resultado.
buscaCursos.addEventListener("input", function () {
  const texto = buscaCursos.value.trim().toLowerCase();
  const filtrados = cursos.filter((curso) =>
    curso.titulo.toLowerCase().includes(texto)
  );
  renderizarCursos(filtrados);
});

// Inicie o catálogo depois de preparar as funções e a busca.
carregarCursos(); 

// Execute os testes no Live Server. 