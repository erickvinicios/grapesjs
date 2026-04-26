'use client'

import { useState } from 'react'
import { ChevronDown, Plus, Trash2 } from 'lucide-react'

interface Property {
  key: string
  value: string
}

interface PropertiesPanelProps {
  selectedElement?: any
  onPropertyChange?: (key: string, value: string) => void
}

export function PropertiesPanel({
  selectedElement,
  onPropertyChange,
}: PropertiesPanelProps) {
  const [expandedSections, setExpandedSections] = useState<string[]>([
    'text',
    'layout',
  ])
  const [properties, setProperties] = useState<Property[]>([
    { key: 'padding', value: '20px' },
    { key: 'margin', value: '10px' },
    { key: 'border-radius', value: '4px' },
  ])

  const toggleSection = (section: string) => {
    setExpandedSections(prev =>
      prev.includes(section)
        ? prev.filter(s => s !== section)
        : [...prev, section]
    )
  }

  const handlePropertyChange = (index: number, field: 'key' | 'value', value: string) => {
    const updated = [...properties]
    updated[index][field] = value
    setProperties(updated)
    onPropertyChange?.(updated[index].key, updated[index].value)
  }

  return (
    <div className="w-80 border-l border-border bg-secondary flex flex-col max-h-screen">
      <div className="p-4 border-b border-border">
        <h3 className="font-semibold text-foreground text-sm">Propriedades</h3>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2 p-4">
        {/* Text Properties */}
        <div>
          <button
            onClick={() => toggleSection('text')}
            className="w-full flex items-center justify-between p-2 hover:bg-background rounded transition text-sm font-medium text-foreground"
          >
            Texto
            <ChevronDown
              className={`w-4 h-4 transition ${
                expandedSections.includes('text') ? 'rotate-180' : ''
              }`}
            />
          </button>
          {expandedSections.includes('text') && (
            <div className="pl-2 space-y-2 mt-2">
              <div>
                <label className="block text-xs text-muted-foreground mb-1">
                  Tamanho
                </label>
                <input
                  type="text"
                  placeholder="16px"
                  className="w-full px-2 py-1 text-xs rounded border border-border bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-xs text-muted-foreground mb-1">
                  Cor
                </label>
                <input
                  type="color"
                  defaultValue="#000000"
                  className="w-full px-2 py-1 text-xs rounded border border-border cursor-pointer"
                />
              </div>
            </div>
          )}
        </div>

        {/* Layout Properties */}
        <div>
          <button
            onClick={() => toggleSection('layout')}
            className="w-full flex items-center justify-between p-2 hover:bg-background rounded transition text-sm font-medium text-foreground"
          >
            Layout
            <ChevronDown
              className={`w-4 h-4 transition ${
                expandedSections.includes('layout') ? 'rotate-180' : ''
              }`}
            />
          </button>
          {expandedSections.includes('layout') && (
            <div className="pl-2 space-y-2 mt-2">
              {properties.map((prop, idx) => (
                <div key={idx} className="flex gap-2">
                  <input
                    type="text"
                    value={prop.key}
                    onChange={e =>
                      handlePropertyChange(idx, 'key', e.target.value)
                    }
                    placeholder="propriedade"
                    className="flex-1 px-2 py-1 text-xs rounded border border-border bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <input
                    type="text"
                    value={prop.value}
                    onChange={e =>
                      handlePropertyChange(idx, 'value', e.target.value)
                    }
                    placeholder="valor"
                    className="flex-1 px-2 py-1 text-xs rounded border border-border bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <button
                    onClick={() =>
                      setProperties(properties.filter((_, i) => i !== idx))
                    }
                    className="p-1 hover:bg-accent/20 rounded transition"
                  >
                    <Trash2 className="w-4 h-4 text-muted-foreground" />
                  </button>
                </div>
              ))}
              <button
                onClick={() =>
                  setProperties([...properties, { key: '', value: '' }])
                }
                className="w-full px-2 py-1 text-xs rounded border border-border text-foreground hover:bg-background transition flex items-center justify-center gap-1"
              >
                <Plus className="w-3 h-3" />
                Adicionar
              </button>
            </div>
          )}
        </div>

        {/* Advanced Properties */}
        <div>
          <button
            onClick={() => toggleSection('advanced')}
            className="w-full flex items-center justify-between p-2 hover:bg-background rounded transition text-sm font-medium text-foreground"
          >
            Avançado
            <ChevronDown
              className={`w-4 h-4 transition ${
                expandedSections.includes('advanced') ? 'rotate-180' : ''
              }`}
            />
          </button>
          {expandedSections.includes('advanced') && (
            <div className="pl-2 space-y-2 mt-2">
              <div>
                <label className="block text-xs text-muted-foreground mb-1">
                  ID
                </label>
                <input
                  type="text"
                  placeholder="elemento-id"
                  className="w-full px-2 py-1 text-xs rounded border border-border bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-xs text-muted-foreground mb-1">
                  Classes
                </label>
                <input
                  type="text"
                  placeholder="classe1 classe2"
                  className="w-full px-2 py-1 text-xs rounded border border-border bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
