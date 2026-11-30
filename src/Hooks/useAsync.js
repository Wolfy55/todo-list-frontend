import { useCallback, useEffect, useState } from "react";

function useAsync(asynchronousFunction){
    const [datas, setDatas] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const execute = useCallback(async () => {
        setLoading(true)
        setError(null)

        try{
            const result = await asynchronousFunction()
            setDatas(result)
        }
        catch(error){
            setError(error?.message || "Ocorreu u m erro ao carregar os dados.")
        }
        finally{
            setLoading(false)
        }
    }, [asynchronousFunction])

    useEffect(() => {
        let canceled = false

        async function init(){
            setError(null)
            try{
                const result = await asynchronousFunction()
                if(!canceled){
                    setDatas(result)
                }
            }
            catch(error){
                if(!canceled){
                    setError(error?.message || "Ocorreu u m erro ao carregar os dados.")
                }
            }
            finally{
                if(!canceled){
                    setLoading(false)
                }
            }
        }

        init()
        
        return () => {
             canceled = true
        }
    }, [asynchronousFunction])

    return{
        datas,
        loading,
        error,
        reload: execute,
    }
}

export {useAsync}