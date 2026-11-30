import { Search } from "lucide-react" 
import { Input } from "./Input" 
import { Select } from "./Select" 
import styles from '../styles/components/TaskFilters.module.css'

function TaskFilters({filters, onChangeFilters}){
    return(
        <div className={styles.wrapper}>
            <div className={styles.searchWrapper}>
                <Search className={styles.searchIcon} size={16} aria-hidden='true'/>
                <Input
                 placeholder="Pesquisar tarefas (mí­nimo 3 letras)..."
                 aria-hidden="Pesquisar tarefas"
                 value={filters.search}
                 onChange={(event) => onChangeFilters({search: event.target.value})}
                 className={styles.search}
                />
            </div>
            <div className={styles.selects}>
                <Select
                 value={filters.status}
                 onChange={(event) => onChangeFilters({status: event.target.value})}
                 aria-label="Filtrar por status"
                 >
                    <option value="all">Todas</option>
                    <option value="pending">Pendentes</option>
                    <option value="completed">Concluí­das</option>
                 </Select>
                 <Select
                  value={filters.sortBy}
                  onChange={(event) => onChangeFilters({sortBy: event.target.value})}
                  aria-label="Filtrar por prioridades"
                  >
                    <option value="recent">Mais recentes</option>
                    <option value="term">Prazo mais próximo</option>
                    <option value="priority">Prioridade</option>
                  </Select>
            </div>
        </div>
    )
}

export {TaskFilters}

