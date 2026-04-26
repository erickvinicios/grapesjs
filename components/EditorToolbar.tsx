'use client'

import { Copy, Download, Eye } from 'lucide-react'
import Link from 'next/link'

interface EditorToolbarProps {
  projectId?: string
  projectName?: string
  onSave?: () => void
  onExport?: () => void
  isSaving?: boolean
}

export function EditorToolbar({
  projectId,
  projectName,
  onSave,
  onExport,
  isSaving,
}: EditorToolbarProps) {
  return (
    <div className="h-14 border-b border-border bg-secondary flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <h1 className="font-semibold text-foreground text-sm truncate max-w-xs">
          {projectName || 'Editor'}
        </h1>
      </div>

      <div className="flex items-center gap-3">
        {projectId && (
          <>
            <Link
              href={`/preview/${projectId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded hover:bg-background transition text-muted-foreground hover:text-foreground"
              title="Preview"
            >
              <Eye className="w-5 h-5" />
            </Link>

            <button
              onClick={() => {
                const url = window.location.href
                navigator.clipboard.writeText(url)
              }}
              className="p-2 rounded hover:bg-background transition text-muted-foreground hover:text-foreground"
              title="Copiar link"
            >
              <Copy className="w-5 h-5" />
            </button>
          </>
        )}

        <button
          onClick={onExport}
          className="p-2 rounded hover:bg-background transition text-muted-foreground hover:text-foreground"
          title="Exportar"
        >
          <Download className="w-5 h-5" />
        </button>

        <button
          onClick={onSave}
          disabled={isSaving}
          className="px-3 py-1 rounded text-sm font-medium bg-primary text-primary-foreground hover:opacity-90 disabled:opacity-50 transition"
        >
          {isSaving ? 'Salvando...' : 'Salvar'}
        </button>
      </div>
    </div>
  )
}
