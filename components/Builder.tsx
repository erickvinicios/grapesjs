'use client'

import { useEffect, useRef, useState } from 'react'
import GrapesJS, { Editor } from 'grapesjs'
import grapesjsBlockBasic from 'grapesjs-blocks-basic'
import grapesjsBlockForms from 'grapesjs-plugin-forms'
import { Project } from '@/types'
import { createProject, updateProject, getProject } from '@/lib/storage'
import { Save, Download } from 'lucide-react'

interface BuilderProps {
  projectId?: string
}

export default function Builder({ projectId }: BuilderProps) {
  const editorRef = useRef<HTMLDivElement>(null)
  const [editor, setEditor] = useState<Editor | null>(null)
  const [project, setProject] = useState<Project | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (!editorRef.current) return

    const initEditor = async () => {
      let existingProject = null
      if (projectId) {
        existingProject = getProject(projectId)
      }

      const grapesEditor = GrapesJS.init({
        container: editorRef.current!,
        plugins: [grapesjsBlockBasic, grapesjsBlockForms],
        pluginsOpts: {
          [grapesjsBlockBasic.id]: {},
          [grapesjsBlockForms.id]: {},
        },
        storageManager: false,
        height: '100vh',
        showOffsets: true,
        noticeOnUnload: false,
        canvas: {
          default: {
            background: 'white',
            scrollBehavior: 'smooth',
          },
        },
      })

      if (existingProject?.grapesData && Object.keys(existingProject.grapesData).length > 0) {
        grapesEditor.setComponents(existingProject.grapesData.components || [])
        grapesEditor.setStyle(existingProject.grapesData.styles || '')
        setProject(existingProject)
      } else {
        const newProject = createProject({
          name: 'Novo Projeto',
          description: 'Meu primeiro website',
          html: '',
          css: '',
          grapesData: {},
        })
        setProject(newProject)
      }

      setEditor(grapesEditor)
    }

    initEditor()

    return () => {
      if (editor) editor.destroy()
    }
  }, [])

  const saveProject = async () => {
    if (!editor || !project) return
    setIsSaving(true)

    try {
      const html = editor.getHtml()
      const css = editor.getCss()
      const grapesData = editor.getProjectData()

      const updated = updateProject(project.id, { html, css, grapesData })
      if (updated) setProject(updated)
    } finally {
      setIsSaving(false)
    }
  }

  const exportHTML = () => {
    if (!editor || !project) return

    const html = editor.getHtml()
    const css = editor.getCss()
    const fullHTML = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${project.name}</title>
  <style>${css}</style>
</head>
<body>${html}</body>
</html>`

    const blob = new Blob([fullHTML], { type: 'text/html' })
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
    <div className="flex h-screen bg-background">
      <div className="flex-1 flex flex-col">
        <div className="h-14 border-b border-border bg-secondary flex items-center justify-between px-6">
          <h1 className="font-semibold text-foreground">{project?.name || 'Editor'}</h1>
          <div className="flex items-center gap-3">
            <button
              onClick={saveProject}
              disabled={isSaving}
              className="p-2 rounded hover:bg-background transition disabled:opacity-50"
              title="Salvar (Ctrl+S)"
            >
              <Save className="w-5 h-5" />
            </button>
            <button
              onClick={exportHTML}
              className="p-2 rounded hover:bg-background transition"
              title="Exportar HTML"
            >
              <Download className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div ref={editorRef} className="flex-1" />
      </div>
    </div>
  )
}

