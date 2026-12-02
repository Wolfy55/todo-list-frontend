
import { requisicao, requisicaoPaginada } from './httpClient'

const LIMITE_MAXIMO = 200

const ORDENACAO = {
    recente: { orderBy: 'createdAt', order: 'desc' },
    prazo: { orderBy: 'deadline', order: 'asc' },
    prioridade: { orderBy: 'priority', order: 'asc' },
}

function semFiltro(valor) {
    return valor === 'all' || valor === 'todas' ? undefined : valor
}

async function listar({
    busca,
    status,
    prioridade,
    ordenarPor = 'recente',
    limite = LIMITE_MAXIMO
} = {}) {
    return requisicaoPaginada('/tasks', {
        consulta: {
            search: busca,
            status: semFiltro(status),
            priority: semFiltro(prioridade),
            ...ORDENACAO[ordenarPor],
            limit: Math.min(limite, LIMITE_MAXIMO),
        },
    })
}

async function criar({ title, priority, term }) {
    return requisicao('/tasks', {
        metodo: 'POST',
        corpo: {
            title,
            priority,
            deadline: term || null
        }
    })
}

async function atualizar(id, dadosParciais) {
    return requisicao(`/tasks/${id}`, {
        metodo: 'PATCH',
        corpo: dadosParciais
    })
}

async function remover(id) {
    await requisicao(`/tasks/${id}`, { metodo: 'DELETE' })
}

async function resumo() {
    return requisicao('/tasks/resumo')
}

async function analytics(dias = 7) {
    return requisicao('/tasks/analytics', { consulta: { dias } })
}

const taskService = {
    listar,
    criar,
    create: criar,
    atualizar,
    update: atualizar,
    remover,
    remove: remover,
    resumo,
    analytics
}

export { taskService }
