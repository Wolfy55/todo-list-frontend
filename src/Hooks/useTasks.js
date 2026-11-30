import { useCallback } from "react"; 
import { useAuth } from '../context/AuthContext';
import { taskService } from '../services/taskService'
import { useAsync } from './useAsync'

const PRIORITY_LEVEL = {urgent: 0, high: 1, medium: 2, low: 3}
function sort(tasks, sortBy){
    const copy = [...tasks]
    if(sortBy === 'term'){
        return copy.sort((a, b) => {
            if(!a.term) return 1
            if(!b.term) return -1
            return new Date(a.term) - new Date(b.term)
        })
    }
    if(sortBy === 'priority'){
        return copy.sort((a, b) => PRIORITY_LEVEL[a.priority] - PRIORITY_LEVEL[b.priority])
    }
    return copy.sort((a, b) => new Date(b.createdIn) - new Date(a.createdIn))
}

function useTasks(filters = {}){
    const { user } = useAuth()
    const { search: searchText = '', status = 'all', priority = 'all', sortBy = 'recent' } = filters
    const loadTasks = useCallback(async () => {
        const tasks = await taskService.listByUser(user.id)
        const word = searchText.trim().toLowerCase()
        const filtereds = tasks.filter((task) => {
            const crossCheckTask = word.length < 3 || task.title.toLowerCase().includes(word)
            const crossCheckStatus = status === 'all' || task.status === status
            const crossChekPriority = priority === 'all' || task.priority === priority
            return crossCheckTask && crossCheckStatus && crossChekPriority
        })

        return sort(filtereds, sortBy)
    }, [user.id, searchText, status, priority, sortBy])
    return useAsync(loadTasks)
}

export {useTasks}