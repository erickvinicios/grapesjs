'use client'

import { useEffect, useRef, useState } from 'react'
import GrapesJS, { Editor } from 'grapesjs'
import grapesjsBlockBasic from 'grapesjs-blocks-basic'
import grapesjsBlockForms from 'grapesjs-plugin-forms'
import { Project } from '@/types'
import { createProject, updateProject, getProject } from '@/lib/storage'
import { generateWithAI } from '@/lib/ai'
import { generateSampleComponent } from '@/lib/components'
import { EditorToolbar } from '@/components/EditorToolbar'
import { BlocksPanel } from '@/components/BlocksPanel'
import { PropertiesPanel } from '@/components/PropertiesPanel'
import { AIAssistant } from '@/components/AIAssistant'
import { PublishModal } from '@/components/PublishModal'

interface BuilderProps {
  projectId?: string
}

export default function Builder({ projectId }: BuilderProps) {
  const editorRef = useRef<HTMLDivElement>(null)
  const [editor, setEditor] = useState<Editor | null>(null)
  const [project, setProject] = useState<Project | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [showPublishModal, setShowPublishModal] = useState(false)

  // Inicializar editor
  useEffect(() => {
    if (!editorRef.current) return

    const initEditor = async () => {
      // Se tem projectId, carregar projeto existente
      let existingProject: Project | null = null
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
        noticeOnUnload: true,
        canvas: {
          default: {
            background: 'white',
            scrollBehavior: 'smooth',
          },
        },
        panels: {
          defaults: [
            {
              id: 'options',
              active: true,
              visible: true,
            },
            {
              id: 'tm',
              active: true,
              visible: true,
            },
          ],
        },
      })

      // Carregar projeto se existir
      if (existingProject?.grapesData) {
        grapesEditor.setComponents(existingProject.grapesData.components || [])
        grapesEditor.setStyle(existingProject.grapesData.styles || '')
        setProject(existingProject)
      } else {
        // Novo projeto
        const newProject = createProject({
          name: 'Novo Projeto',
          description: 'Meu primeiro website com IA',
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
      if (editor) {
        editor.destroy()
      }
    }
  }, [])

  const saveProject = async () => {
    if (!editor || !project) return

    setIsSaving(true)
    try {
      const html = editor.getHtml()
      const css = editor.getCss()
      const grapesData = editor.getProjectData()

      const updated = updateProject(project.id, {
        html,
        css,
        grapesData,
      })

      if (updated) {
        setProject(updated)
      }
    } finally {
      setIsSaving(false)
    }
  }

  const exportProject = () => {
    if (!editor || !project) return

    const html = editor.getHtml()
    const css = editor.getCss()

    const fullHTML = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${project.name}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
    ${css}
  </style>
</head>
<body>
  ${html}
</body>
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

  const generateWithAIPrompt = async (prompt: string) => {
    if (!prompt.trim() || !editor || isGenerating) return

    setIsGenerating(true)
    try {
      const response = await generateWithAI({
        prompt,
        type: 'component',
      })

      editor.addComponents([response.grapesComponent])
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div className="w-64 border-r border-border bg-secondary flex flex-col overflow-hidden">
        <div className="p-4 border-b border-border">
          <h2 className="font-semibold text-foreground text-sm">Componentes</h2>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <BlocksPanel />
        </div>
      </div>

      {/* Editor Container */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <EditorToolbar
          projectId={project?.id}
          projectName={project?.name}
          onSave={saveProject}
          onExport={exportProject}
          isSaving={isSaving}
        />

        {/* Canvas */}
        <div ref={editorRef} className="flex-1" />
      </div>

      {/* Properties Panel */}
      <PropertiesPanel />

      {/* AI Assistant */}
      <AIAssistant onGenerate={generateWithAIPrompt} isGenerating={isGenerating} />

      {/* Publish Modal */}
      <PublishModal
        isOpen={showPublishModal}
        onClose={() => setShowPublishModal(false)}
        projectName={project?.name || 'projeto'}
        projectUrl={`https://grapesjs-builder.vercel.app/preview/${project?.id}`}
      />
    </div>
  )
}
