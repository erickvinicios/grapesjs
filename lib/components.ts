import { GrapesComponent } from '@/types'

export const generateSampleComponent = (type: string): GrapesComponent => {
  const components: Record<string, GrapesComponent> = {
    hero: {
      type: 'div',
      style: {
        padding: '60px 20px',
        backgroundColor: '#f8f9fa',
        textAlign: 'center',
      },
      components: [
        {
          type: 'h1',
          content: 'Bem-vindo ao seu site',
          style: {
            fontSize: '48px',
            fontWeight: '700',
            marginBottom: '20px',
          },
        },
        {
          type: 'p',
          content: 'Edite este texto e comece a criar',
          style: {
            fontSize: '18px',
            color: '#666',
            marginBottom: '30px',
          },
        },
        {
          type: 'a',
          content: 'Começar',
          attributes: {
            href: '#',
          },
          style: {
            display: 'inline-block',
            padding: '12px 30px',
            backgroundColor: '#0066ff',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '4px',
            fontWeight: '600',
          },
        },
      ],
    },
    section: {
      type: 'div',
      style: {
        padding: '40px 20px',
        borderBottom: '1px solid #eee',
      },
      components: [
        {
          type: 'h2',
          content: 'Seção com Título',
          style: {
            fontSize: '32px',
            fontWeight: '600',
            marginBottom: '20px',
          },
        },
        {
          type: 'p',
          content: 'Adicione seu conteúdo aqui',
          style: {
            fontSize: '16px',
            lineHeight: '1.6',
            color: '#666',
          },
        },
      ],
    },
    card: {
      type: 'div',
      style: {
        padding: '20px',
        backgroundColor: 'white',
        border: '1px solid #ddd',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      },
      components: [
        {
          type: 'h3',
          content: 'Título do Card',
          style: {
            fontSize: '20px',
            fontWeight: '600',
            marginBottom: '10px',
          },
        },
        {
          type: 'p',
          content: 'Descrição do card vai aqui',
          style: {
            fontSize: '14px',
            color: '#666',
          },
        },
      ],
    },
  }

  return components[type] || components.section
}

export const componentToGrapesFormat = (component: GrapesComponent): any => {
  return {
    type: component.type,
    content: component.content || undefined,
    attributes: component.attributes || {},
    style: component.style || {},
    components: (component.components || []).map(c => componentToGrapesFormat(c)),
  }
}

export const grapesFormatToComponent = (data: any): GrapesComponent => {
  return {
    type: data.type,
    content: data.content,
    attributes: data.attributes,
    style: data.style,
    components: (data.components || []).map((c: any) => grapesFormatToComponent(c)),
  }
}
