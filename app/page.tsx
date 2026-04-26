import Link from 'next/link'
import { ArrowRight, Zap, Palette, Code } from 'lucide-react'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/80 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold">GB</span>
            </div>
            <span className="font-semibold text-foreground">Grapesjs Builder</span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-sm text-muted-foreground hover:text-foreground transition"
            >
              Login
            </Link>
          <Link
            href="/templates"
            className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition"
          >
            Começar
          </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
              Crie websites incríveis com IA
            </h1>
            <p className="text-xl text-muted-foreground">
              Editor visual poderoso com inteligência artificial integrada. Transforme suas ideias em sites profissionais em minutos.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/templates"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition"
            >
              Iniciar Editor
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
              <Link
                href="#features"
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-border text-foreground font-semibold hover:bg-secondary transition"
              >
                Ver Recursos
              </Link>
            </div>
          </div>
          <div className="relative h-96 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg border border-border flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <Palette className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p>Preview do Editor</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
            Recursos Poderosos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-lg border border-border bg-background hover:border-primary transition">
              <Zap className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Editor Visual
              </h3>
              <p className="text-muted-foreground">
                Arraste e solte componentes para criar layouts complexos sem código.
              </p>
            </div>
            <div className="p-6 rounded-lg border border-border bg-background hover:border-primary transition">
              <Code className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">
                IA Integrada
              </h3>
              <p className="text-muted-foreground">
                Gere conteúdo e designs com inteligência artificial avançada.
              </p>
            </div>
            <div className="p-6 rounded-lg border border-border bg-background hover:border-primary transition">
              <Palette className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Publicação Rápida
              </h3>
              <p className="text-muted-foreground">
                Publique seu site em poucos cliques e compartilhe com o mundo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Pronto para começar?
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Acesse o editor e crie seu primeiro website agora mesmo.
          </p>
          <Link
            href="/templates"
            className="inline-flex px-8 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition"
          >
            Abrir Editor
          </Link>
        </div>
      </section>
    </main>
  )
}
