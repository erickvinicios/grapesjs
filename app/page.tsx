import Link from 'next/link'
import { ArrowRight, Zap, Palette, Code2, Share2 } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border bg-secondary/30 backdrop-blur-sm sticky top-0 z-50">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">GB</span>
            </div>
            <span className="font-bold text-xl hidden sm:inline">GrapesJS Builder</span>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/docs" className="text-sm hover:text-primary transition">
              Docs
            </Link>
            <Link href="/templates" className="btn-primary px-6 py-2 text-sm">
              Começar
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border">
            <Zap className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium">Powered by IA & GrapesJS</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Construa Websites Incríveis com{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Inteligência Artificial
            </span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            O website builder mais poderoso. Crie, customize e publique seus projetos em minutos usando IA generativa integrada.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Link
              href="/templates"
              className="btn-primary inline-flex items-center justify-center gap-2 px-8 py-4"
            >
              Abrir Editor
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/docs"
              className="btn-secondary inline-flex items-center justify-center px-8 py-4"
            >
              Documentação
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container py-20 md:py-32">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Recursos Poderosos</h2>
          <p className="text-muted-foreground text-lg">Tudo que você precisa para criar websites profissionais</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: Palette,
              title: "Editor Visual",
              description: "Drag-and-drop intuitivo com preview em tempo real"
            },
            {
              icon: Code2,
              title: "Componentes",
              description: "Biblioteca completa de componentes customizáveis"
            },
            {
              icon: Zap,
              title: "IA Integrada",
              description: "Gere conteúdo e layouts com commands de IA"
            },
            {
              icon: Share2,
              title: "Publicação Fácil",
              description: "Publique e compartilhe seus websites em um clique"
            }
          ].map((feature, i) => {
            const Icon = feature.icon
            return (
              <div key={i} className="card space-y-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container py-20 md:py-32">
        <div className="rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 p-12 md:p-16 text-center">
          <h2 className="text-4xl font-bold mb-4">Pronto para começar?</h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Crie seu primeiro website em minutos. Não é necessário conhecimento de código.
          </p>
          <Link href="/templates" className="btn-primary inline-flex items-center gap-2 px-8 py-4 text-lg">
            Abrir Editor Agora
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-secondary/30 py-12 mt-20">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-semibold mb-4">Sobre</h3>
              <p className="text-sm text-muted-foreground">Website builder profissional com IA integrada</p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Links</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/docs" className="text-muted-foreground hover:text-foreground transition">Documentação</Link></li>
                <li><Link href="/templates" className="text-muted-foreground hover:text-foreground transition">Templates</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Contato</h3>
              <p className="text-sm text-muted-foreground">contato@grapesjs-builder.com</p>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 GrapesJS Builder. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
