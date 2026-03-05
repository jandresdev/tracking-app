import { useEffect, useState } from 'react'
import { STAGES } from './store'

// ─── Helpers ─────────────────────────────────────────────────────────
function formatTime(seconds) {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${String(s).padStart(2, '0')}`
}

function statusLabel(status) {
    switch (status) {
        case 'IN_PROGRESS': return { text: 'EN REVISIÓN', color: '#f59e0b' }
        case 'FINISHED_STATION': return { text: 'TERMINADO', color: '#10b981' }
        case 'STOPPED': return { text: 'DETENIDO', color: '#ef4444' }
        case 'READY': return { text: 'COMPLETADO', color: '#10b981' }
        default: return { text: 'EN COLA', color: '#94a3b8' }
    }
}

// ─── Componente TV ───────────────────────────────────────────────────
export default function TVModule({ vehicles }) {
    const [now, setNow] = useState(Date.now())

    useEffect(() => {
        const t = setInterval(() => setNow(Date.now()), 1000)
        return () => clearInterval(t)
    }, [])

    // Filtrar solo vehículos activos (no terminados completamente)
    const activeVehicles = vehicles.filter(v => v.stage !== 'FINISHED')

    // Agrupar por estación
    const grouped = STAGES.map(stage => ({
        ...stage,
        vehicles: activeVehicles.filter(v => v.stage === stage.id)
    }))

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(180deg, #020617 0%, #0f172a 100%)',
            padding: '2rem',
            fontFamily: 'var(--font-sans)',
            color: '#f8fafc',
        }}>
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <h1 style={{
                    fontSize: '2.2rem',
                    fontWeight: 800,
                    background: 'linear-gradient(to right, #60a5fa, #a78bfa)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    marginBottom: '0.3rem',
                }}>
                    VUM CDA — Estado de Inspección
                </h1>
                <p style={{ color: '#64748b', fontSize: '1rem' }}>
                    {new Date().toLocaleDateString('es-CO', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    {' · '}
                    Vehículos activos: <strong style={{ color: '#3b82f6' }}>{activeVehicles.length}</strong>
                </p>
            </div>

            {/* Grid de estaciones */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '1.5rem',
            }}>
                {grouped.map(stage => (
                    <div key={stage.id} style={{
                        background: '#1e293b',
                        border: '1px solid #334155',
                        borderRadius: '1rem',
                        overflow: 'hidden',
                    }}>
                        {/* Encabezado de estación */}
                        <div style={{
                            padding: '1rem 1.2rem',
                            background: 'linear-gradient(135deg, #1e3a5f 0%, #1e293b 100%)',
                            borderBottom: '2px solid #3b82f6',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                        }}>
                            <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{stage.title}</h2>
                            <span style={{
                                background: '#3b82f6',
                                color: '#fff',
                                padding: '0.15rem 0.6rem',
                                borderRadius: '9999px',
                                fontSize: '0.8rem',
                                fontWeight: 700,
                            }}>
                                {stage.vehicles.length}
                            </span>
                        </div>

                        {/* Lista de vehículos */}
                        <div style={{ padding: '0.8rem' }}>
                            {stage.vehicles.length === 0 && (
                                <p style={{ textAlign: 'center', color: '#475569', padding: '1.5rem 0', fontSize: '0.85rem' }}>
                                    Sin vehículos
                                </p>
                            )}

                            {stage.vehicles.map(v => {
                                const st = statusLabel(v.status)
                                const isRunning = v.status === 'IN_PROGRESS'
                                const elapsed = isRunning && v.startTime ? Math.floor((now - v.startTime) / 1000) : 0

                                return (
                                    <div key={v.plate} style={{
                                        background: '#0f172a',
                                        border: `1px solid ${st.color}30`,
                                        borderLeft: `4px solid ${st.color}`,
                                        borderRadius: '0.6rem',
                                        padding: '0.8rem 1rem',
                                        marginBottom: '0.6rem',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                    }}>
                                        <div>
                                            <div style={{ fontWeight: 800, fontSize: '1.1rem', letterSpacing: '1px', color: '#e2e8f0' }}>
                                                {v.type === 'Carro' ? '🚗' : '🏍️'} {v.plate}
                                            </div>
                                            <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{v.owner}</div>
                                        </div>

                                        <div style={{ textAlign: 'right' }}>
                                            {isRunning && (
                                                <div style={{ fontSize: '1.4rem', fontWeight: 800, fontVariantNumeric: 'tabular-nums', color: st.color }}>
                                                    {formatTime(elapsed)}
                                                </div>
                                            )}
                                            <span style={{
                                                display: 'inline-block',
                                                padding: '0.15rem 0.5rem',
                                                borderRadius: '9999px',
                                                fontSize: '0.65rem',
                                                fontWeight: 700,
                                                background: `${st.color}20`,
                                                color: st.color,
                                                textTransform: 'uppercase',
                                                letterSpacing: '0.5px',
                                            }}>
                                                {st.text}
                                            </span>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                ))}
            </div>

            {/* Footer */}
            <div style={{ textAlign: 'center', marginTop: '2rem', color: '#334155', fontSize: '0.8rem' }}>
                VUM Tech · Actualización automática cada segundo
            </div>
        </div>
    )
}
