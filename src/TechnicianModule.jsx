import { useState, useEffect } from 'react'
import { STAGES } from './store'

// ─── Estilos reutilizables ───────────────────────────────────────────
const btnBase = {
    padding: '0.7rem 1rem',
    color: '#fff',
    border: 'none',
    borderRadius: '0.5rem',
    fontWeight: 700,
    fontSize: '0.85rem',
    cursor: 'pointer',
    transition: 'opacity 0.2s',
    letterSpacing: '0.5px',
}
const btnPrimary = { ...btnBase, background: 'var(--primary)' }
const btnSuccess = { ...btnBase, background: 'var(--success)' }
const btnError = { ...btnBase, background: 'var(--error)' }
const btnWarning = { ...btnBase, background: 'var(--warning)' }
const btnMuted = { ...btnBase, background: '#334155', fontSize: '0.75rem' }
const btnDisabled = { ...btnBase, background: 'var(--border)', cursor: 'not-allowed', opacity: 0.6 }
const btnTransfer = { ...btnBase, background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)', animation: 'pulse 2s infinite' }
const inputStyle = { padding: '0.6rem', background: 'var(--bg-dark)', color: '#fff', border: '1px solid var(--border)', borderRadius: '0.5rem', fontSize: '0.9rem' }

// ─── Helpers ─────────────────────────────────────────────────────────
function formatTime(seconds) {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${String(s).padStart(2, '0')}`
}

function nextStageName(currentStageId) {
    const idx = STAGES.findIndex(s => s.id === currentStageId)
    return idx < STAGES.length - 1 ? STAGES[idx + 1].title : 'Entrega Final'
}

// ─── Componente Principal ────────────────────────────────────────────
export default function TechnicianModule({ vehicles, onAdd, onStart, onFinish, onMoveToNext, onStop, onRemove }) {
    const [selectedIsland, setSelectedIsland] = useState('RECEPCION')
    const [now, setNow] = useState(Date.now())
    const [newReg, setNewReg] = useState({ plate: '', owner: '', type: 'Carro' })

    useEffect(() => {
        const t = setInterval(() => setNow(Date.now()), 1000)
        return () => clearInterval(t)
    }, [])

    const handleAdd = (e) => {
        e.preventDefault()
        if (!newReg.plate.trim() || !newReg.owner.trim()) return
        onAdd(newReg)
        setNewReg({ plate: '', owner: '', type: 'Carro' })
    }

    const handleMoveToNext = (plate) => {
        onMoveToNext(plate)
        const idx = STAGES.findIndex(s => s.id === selectedIsland)
        if (idx < STAGES.length - 1) setSelectedIsland(STAGES[idx + 1].id)
    }

    const handleReset = () => {
        if (confirm('¿Reiniciar todos los datos del sistema?')) {
            localStorage.removeItem('cda_vehicles')
            window.location.reload()
        }
    }

    const filtered = vehicles.filter(v => v.stage === selectedIsland)
    const stageInfo = STAGES.find(s => s.id === selectedIsland)

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

            {/* ── Recepción ──────────────────────────────────────────── */}
            <div className="card" style={{ borderTop: '3px solid var(--success)' }}>
                <h2 style={{ fontSize: '1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--success)', display: 'inline-block' }} />
                    Recepción de Vehículos
                </h2>
                <form onSubmit={handleAdd} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
                    <input placeholder="Placa (ej: ABC-123)" value={newReg.plate} onChange={e => setNewReg({ ...newReg, plate: e.target.value.toUpperCase() })} style={inputStyle} />
                    <input placeholder="Nombre del cliente" value={newReg.owner} onChange={e => setNewReg({ ...newReg, owner: e.target.value })} style={inputStyle} />
                    <select value={newReg.type} onChange={e => setNewReg({ ...newReg, type: e.target.value })} style={inputStyle}>
                        <option value="Carro">🚗 Carro</option>
                        <option value="Moto">🏍️ Moto</option>
                    </select>
                    <button type="submit" style={btnSuccess}>REGISTRAR ENTRADA</button>
                </form>
            </div>

            {/* ── Panel Operativo ────────────────────────────────────── */}
            <div className="card" style={{ borderTop: '3px solid var(--primary)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <h2 style={{ fontSize: '1rem' }}>Panel de Técnico</h2>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <button onClick={handleReset} style={btnMuted}>REINICIAR</button>
                        <select value={selectedIsland} onChange={e => setSelectedIsland(e.target.value)} style={{ ...inputStyle, padding: '0.4rem' }}>
                            {STAGES.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
                        </select>
                    </div>
                </div>

                {/* ── Lista de vehículos ── */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {filtered.length === 0 && (
                        <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem 0' }}>
                            Sin vehículos en esta estación.
                        </p>
                    )}

                    {filtered.map(v => {
                        const isRunning = v.status === 'IN_PROGRESS'
                        const isStopped = v.status === 'STOPPED'
                        const isDone = v.status === 'FINISHED_STATION'
                        const elapsed = isRunning && v.startTime ? Math.floor((now - v.startTime) / 1000) : 0
                        const minSec = stageInfo.minTime * 60
                        const canFinish = minSec === 0 || elapsed >= minSec
                        const progress = minSec > 0 ? Math.min((elapsed / minSec) * 100, 100) : 100

                        return (
                            <div key={v.plate} style={{
                                background: '#0f172a',
                                border: `1px solid ${isDone ? 'var(--success)' : isStopped ? 'var(--error)' : 'var(--border)'}`,
                                borderRadius: '0.75rem',
                                padding: '1.2rem',
                            }}>
                                {/* Encabezado del vehículo */}
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '1px' }}>{v.plate}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{v.type === 'Carro' ? '🚗' : '🏍️'} {v.type} · {v.owner}</div>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        {isRunning && (
                                            <div style={{ fontWeight: 700, fontSize: '1.3rem', fontVariantNumeric: 'tabular-nums', color: canFinish ? 'var(--success)' : 'var(--warning)' }}>
                                                {formatTime(elapsed)}
                                            </div>
                                        )}
                                        {isDone && <span style={{ ...btnBase, background: 'var(--success)', padding: '0.2rem 0.6rem', fontSize: '0.7rem', cursor: 'default' }}>TERMINADO</span>}
                                        {isStopped && <span style={{ ...btnBase, background: 'var(--error)', padding: '0.2rem 0.6rem', fontSize: '0.7rem', cursor: 'default' }}>DETENIDO</span>}
                                        {v.status === 'WAITING' && <span style={{ ...btnBase, background: 'var(--border)', padding: '0.2rem 0.6rem', fontSize: '0.7rem', cursor: 'default' }}>EN COLA</span>}
                                    </div>
                                </div>

                                {/* Barra de progreso (solo si hay minTime configurado y está corriendo) */}
                                {isRunning && minSec > 0 && (
                                    <div style={{ height: 4, background: 'var(--border)', marginTop: '0.8rem', borderRadius: 2, overflow: 'hidden' }}>
                                        <div style={{ height: '100%', width: `${progress}%`, background: canFinish ? 'var(--success)' : 'var(--warning)', transition: 'width 1s linear' }} />
                                    </div>
                                )}

                                {/* ── Acciones ── */}
                                <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>

                                    {/* Estado: EN COLA → Botón INICIAR */}
                                    {v.status === 'WAITING' && (
                                        <button onClick={() => onStart(v.plate)} style={{ ...btnPrimary, flex: 1 }}>
                                            ▶ INICIAR
                                        </button>
                                    )}

                                    {/* Estado: EN PROGRESO → Botones FINALIZAR + DETENER */}
                                    {isRunning && (
                                        <>
                                            <button
                                                onClick={() => canFinish ? onFinish(v.plate) : null}
                                                style={{ ...(canFinish ? btnSuccess : btnDisabled), flex: 2 }}
                                                disabled={!canFinish}
                                            >
                                                {canFinish ? '✓ FINALIZAR' : `⏳ MÍNIMO ${Math.ceil((minSec - elapsed) / 60)}m`}
                                            </button>
                                            <button onClick={() => onStop(v.plate)} style={{ ...btnError, flex: 1 }}>
                                                ⏸ DETENER
                                            </button>
                                        </>
                                    )}

                                    {/* Estado: TERMINADO EN ESTA ISLA → Botón PASAR A SIGUIENTE */}
                                    {isDone && (
                                        <button onClick={() => handleMoveToNext(v.plate)} style={{ ...btnTransfer, flex: 1 }}>
                                            PASAR A SIGUIENTE FASE → {nextStageName(v.stage)}
                                        </button>
                                    )}

                                    {/* Estado: DETENIDO → Botón REANUDAR */}
                                    {isStopped && (
                                        <button onClick={() => onStart(v.plate)} style={{ ...btnWarning, flex: 1 }}>
                                            ▶ REANUDAR
                                        </button>
                                    )}

                                    {/* Botón eliminar siempre visible */}
                                    <button onClick={() => onRemove(v.plate)} style={{ ...btnMuted, padding: '0.7rem' }} title="Eliminar vehículo">✕</button>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}
