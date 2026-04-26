import { AIGenerationRequest, AIGenerationResponse, GrapesComponent } from '@/types'

const templates: Record<string, string> = {
  'landing-page': `
    Crie uma landing page moderna com:
    - Hero section com título e CTA
    - Seção de features com 3 cards
    - Testimonial section
    - Footer com links
  `,
  'portfolio': `
    Crie um portfolio profissional com:
    - Header com navegação
    - Hero section com foto
    - Seção de projetos em grid
    - Seção de habilidades
    - Footer de contato
  `,
  'blog': `
    Crie um blog com:
    - Header com logo
    - Seção de artigos recentes
    - Sidebar com categorias
    - Newsletter signup
    - Footer
  `,
  'ecommerce': `
    Crie uma loja online com:
    - Header com search e cart
    - Banner promocional
    - Grid de produtos
    - Filtros laterais
    - Footer
  `,
}

export const generateWithAI = async (
  request: AIGenerationRequest
): Promise<AIGenerationResponse> => {
  // Simulação de geração com IA
  // Em produção, isso seria chamada a uma API real (Groq, OpenAI, etc)

  const mockResponses: Record<string, AIGenerationResponse> = {
    'component_hero': {
      grapesComponent: {
        type: 'div',
        style: {
          padding: '80px 40px',
          textAlign: 'center',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
        },
        components: [
          {
            type: 'h1',
            content: 'Seu Título Gerado por IA',
            style: {
              fontSize: '56px',
              fontWeight: '700',
              marginBottom: '20px',
            },
          },
          {
            type: 'p',
            content: 'Descrição gerada inteligentemente para sua página',
            style: {
              fontSize: '20px',
              marginBottom: '30px',
              opacity: '0.9',
            },
          },
        ],
      },
      html: '<div style="padding: 80px 40px;"><h1>Seu Título</h1><p>Descrição</p></div>',
      css: 'div { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }',
    },
  }

  // Retorna uma resposta mockada baseada no tipo
  if (request.type === 'component') {
    return mockResponses['component_hero']
  }

  // Fallback para geração genérica
  return {
    grapesComponent: {
      type: 'div',
      style: { padding: '20px' },
      components: [
        {
          type: 'p',
          content: `Componente gerado para: ${request.prompt}`,
        },
      ],
    },
    html: '<div><p>Conteúdo gerado</p></div>',
    css: '',
  }
}

export const getTemplate = (templateName: string): string => {
  return templates[templateName] || templates['landing-page']
}

export const parseAIResponse = (
  response: string
): GrapesComponent => {
  // Parser simples - em produção seria mais robusto
  return {
    type: 'div',
    content: response,
    style: { padding: '20px' },
  }
}
