'use client'

import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { getProject } from '@/lib/storage'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function PreviewPage() {
  const params = useParams()
  const projectId = params?.id as string
  const [html, setHtml] = useState('')
  const [css, setCss] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const project = getProject(projectId)
    if (project) {
      setHtml(project.html)
      setCss(project.css)
    }
    setLoading(false)
  }, [projectId])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-muted-foreground">Carregando preview...</p>
      </div>
    )
  }

  if (!html) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background gap-4">
        <p className="text-muted-foreground">Projeto não encontrado</p>
        <Link
          href="/dashboard"
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar ao Dashboard
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
        <div className="px-4 py-3 flex items-center justify-between">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 text-primary hover:text-primary/80 transition font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </Link>
          <span className="text-sm text-muted-foreground">Preview do Projeto</span>
          <div className="w-10" />
        </div>
      </header>

      {/* Preview */}
      <div className="relative">
        <style dangerouslySetInnerHTML={{ __html: css }} />
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </div>
  )
}
