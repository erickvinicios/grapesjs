'use client'

import { useState } from 'react'
import { Search, Grid, List } from 'lucide-react'

interface TemplatesGridProps {
  onSelectTemplate: (templateId: string) => void
}

const templates = [
  {
    id: 'landing-page',
    name: 'Landing Page',
    description: 'Uma página de vendas moderna',
    thumbnail: '🎯',
    category: 'sales',
  },
  {
    id: 'portfolio',
    name: 'Portfolio',
    description: 'Portfólio profissional',
    thumbnail: '🎨',
    category: 'portfolio',
  },
  {
    id: 'blog',
    name: 'Blog',
    description: 'Blog com posts e categorias',
    thumbnail: '📝',
    category: 'blog',
  },
  {
    id: 'ecommerce',
    name: 'E-commerce',
    description: 'Loja online com produtos',
    thumbnail: '🛍️',
    category: 'shop',
  },
  {
    id: 'startup',
    name: 'Startup',
    description: 'Site de startup moderna',
    thumbnail: '🚀',
    category: 'startup',
  },
  {
    id: 'agency',
    name: 'Agência',
    description: 'Site de agência criativa',
    thumbnail: '🎭',
    category: 'agency',
  },
]

export function TemplatesGrid({ onSelectTemplate }: TemplatesGridProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredTemplates = templates.filter(
    t =>
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Templates</h2>
        <p className="text-muted-foreground">
          Escolha um template para começar rapidamente
        </p>
      </div>

      {/* Controls */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Buscar templates..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg transition ${
              viewMode === 'grid'
                ? 'bg-primary text-primary-foreground'
                : 'border border-border hover:bg-secondary'
            }`}
          >
            <Grid className="w-5 h-5" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg transition ${
              viewMode === 'list'
                ? 'bg-primary text-primary-foreground'
                : 'border border-border hover:bg-secondary'
            }`}
          >
            <List className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Templates */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTemplates.map(template => (
            <button
              key={template.id}
              onClick={() => onSelectTemplate(template.id)}
              className="p-6 rounded-lg border border-border bg-background hover:border-primary hover:shadow-md transition text-left"
            >
              <div className="text-4xl mb-3">{template.thumbnail}</div>
              <h3 className="font-semibold text-foreground mb-1">
                {template.name}
              </h3>
              <p className="text-sm text-muted-foreground">
                {template.description}
              </p>
            </button>
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {filteredTemplates.map(template => (
            <button
              key={template.id}
              onClick={() => onSelectTemplate(template.id)}
              className="w-full p-4 rounded-lg border border-border bg-background hover:border-primary hover:bg-secondary transition text-left flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="text-3xl">{template.thumbnail}</div>
                <div>
                  <h3 className="font-semibold text-foreground">
                    {template.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {template.description}
                  </p>
                </div>
              </div>
              <span className="text-xs px-2 py-1 rounded bg-secondary text-foreground">
                {template.category}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
