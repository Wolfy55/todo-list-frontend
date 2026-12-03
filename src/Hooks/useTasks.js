import { useCallback } from 'react'
import { taskService } from '../services/taskService'
import { useAsync } from './useAsync'

function useTasks(filtros = {}) {
    const {
        search = '',
        status = 'all',
        priority = 'all',
        sortBy = 'recent',
        limit
    } = filtros

    const termo = search.trim()
    const buscaEfetiva = termo.length >= 3 ? termo : ''

    const ordenarPor = {
        recent: 'recente',
        term: 'prazo',
        priority: 'prioridade'
    }[sortBy] ?? 'recente'

    const buscar = useCallback(
        () => taskService.listar({
            busca: buscaEfetiva,
            status,
            prioridade: priority,
            ordenarPor,
            limite: limit
        }),
        [buscaEfetiva, status, priority, ordenarPor, limit]
    )

    const { datas, ...estado } = useAsync(buscar)

    return {
        ...estado,
        datas: datas?.itens ?? [],
        total: datas?.total ?? 0
    }
}

export { useTasks }