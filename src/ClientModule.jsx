import { STAGES } from './store'

export default function ClientModule({ vehicle }) {
    if (!vehicle) return (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
            <p style={{ color: 'var(--text-muted)' }}>Selecciona una placa en la parte inferior para ver el estado.</p>
        </div>
    )

    const currentIdx = STAGES.findIndex(s => s.id === vehicle.stage)
    const isFinished = vehicle.stage === 'FINISHED'
    const isStopped = vehicle.status === 'STOPPED'
    const isDoneHere = vehicle.status === 'FINISHED_STATION'

    return (
        <>
            {/* Tarjeta de vehículo */}
            <div className="card vehicle-card" style={{ borderLeft: `5px solid ${isStopped ? 'var(--error)' : isDoneHere ? 'var(--success)' : 'var(--primary)'}` }}>
                <div>
                    <span className="badge badge-active">{vehicle.type === 'Carro' ? '🚗' : '🏍️'} {vehicle.type}</span>
                    <div className="plate">{vehicle.plate}</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>{vehicle.owner}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Estado</div>
                    <div style={{ fontWeight: 700, color: isStopped ? 'var(--error)' : isFinished ? 'var(--success)' : 'var(--primary)' }}>
                        {isFinished ? '✓ COMPLETADO' : isStopped ? 'DETENIDO' : isDoneHere ? 'FASE TERMINADA' : vehicle.status === 'IN_PROGRESS' ? 'EN REVISIÓN' : 'EN COLA'}
                    </div>
                </div>
            </div>

            {/* Progreso */}
            <div className="card">
                <h2 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Progreso de Inspección</h2>

                {isStopped && (
                    <div style={{ background: '#7f1d1d33', border: '1px solid #7f1d1d', padding: '1rem', borderRadius: '0.5rem', marginBottom: '1.2rem', color: '#fecaca', fontSize: '0.85rem' }}>
                        <strong>Atención:</strong> El proceso ha sido pausado por el técnico. Consulte en recepción.
                    </div>
                )}

                <div className="tracking-stepper">
                    {STAGES.map((step, idx) => {
                        const done = isFinished || currentIdx > idx
                        const active = !isFinished && currentIdx === idx

                        return (
                            <div key={step.id} className={`step ${done ? 'completed' : ''} ${active ? 'active' : ''}`}>
                                <div className="step-indicator" style={isStopped && active ? { background: 'var(--error)', borderColor: 'var(--error)' } : {}}>
                                    {done ? '✓' : idx + 1}
                                </div>
                                <div className="step-content">
                                    <div className="step-title">{step.title}</div>
                                    <div className="step-desc">
                                        {done ? 'Superada con éxito' : active ? (isStopped ? 'Pausada' : isDoneHere ? 'Terminada, en transferencia' : 'En proceso') : 'Pendiente'}
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* Tiempo estimado */}
            <div className="card" style={{ textAlign: 'center', background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '0.3rem' }}>TIEMPO ESTIMADO RESTANTE</div>
                <div style={{ fontSize: '2.5rem', fontWeight: 800, color: isFinished ? 'var(--success)' : isStopped ? 'var(--text-muted)' : 'var(--warning)' }}>
                    {isFinished ? '✓ LISTO' : isStopped ? '--:--' : `${(STAGES.length - currentIdx) * 10} min`}
                </div>
                {!isFinished && !isStopped && <p style={{ fontSize: '0.75rem', opacity: 0.6, marginTop: '0.3rem' }}>Sujeto a flujo operativo</p>}
            </div>
        </>
    )
}
