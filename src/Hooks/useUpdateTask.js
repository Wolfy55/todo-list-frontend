import { useState } from "react";
import { taskService } from '../services/taskService'

function useUpdateTask(uponCompletion){
    const [sending, setSending] = useState(false)
    const [error, setError] = useState(null)
    async function update(id, partialDatas){
        setSending(true)
        setError(null)
        try{
            const updated = await taskService.update(id, partialDatas)
            uponCompletion?.(updated)
            return updated
        } catch (e) {
            setError(e)
            throw e
        } finally {
            setSending(false)
        }
    }
    return {update, sending, error}
}

export {useUpdateTask}