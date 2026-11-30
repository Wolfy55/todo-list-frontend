import { AlertTriangle } from "lucide-react";
import { EmptyState } from "./EmptyState";
import styles from '../styles/components/PageStateBoundary.module.css'

function PageStateBoundary({
    loading,
    error,
    empty = false,
    reload,
    loadingMessage = "Carregando...",
    emptyState,
    children,
}) {
    if(loading){
        return <p className={styles.status}>{loadingMessage}</p>
    }

    if(error){
        return(
            <div className={styles.status} role='alert'>
                <EmptyState
                 icon={AlertTriangle}
                 title="Algo deu errado"
                 description="Não foi possível carregar os dados."
                 actionLabel={reload ? "Tentar novamente" : undefined}
                 onAction={reload}
                />
            </div>
        )
    }
    if(empty && emptyState){
        return(
            <div className={styles.status}>
                <EmptyState {...emptyState}/>
            </div>
        )
    }

    return children
}

export {PageStateBoundary}