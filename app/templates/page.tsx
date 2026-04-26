'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowRight, Plus } from 'lucide-react'
import { TemplatesGrid } from '@/components/TemplatesGrid'
import { createProject } from '@/lib/storage'

export default function TemplatesPage() {
  const router = useRouter()
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null)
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
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <Link href="/" className="text-muted-foreground hover:text-foreground transition">
                ← Voltar
              </Link>
              <h1 className="text-3xl font-bold text-foreground mt-2">Novo Projeto</h1>
            </div>
            <button
              onClick={handleBlankProject}
              disabled={isCreating}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 disabled:opacity-50 transition"
            >
              <Plus className="w-5 h-5" />
              Em Branco
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <TemplatesGrid onSelectTemplate={handleSelectTemplate} />
      </main>
    </div>
  )
}
