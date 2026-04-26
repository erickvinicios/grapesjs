'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ExternalLink, Home } from 'lucide-react'

export default function DocsPage() {
  const [activeSection, setActiveSection] = useState('getting-started')

  const sections = [
    {
      id: 'getting-started',
      title: 'Começando',
      content: (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">Começando com o Editor</h2>
          <p className="text-muted-foreground">
            O Grapesjs Builder é um website builder visual poderoso que permite criar sites profissionais sem conhecimento de código.
          </p>
          <div className="space-y-3 mt-6">
            <div>
              <h3 className="font-semibold text-foreground mb-2">1. Criar um Projeto</h3>
              <p className="text-muted-foreground text-sm">
                Vá para o Dashboard e clique em "Novo Projeto". Você pode escolher começar com um template ou criar um projeto em branco.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">2. Usar o Editor</h3>
              <p className="text-muted-foreground text-sm">
                Arraste componentes do painel esquerdo para o canvas central. Clique em qualquer elemento para editar suas propriedades no painel direito.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">3. Salvar seu Trabalho</h3>
              <p className="text-muted-foreground text-sm">
                Clique em "Salvar" para guardar suas mudanças. O projeto é salvo automaticamente a cada 5 minutos.
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'editor-basics',
      title: 'Básico do Editor',
      content: (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">Básico do Editor</h2>
          <div className="space-y-6 mt-6">
            <div>
              <h3 className="font-semibold text-foreground mb-2">Painel de Componentes</h3>
              <p className="text-muted-foreground text-sm">
                O painel esquerdo contém componentes básicos como textos, imagens, botões e containers. Arraste qualquer componente para adicioná-lo ao seu site.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Canvas Central</h3>
              <p className="text-muted-foreground text-sm">
                Esta é a área onde você constrói seu site. Clique em qualquer elemento para selecioná-lo e editar suas propriedades.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Painel de Propriedades</h3>
              <p className="text-muted-foreground text-sm">
                O painel direito mostra as propriedades do elemento selecionado. Aqui você pode alterar estilos, tamanhos, cores e muito mais.
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'ai-features',
      title: 'Recursos de IA',
      content: (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">Recursos de IA</h2>
          <p className="text-muted-foreground">
            O Grapesjs Builder utiliza inteligência artificial para ajudar você a criar melhores designs mais rapidamente.
          </p>
          <div className="space-y-3 mt-6">
            <div>
              <h3 className="font-semibold text-foreground mb-2">Gerar Componentes</h3>
              <p className="text-muted-foreground text-sm">
                Use o assistente de IA para descrever um componente que você quer criar. A IA vai gerar o HTML e CSS automaticamente.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Gerar Conteúdo</h3>
              <p className="text-muted-foreground text-sm">
                Peça à IA para criar textos, descrições e conteúdo para suas seções.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Sugestões de Design</h3>
              <p className="text-muted-foreground text-sm">
                A IA oferece sugestões de cores, layouts e designs baseado no seu site.
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'publishing',
      title: 'Publicação',
      content: (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">Publicando seu Site</h2>
          <div className="space-y-3 mt-6">
            <div>
              <h3 className="font-semibold text-foreground mb-2">Exportar HTML</h3>
              <p className="text-muted-foreground text-sm">
                Clique em "Exportar" para baixar seu site como um arquivo HTML completo que pode ser hospedado em qualquer servidor.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Preview</h3>
              <p className="text-muted-foreground text-sm">
                Use o botão "Preview" para visualizar seu site em uma nova aba antes de publicar.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Compartilhar</h3>
              <p className="text-muted-foreground text-sm">
                Copie o link do seu projeto para compartilhar com outros antes de publicar.
              </p>
            </div>
          </div>
        </div>
      ),
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2 text-primary hover:text-primary/80 transition font-medium mb-4">
            <Home className="w-4 h-4" />
            Início
          </Link>
          <h1 className="text-3xl font-bold text-foreground">Documentação</h1>
          <p className="text-muted-foreground mt-2">
            Aprenda a usar o Grapesjs Builder
          </p>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <nav className="space-y-2 sticky top-8">
              {sections.map(section => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full text-left px-4 py-2 rounded-lg font-medium transition ${
                    activeSection === section.id
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground hover:bg-secondary'
                  }`}
                >
                  {section.title}
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <div className="md:col-span-3">
            {sections.find(s => s.id === activeSection)?.content}

            {/* Footer */}
            <div className="mt-12 pt-8 border-t border-border">
              <p className="text-muted-foreground text-sm">
                Não encontrou o que estava procurando?{' '}
                <a
                  href="mailto:support@grapesjs.com"
                  className="text-primary hover:underline"
                >
                  Entre em contato com o suporte
                </a>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
