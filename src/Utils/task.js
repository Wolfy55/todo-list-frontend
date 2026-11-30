const DATE_FORMATTER = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short'})
function formatTerm(term){
    return DATE_FORMATTER.format(new Date(`${term}T00:00:00`))
}

function isLate(task){
    if (task.status === 'completed' || !task.term) return false
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return new Date(`${task.term}T00:00:00`) < today
}

export {formatTerm, isLate}