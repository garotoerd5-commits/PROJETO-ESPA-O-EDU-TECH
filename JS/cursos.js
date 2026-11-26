/*===================================================================================================================
1) PEGAR OS ELEMENTOS DO HTML
=====================================================================================================================*/

// Onde os cards vão aparecer 
const listaCursos = document.querySelector("#ListaCursos");

// Campo de Busca 
const buscaCursos = document.querySelector("#buscaCursos");

/*===================================================================================================================
2) CRIAR UMA VARIAVEL PARA GUARDAR OS CURSOS
=====================================================================================================================*/
let cursos = []; //aqui vai ficar a lista carregada do JSON
async function carregarCursos() {
    // busca o arquivo cursos.json (como se fosse uma mini API)
    const resposta = await fetch("../DATA/cursos.json");
    
/*===================================================================================================================
3) CRIAR UMA VARIAVEL PARA GUARDAR OS CURSOS
=====================================================================================================================*/

    // transforma o JSON em dados que o JS entende 
    cursos = await resposta.json();

    //depois de carregar, ja renderiza na tela
    renderizarCursos(cursos);
/*===================================================================================================================
4) CRIAR UMA VARIAVEL PARA GUARDAR OS CURSOS
=====================================================================================================================*/

function renderizarCursos(cursos) {
    //limpa o conteudo antes de desenhar de novo
    listaCursos.innerHTML = "";

    //para cada curso da lsita, cria um card
    cursos.forEach((curso) => {
        //cria um elemento HTML <div>
        const card = document.createElement("div");

        //coloca uma classe (para o CSS estilizar)
        card.classList.add("card-curso");

        //coloca o conteudo do card de curso
        card.innerHTML = `
         <a class = "curso" href="../PAGES/detalhes-curso.html">
         <h3>${curso.titulo}</h3>
         <img src="${curso.imagem}" alt="${curso.titulo}">
         <p>${curso.descricao}</p>
         <p><strong>CH${curso.cargaHoraria}h</strong></p>
        </a>
        `

        // coloca o card da Lista de cursos
        listaCursos.appendChild(card);


        })
    }
}

/*===================================================================================================================
5) BUSCA: FILTRAR A LISTA QUANDO DIGITAR
=====================================================================================================================*/

buscaCursos.addEventListener("input", function (){
    //pega o que foi digitado e transforma em minusculo
    const texto= buscaCursos.value.toLowerCase();  
    
    const filtrados = cursos.filter ((curso)=> 
        curso.titulo.toLowerCase().includes(texto)
);

renderizarCursos(filtrados);

})

/*===================================================================================================================
6) CHAMA A FUNÇÃO PARA INICIAR TUDO
=====================================================================================================================*/
carregarCursos();