import { useState, useEffect } from 'react'

// ─── Definición de estaciones de inspección ──────────────────────────
export const STAGES = [
    { id: 'RECEPCION', title: 'Recepción', minTime: 0 },
    { id: 'SENSORIAL', title: 'Sensorial', minTime: 15 },
    { id: 'MECANIZADA', title: 'Mecanizada', minTime: 20 },
    { id: 'RESULTADOS', title: 'Resultados', minTime: 10 }
]

// ─── Versión del esquema de datos ────────────────────────────────────
// Incrementar este valor fuerza un reset del localStorage cuando
// se cambia la estructura de datos (evita bugs por datos obsoletos).
const SCHEMA_VERSION = 3

const DEFAULT_VEHICLES = [
    // Recepción
    { plate: 'VUM-2026', type: 'Carro', owner: 'Andrés López', stage: 'RECEPCION', status: 'IN_PROGRESS', startTime: Date.now() - 120000, logs: [] },
    { plate: 'BGA-451', type: 'Carro', owner: 'Transportes VUM', stage: 'RECEPCION', status: 'WAITING', startTime: null, logs: [] },
    // Sensorial
    { plate: 'MOTO-789', type: 'Moto', owner: 'María García', stage: 'SENSORIAL', status: 'IN_PROGRESS', startTime: Date.now() - 540000, logs: [] },
    { plate: 'KJH-320', type: 'Carro', owner: 'Carlos Ruiz', stage: 'SENSORIAL', status: 'WAITING', startTime: null, logs: [] },
    { plate: 'ZXC-112', type: 'Moto', owner: 'Laura Méndez', stage: 'SENSORIAL', status: 'FINISHED_STATION', startTime: null, logs: [{ stage: 'RECEPCION', duration: 180 }] },
    // Mecanizada
    { plate: 'PLM-987', type: 'Carro', owner: 'Logística Norte', stage: 'MECANIZADA', status: 'IN_PROGRESS', startTime: Date.now() - 900000, logs: [{ stage: 'RECEPCION', duration: 120 }, { stage: 'SENSORIAL', duration: 960 }] },
    { plate: 'QWE-555', type: 'Carro', owner: 'Juan Camilo Peña', stage: 'MECANIZADA', status: 'WAITING', startTime: null, logs: [] },
    // Resultados
    { plate: 'ASD-200', type: 'Moto', owner: 'Sandra Villamizar', stage: 'RESULTADOS', status: 'IN_PROGRESS', startTime: Date.now() - 300000, logs: [{ stage: 'RECEPCION', duration: 60 }, { stage: 'SENSORIAL', duration: 900 }, { stage: 'MECANIZADA', duration: 1200 }] },
    { plate: 'FGH-331', type: 'Carro', owner: 'Pedro Castillo', stage: 'RESULTADOS', status: 'WAITING', startTime: null, logs: [] },
    { plate: 'TYU-777', type: 'Carro', owner: 'Diana Rincón', stage: 'RESULTADOS', status: 'FINISHED_STATION', startTime: null, logs: [{ stage: 'RECEPCION', duration: 90 }, { stage: 'SENSORIAL', duration: 950 }, { stage: 'MECANIZADA', duration: 1300 }] },
]

export function useCDAStore() {
    const [vehicles, setVehicles] = useState(() => {
        const savedVersion = localStorage.getItem('cda_schema_version')
        // Si la versión no coincide, limpiar datos antiguos
        if (savedVersion !== String(SCHEMA_VERSION)) {
            localStorage.removeItem('cda_vehicles')
            localStorage.setItem('cda_schema_version', String(SCHEMA_VERSION))
            return DEFAULT_VEHICLES
        }
        const saved = localStorage.getItem('cda_vehicles')
        return saved ? JSON.parse(saved) : DEFAULT_VEHICLES
    })

    useEffect(() => {
        localStorage.setItem('cda_vehicles', JSON.stringify(vehicles))
    }, [vehicles])

    // Registrar un vehículo nuevo en Recepción
    const addVehicle = (data) => {
        setVehicles(prev => [...prev, {
            plate: data.plate,
            type: data.type,
            owner: data.owner,
            stage: 'RECEPCION',
            status: 'WAITING',
            startTime: null,
            logs: []
        }])
    }

    // Técnico presiona INICIAR → arranca el cronómetro
    const startStage = (plate) => {
        setVehicles(prev => prev.map(v =>
            v.plate === plate
                ? { ...v, status: 'IN_PROGRESS', startTime: Date.now() }
                : v
        ))
    }

    // Técnico presiona FINALIZAR → detiene cronómetro, queda en estado intermedio
    const finishWork = (plate) => {
        setVehicles(prev => prev.map(v => {
            if (v.plate !== plate) return v
            const elapsed = v.startTime ? Math.floor((Date.now() - v.startTime) / 1000) : 0
            return {
                ...v,
                status: 'FINISHED_STATION',
                startTime: null,
                logs: [...v.logs, { stage: v.stage, duration: elapsed }]
            }
        }))
    }

    // Técnico presiona PASAR A SIGUIENTE FASE → mueve el vehículo
    const moveToNext = (plate) => {
        setVehicles(prev => prev.map(v => {
            if (v.plate !== plate) return v
            const idx = STAGES.findIndex(s => s.id === v.stage)
            const next = STAGES[idx + 1]
            return {
                ...v,
                stage: next ? next.id : 'FINISHED',
                status: next ? 'WAITING' : 'READY',
            }
        }))
    }

    // Técnico presiona DETENER → interrumpe sin completar
    const stopProcess = (plate) => {
        setVehicles(prev => prev.map(v =>
            v.plate === plate
                ? { ...v, status: 'STOPPED', startTime: null }
                : v
        ))
    }

    // Eliminar vehículo de la lista
    const removeVehicle = (plate) => {
        setVehicles(prev => prev.filter(v => v.plate !== plate))
    }

    return { vehicles, addVehicle, startStage, finishWork, moveToNext, stopProcess, removeVehicle }
}
