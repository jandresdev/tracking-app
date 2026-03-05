import { useState } from 'react'
import { useCDAStore } from './store'
import ClientModule from './ClientModule'
import TechnicianModule from './TechnicianModule'
import TVModule from './TVModule'
import './index.css'

function App() {
  const { vehicles, addVehicle, startStage, finishWork, moveToNext, stopProcess, removeVehicle } = useCDAStore()
  const [role, setRole] = useState('CLIENT')
  const [selectedPlate, setSelectedPlate] = useState(() => vehicles[0]?.plate || '')

  const currentVehicle = vehicles.find(v => v.plate === selectedPlate)

  // Vista TV es fullscreen, sin header ni footer
  if (role === 'TV') {
    return <TVModule vehicles={vehicles} />
  }

  return (
    <div className="container">
      <header>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.6rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
          {[
            { id: 'CLIENT', label: 'CLIENTE' },
            { id: 'TECHNICIAN', label: 'TÉCNICO' },
            { id: 'TV', label: 'PANTALLA TV' },
          ].map(r => (
            <button
              key={r.id}
              onClick={() => setRole(r.id)}
              className={`badge ${role === r.id ? 'badge-active' : ''}`}
              style={{ cursor: 'pointer', border: 'none', fontSize: '0.75rem' }}
            >
              {r.label}
            </button>
          ))}
        </div>
        <h1>VUM CDA Suite</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Gestión Operativa y Tracking en Tiempo Real</p>
      </header>

      {role === 'CLIENT' ? (
        <ClientModule vehicle={currentVehicle} />
      ) : (
        <TechnicianModule
          vehicles={vehicles}
          onAdd={addVehicle}
          onStart={startStage}
          onFinish={finishWork}
          onMoveToNext={moveToNext}
          onStop={stopProcess}
          onRemove={removeVehicle}
        />
      )}

      {/* Selector de placa para vista cliente */}
      <footer style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
        <p>&copy; 2026 VUM Tech</p>
        {vehicles.length > 0 && (
          <div style={{ marginTop: '0.8rem', display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            {vehicles.map(v => (
              <span
                key={v.plate}
                onClick={() => setSelectedPlate(v.plate)}
                className="badge"
                style={{
                  cursor: 'pointer',
                  background: selectedPlate === v.plate ? 'var(--primary)' : 'var(--card-bg)',
                  color: '#fff',
                  border: selectedPlate === v.plate ? 'none' : '1px solid var(--border)'
                }}
              >
                {v.plate}
              </span>
            ))}
          </div>
        )}
      </footer>
    </div>
  )
}

export default App
