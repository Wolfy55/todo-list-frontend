import { Badge } from './Badge';

const PRIORITYS = {
    low: { label: "Baixa", tone: 'neutral' },
    medium: { label: "Média", tone: 'secondary' },
    high: { label: "Alta", tone: 'primary' },
    urgent: { label: "Urgente", tone: 'danger' },
}

function PriorityBadge({ priority }){
    const { label, tone } = PRIORITYS[priority] ?? PRIORITYS.medium
    return <Badge tone={tone}>{label}</Badge>
}

export {PriorityBadge}