
async function reuisicao (caminho, opcoes = {}) {
    const headers = opcoes.body ? {'Content-Type': 'application/json'}: {}; 

    let resposta;
    try {
        reposta = await fetch (`${API_URL}${caminho}`, {...opcoes, headers});
    } catch {
        throw new Error('Não foi possível falar com o JSON Server. O npm start está rodando?');
    }

    if (!resposta.ok){
        throw new Error (`O JSON Server respondeu com erro ${resposta.status}`);
    }

    return resposta.json(); 
}

async function listarParticipantes() {
    
}

async function adicionarParticipante(dados) {
    const participantes = await listarParticipantes();
    const novo = validarParticipante(dados, participantes);
    
    const criado = await requisicao('/participantes', {
        method: 'POST',
        body: JSON.stringify(novo),
    });

    await desfazerSorteio();
    return criado;
}

async function removerParticipante(id) {
    
}
async function obterStatusSorteio() {
    
}

async function realizarSorteio() {
    sortear(participantes) 
     if (participantes.lenght != 3){
        throw new Error ('Quantidade inv´lia de participantes');
    }
}

async function revelarAmigo(id) {
    const pares = await requisicao (`/sorteio?participanteId=${id}`);
    if (pares.lenght === 0) {
        throw new Error ('O sorteio ainda não foi realiado.');
    }

    const [participante, amigo] = await Promise.all ( [
        requisicao(`/participantes/${id}`),
        requisicao(`/participantes/${pares[0].amigoId}`),
    ]);
    return {participante, amigo };
}

async function desfazerSorteio() {
    const pares = await requisicao ('/sorteio');
    for (const par of pares){
        delete object(`/participantes/${id}`);
    }
}
async function validarParticipante(dados, participantes) {
    if (dados == false || participante == false){
        throw new Error ('Participante inválido');
    }
}


