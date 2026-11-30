import {delay, generateId, readCollection, writeCollection} from './mockStorage'

const COLLECTION = 'tasks'
const tasksFixture = [
    {
        id: 'task-1',
        userId: 'user-1',
        title: "Revisar proposta do cliente",
        status: 'pending',
        priority: 'urgent',
        term: '2026-01-05',
        createdIn: '2026-01-01T10:00:00.000Z',
        updatedIn: '2026-01-01T10:00:00.000Z',
        completedIn: null,
    },
    {
        id: 'task-2',
        userId: 'user-1',
        title: "Organizar planilha de gastos",
        status: 'pending',
        priority: 'medium',
        term: '2026-01-20',
        createdIn: '2026-01-02T09:00:00.000Z',
        updatedIn: '2026-01-02T09:00:00.000Z',
        completedIn: null,
    },
]

function getAll(){
    return readCollection(COLLECTION, tasksFixture)
}

async function listByUser(userId){
    await delay(300)
    return getAll().filter((task) => task.userId === userId)
}

async function create(datas){
    await delay(400)
    const now = new Date().toISOString()
    const newTask = {
        ...datas,
        id: generateId('task'),
        status: 'pending',
        createdIn: now,
        updatedIn: now,
        completedIn: null,
    }
    writeCollection(COLLECTION, [newTask, ...getAll()])
    return newTask
}

async function update(id, partialDatas){
    await delay(300)
    const tasks = getAll()
    const index = tasks.findIndex((task) => task.id === id)
    
    if(index === -1){
        throw new Error("Tarefa nÃ£o encontrada.")
    }

    const current = tasks[index]
    const willConclude = partialDatas.status === 'completed' && current.status !== 'completed'
    const willReopen = partialDatas.status === 'pending' && current.status === 'completed'
    const updated = {
        ...current,
        ...partialDatas,
        updatedIn: new Date().toISOString(),
        completedIn: willConclude
        ? new Date().toISOString()
        : willReopen
            ? null
            : current.completedIn,
    }
    const upcomings = [...tasks]
    upcomings[index] = updated
    writeCollection(COLLECTION, upcomings)
    return updated
}

async function remove(id){
    await delay(300)
    const tasks = getAll()
    writeCollection(
        COLLECTION,
        tasks.filter((task) => task.id !== id),
    )
}

const taskService = {
    listByUser,
    create,
    update,
    remove,
}

export {taskService}
