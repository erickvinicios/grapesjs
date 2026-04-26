'use client'

import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Plus, ArrowLeft } from 'lucide-react'
import { TEMPLATES } from '@/lib/components'
import { createProject } from '@/lib/storage'
import { useState } from 'react'

export default function TemplatesPage() {
  const router = useRouter()
  const [isCreating, setIsCreating] = useState(false)

  const handleSelectTemplate = async (templateId: string) => {
    setIsCreating(true)
    try {
      const project = createProject({
        name: `Projeto - ${templateId}`,
        description: `Criado a partir do template ${templateId}`,
        html: '',
        css: '',
        grapesData: { template: templateId },
      })
      router.push(`/builder/${project.id}`)
    } finally {
      setIsCreating(false)
    }
  }

  const handleBlankProject = async () => {
    setIsCreating(true)
    try {
      const project = createProject({
        name: 'Novo Projeto',
        description: 'Projeto em branco',
        html: '',
        css: '',
        grapesData: {},
      })
      router.push(`/builder/${project.id}`)
    } finally {
      setIsCreating(false)
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <nav className="border-b border-border bg-secondary/30 backdrop-blur-sm sticky top-0 z-50">
        <div className="container flex items-center justify-between py-4">
          <Link href="/" className="flex items-center gap-2 hover:text-primary transition">
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </Link>
          <h1 className="font-bold text-xl">Escolha um Template</h1>
          <button
            onClick={handleBlankProject}
            disabled={isCreating}
            className="btn-primary px-4 py-2 text-sm inline-flex items-center gap-2 disabled:opacity-50"
          >
            <Plus className="w-4 h-4" />
            Em Branco
          </button>
        </div>
      </nav>

      <div className="container py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEMPLATES.map(template => (
            <button
              key={template.id}
              onClick={() => handleSelectTemplate(template.id)}
              disabled={isCreating}
              className="card group hover:border-primary transition text-left disabled:opacity-50"
            >
              <div className="h-40 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg mb-4 flex items-center justify-center group-hover:from-primary/30 group-hover:to-accent/30 transition">
                <span className="text-muted-foreground text-sm">{template.name}</span>
              </div>
              <h3 className="font-semibold mb-2">{template.name}</h3>
              <p className="text-sm text-muted-foreground">{template.description}</p>
              <div className="mt-4 inline-flex items-center gap-2 text-sm text-primary font-medium">
                <Plus className="w-4 h-4" />
                Usar Template
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
