'use client'

import { useEffect, useState } from 'react'
import { ExternalLink, Copy, Check } from 'lucide-react'

interface PublishModalProps {
  isOpen: boolean
  onClose: () => void
  projectName: string
  projectUrl?: string
}

export function PublishModal({
  isOpen,
  onClose,
  projectName,
  projectUrl,
}: PublishModalProps) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 2000)
      return () => clearTimeout(timer)
    }
  }, [copied])

  if (!isOpen) return null

  const url = projectUrl || `https://grapesjs-builder.vercel.app/preview/${projectName}`

  const handleCopy = () => {
    navigator.clipboard.writeText(url)
    setCopied(true)
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-background rounded-lg border border-border max-w-md w-full">
        <div className="p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground">
            Projeto Publicado
          </h2>
          <p className="text-muted-foreground mt-1">
            Seu website está disponível online
          </p>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              URL do Projeto
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={url}
                readOnly
                className="flex-1 px-3 py-2 rounded border border-border bg-secondary text-foreground text-sm font-mono"
              />
              <button
                onClick={handleCopy}
                className="p-2 rounded border border-border hover:bg-secondary transition"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-600" />
                ) : (
                  <Copy className="w-4 h-4 text-muted-foreground" />
                )}
              </button>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 px-4 py-2 rounded bg-primary text-primary-foreground font-medium hover:opacity-90 transition text-center flex items-center justify-center gap-2"
            >
              Ver ao Vivo
              <ExternalLink className="w-4 h-4" />
            </a>
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 rounded border border-border text-foreground font-medium hover:bg-secondary transition"
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
