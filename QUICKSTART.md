# Guia Rápido - GrapesJS Website Builder

## 🚀 Começar em 2 Minutos

### Pré-requisitos
- Node.js >= 20
- pnpm >= 9

### Instalação e Execução

```bash
# 1. Instalar dependências
pnpm install

# 2. Iniciar servidor de desenvolvimento
pnpm run dev

# 3. Abrir no navegador
# http://localhost:3000
```

## 📖 Navegação da App

### Home Page (`/`)
- Visão geral da plataforma
- Botão "Começar" para ir aos templates
- Features e benefícios

### Templates (`/templates`)
- 6 templates profissionais
- Opção "Em Branco" para projeto novo
- Clique para criar projeto

### Editor (`/builder/[id]`)
- GrapesJS editor completo
- Componentes drag-and-drop
- Botão "Salvar" (Ctrl+S)
- Botão "Exportar" para download HTML

### Dashboard (`/dashboard`)
- Lista de todos os projetos
- Criar novo projeto
- Editar/deletar projetos
- Exportar projetos

## 🎯 Fluxo Recomendado

1. **Acesse o home**: `http://localhost:3000`
2. **Clique "Começar"** para ir aos templates
3. **Escolha um template** ou selecione "Em Branco"
4. **No editor**, arraste componentes
5. **Clique "Salvar"** para persistir
6. **Clique "Exportar"** para baixar HTML
7. **Visite /dashboard** para ver todos seus projetos

## 🔧 Comandos Disponíveis

```bash
# Desenvolvimento
pnpm run dev          # Inicia servidor local (port 3000)

# Build
pnpm run build        # Build para produção
pnpm run start:app    # Inicia servidor de produção

# Linting
pnpm run lint         # Verifica código

# Formatação
pnpm run format       # Formata código com Prettier
```

## 📱 Responsividade

A aplicação é totalmente responsiva:
- **Mobile**: 320px+
- **Tablet**: 768px+
- **Desktop**: 1024px+

Teste em diferentes tamanhos de tela!

## 💾 Dados

Todos os projetos são salvos em **localStorage** do navegador:
- Persiste entre sessões
- Fácil depuração no DevTools
- Prepare-se para migrar para DB real

Para limpar dados:
```javascript
// No console do navegador
localStorage.clear()
```

## 🎨 Personalizações Rápidas

### Mudar cor Primary
Editar `/app/globals.css`:
```css
:root {
  --primary: 217 92% 50%; /* Azul padrão */
  /* Mude os valores HSL */
}
```

### Adicionar Template
Editar `/lib/components.ts`:
```typescript
export const TEMPLATES = [
  {
    id: 'novo',
    name: 'Novo Template',
    description: 'Descrição',
    category: 'categoria',
  },
  // ...
]
```

## 🐛 Troubleshooting

### Editor não carrega
- Verificar console do navegador (F12)
- Limpar cache: `Ctrl+Shift+R`
- Verificar se GrapesJS carregou corretamente

### Projetos não salvam
- Verificar localStorage em DevTools → Application
- Verificar se há erros no console
- Limpar dados e tentar novamente

### Estilos não aparecem
- Verificar se Tailwind CSS está compilando
- Rodar `pnpm run build` para debug
- Limpar pasta `.next/`: `rm -rf .next`

## 📚 Estrutura de Pastas

```
app/              # Páginas da aplicação
components/       # Componentes React
lib/              # Utilitários e lógica
hooks/            # Custom hooks
types/            # TypeScript types
[configs]         # Configuração
```

## 🔗 Links Úteis

- [Next.js Docs](https://nextjs.org/docs)
- [GrapesJS Docs](https://grapesjs.com/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [React Docs](https://react.dev)

## 🚢 Deploy em Vercel

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel deploy
```

A aplicação fará deploy automaticamente!

## 📖 Documentação Completa

Para mais detalhes, consulte:
- `IMPLEMENTATION.md` - Implementação completa
- `README.md` - Visão geral do projeto

## ✅ Checklist de Funcionalidades

- ✅ Editor visual GrapesJS
- ✅ Salvamento de projetos
- ✅ Exportação HTML
- ✅ Dashboard
- ✅ Templates profissionais
- ✅ Design responsivo
- ✅ TypeScript tipado
- ✅ Dark mode pronto

## 🎓 Próximos Passos

1. Explorar o editor
2. Criar alguns projetos
3. Testar templates
4. Exportar e abrir HTML em navegador
5. Integrar com banco de dados real
6. Adicionar autenticação
7. Conectar com IA (Groq/OpenAI)

---

**Desenvolvido com ❤️ usando Next.js 16 + GrapesJS + TailwindCSS**

Dúvidas? Consulte a documentação integrada ou o código fonte!
