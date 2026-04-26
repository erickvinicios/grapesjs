'use client'

import { useState, useEffect } from 'react'
import { Plus, Trash2, Download, Eye } from 'lucide-react'
import Link from 'next/link'
import { Project } from '@/types'
import { listProjects, deleteProject, exportProjectHTML } from '@/lib/storage'

export default function Dashboard() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const allProjects = listProjects()
    setProjects(allProjects)
    setLoading(false)
  }, [])

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja deletar este projeto?')) {
      deleteProject(id)
      setProjects(projects.filter(p => p.id !== id))
    }
  }

  const handleExport = (project: Project) => {
    const html = exportProjectHTML(project)
    const blob = new Blob([html], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${project.name}.html`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Meus Projetos</h1>
              <p className="text-muted-foreground mt-1">
                {projects.length} projeto{projects.length !== 1 ? 's' : ''}
              </p>
            </div>
            <Link
              href="/builder"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition"
            >
              <Plus className="w-5 h-5" />
              Novo Projeto
            </Link>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {loading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Carregando projetos...</p>
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-24">
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Nenhum projeto ainda
            </h3>
            <p className="text-muted-foreground mb-6">
              Crie seu primeiro website para começar
            </p>
            <Link
              href="/builder"
              className="inline-block px-6 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition"
            >
              Criar Projeto
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map(project => (
              <div
                key={project.id}
                className="rounded-lg border border-border bg-background overflow-hidden hover:border-primary transition"
              >
                <div className="h-40 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <Eye className="w-8 h-8 text-muted-foreground" />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-foreground truncate">
                    {project.name}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mt-2">
                    {project.description || 'Sem descrição'}
                  </p>
                  <p className="text-xs text-muted-foreground mt-3">
                    Atualizado {new Date(project.updatedAt).toLocaleDateString('pt-BR')}
                  </p>
                  <div className="flex gap-2 mt-4">
                    <Link
                      href={`/builder/${project.id}`}
                      className="flex-1 px-3 py-2 rounded text-sm font-medium bg-secondary text-foreground hover:bg-secondary/80 transition text-center"
                    >
                      Editar
                    </Link>
                    <button
                      onClick={() => handleExport(project)}
                      className="px-3 py-2 rounded text-sm font-medium bg-secondary text-foreground hover:bg-secondary/80 transition"
                      title="Exportar"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(project.id)}
                      className="px-3 py-2 rounded text-sm font-medium bg-secondary text-foreground hover:bg-accent/20 hover:text-accent transition"
                      title="Deletar"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
