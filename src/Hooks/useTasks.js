
import { useCallback } from 'react'
import { taskService } from '../services/taskService'
import { useAsync } from './useAsync'

function useTasks(filtros = {}) {
    const {
        busca = '',
        status = 'todas',
        prioridade = 'todas',
        ordenarPor = 'recente',
        limite
    } = filtros

    const termo = busca.trim()
    const buscaEfetiva = termo.length >= 3 ? termo : ''

    const buscar = useCallback(
        () => taskService.listar({
            busca: buscaEfetiva,
            status,
            prioridade,
            ordenarPor,
            limite
        }),
        [buscaEfetiva, status, prioridade, ordenarPor, limite]
    )

    const { datas, ...estado } = useAsync(buscar)

    return {
        ...estado,
        datas: datas?.itens ?? [],
        total: datas?.total ?? 0
    }
}

export { useTasks }
