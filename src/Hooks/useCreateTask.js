import { useState } from "react";
import { taskService } from "../services/taskService";

function useCreateTask(uponCompletion){
    const [sending, setSending] = useState(false)
    const [error, setError] = useState(null)

    async function create(datas){
        setSending(true)
        setError(null)
        try{
            const newest = await taskService.create(datas)
            uponCompletion?.(newest)
            return newest
        } catch (e) {
            setError(e)
            throw e
        } finally {
            setSending(false)
        }
    }

    return{create, sending, error}
}

export  {useCreateTask}