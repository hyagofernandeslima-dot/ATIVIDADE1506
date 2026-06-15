const {
    adicionarTarefa,
    concluirTarefa,
    listarTarefas
} = require('./modules/tarefas');

const {
    tarefasPorPrioridade,
    gerarIdsTarefas,
    paginar
} = require('./modules/geradores');

// 1. Populando o sistema
adicionarTarefa('Configurar banco de dados', 'alta');
adicionarTarefa('Criar rotas da API', 'alta');
adicionarTarefa('Escrever testes unitários', 'media');
adicionarTarefa('Atualizar documentação', 'baixa');
adicionarTarefa('Deploy no servidor', 'alta');
adicionarTarefa('Revisar pull requests', 'media');

// 2. Concluindo uma tarefa
concluirTarefa(1);

// 3. Listando tarefas de alta prioridade
console.log('\n=== TAREFAS DE ALTA PRIORIDADE ===');

for (const tarefa of tarefasPorPrioridade(listarTarefas(), 'alta')) {
    console.log(tarefa);
}

// 4. Paginando tarefas
console.log('\n=== PAGINAÇÃO ===');

const paginas = paginar(listarTarefas(), 3);

console.log('Página 1:');
console.log(paginas.next().value);

console.log('Página 2:');
console.log(paginas.next().value);

// 5. Gerando 5 IDs
console.log('\n=== IDs GERADOS ===');

const geradorIds = gerarIdsTarefas();

for (let i = 0; i < 5; i++) {
    console.log(geradorIds.next().value);
}