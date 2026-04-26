'use client'

import { useState } from 'react'
import { Settings, LogOut } from 'lucide-react'
import Link from 'next/link'

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('account')

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-foreground">Configurações</h1>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="space-y-2">
              <button
                onClick={() => setActiveTab('account')}
                className={`w-full text-left px-4 py-2 rounded-lg font-medium transition ${
                  activeTab === 'account'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground hover:bg-secondary'
                }`}
              >
                Conta
              </button>
              <button
                onClick={() => setActiveTab('appearance')}
                className={`w-full text-left px-4 py-2 rounded-lg font-medium transition ${
                  activeTab === 'appearance'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground hover:bg-secondary'
                }`}
              >
                Aparência
              </button>
              <button
                onClick={() => setActiveTab('billing')}
                className={`w-full text-left px-4 py-2 rounded-lg font-medium transition ${
                  activeTab === 'billing'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground hover:bg-secondary'
                }`}
              >
                Planos
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="md:col-span-3">
            {/* Account Settings */}
            {activeTab === 'account' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-4">
                    Informações da Conta
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        value="usuario@exemplo.com"
                        readOnly
                        className="w-full px-4 py-2 rounded border border-border bg-secondary text-foreground"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1">
                        Nome Completo
                      </label>
                      <input
                        type="text"
                        placeholder="Seu nome"
                        className="w-full px-4 py-2 rounded border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t border-border pt-6">
                  <h2 className="text-2xl font-bold text-foreground mb-4">
                    Segurança
                  </h2>
                  <button className="px-4 py-2 rounded border border-border text-foreground hover:bg-secondary transition">
                    Alterar Senha
                  </button>
                </div>

                <div className="border-t border-border pt-6">
                  <button className="flex items-center gap-2 px-4 py-2 rounded bg-accent text-accent-foreground hover:opacity-90 transition font-medium">
                    <LogOut className="w-4 h-4" />
                    Sair
                  </button>
                </div>
              </div>
            )}

            {/* Appearance */}
            {activeTab === 'appearance' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-foreground">Aparência</h2>
                <div>
                  <p className="text-muted-foreground mb-4">
                    Escolha o tema de sua preferência
                  </p>
                  <div className="space-y-2">
                    <label className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="theme"
                        defaultChecked
                        className="w-4 h-4"
                      />
                      <span className="text-foreground">Automático</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="theme" className="w-4 h-4" />
                      <span className="text-foreground">Claro</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="theme" className="w-4 h-4" />
                      <span className="text-foreground">Escuro</span>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* Billing */}
            {activeTab === 'billing' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-foreground">Planos</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded border border-border">
                    <h3 className="font-semibold text-foreground mb-2">Gratuito</h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      Seu plano atual
                    </p>
                    <button disabled className="w-full px-4 py-2 rounded bg-secondary text-foreground opacity-50 cursor-not-allowed">
                      Seu Plano
                    </button>
                  </div>
                  <div className="p-4 rounded border border-border">
                    <h3 className="font-semibold text-foreground mb-2">Pro</h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      $9.99/mês
                    </p>
                    <button className="w-full px-4 py-2 rounded bg-primary text-primary-foreground hover:opacity-90 transition">
                      Fazer Upgrade
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
