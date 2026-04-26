'use client'

import { useState } from 'react'
import { Zap, X } from 'lucide-react'

interface AIAssistantProps {
  onGenerate?: (prompt: string) => void
  isGenerating?: boolean
}

export function AIAssistant({ onGenerate, isGenerating }: AIAssistantProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [prompt, setPrompt] = useState('')

  const handleGenerate = () => {
    if (prompt.trim()) {
      onGenerate?.(prompt)
      setPrompt('')
    }
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-accent text-accent-foreground flex items-center justify-center hover:shadow-lg transition"
      >
        <Zap className="w-6 h-6" />
      </button>
    )
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-96 bg-background border border-border rounded-lg shadow-xl">
      <div className="p-4 border-b border-border flex items-center justify-between">
        <h3 className="font-semibold text-foreground flex items-center gap-2">
          <Zap className="w-4 h-4 text-accent" />
          Assistente IA
        </h3>
        <button
          onClick={() => setIsOpen(false)}
          className="p-1 hover:bg-secondary rounded transition"
        >
          <X className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>

      <div className="p-4 space-y-3">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            O que você quer criar?
          </label>
          <textarea
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            placeholder="Descreva seu componente, seção ou layout..."
            className="w-full p-3 rounded border border-border bg-secondary text-foreground placeholder-muted-foreground text-sm resize-none h-24 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleGenerate}
            disabled={isGenerating || !prompt.trim()}
            className="flex-1 px-4 py-2 rounded bg-accent text-accent-foreground text-sm font-medium hover:opacity-90 disabled:opacity-50 transition"
          >
            {isGenerating ? 'Gerando...' : 'Gerar'}
          </button>
          <button
            onClick={() => {
              setPrompt('')
              setIsOpen(false)
            }}
            className="flex-1 px-4 py-2 rounded border border-border text-foreground text-sm font-medium hover:bg-secondary transition"
          >
            Cancelar
          </button>
        </div>

        <div className="text-xs text-muted-foreground border-t border-border pt-3">
          <p className="font-medium mb-2">Exemplos de prompts:</p>
          <ul className="space-y-1">
            <li>• Hero section com botão de CTA</li>
            <li>• Card de produto com imagem e preço</li>
            <li>• Footer com redes sociais</li>
            <li>• Formulário de newsletter</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
