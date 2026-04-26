export interface Project {
  id: string
  name: string
  description: string
  html: string
  css: string
  grapesData: Record<string, any>
  createdAt: string
  updatedAt: string
  published?: boolean
  publishedUrl?: string
}

export interface GrapesComponent {
  type: string
  content?: string
  attributes?: Record<string, any>
  style?: Record<string, string>
  components?: GrapesComponent[]
}

export interface AIGenerationRequest {
  prompt: string
  type: 'component' | 'content' | 'layout'
  context?: string
}

export interface AIGenerationResponse {
  grapesComponent: GrapesComponent
  html: string
  css: string
}

export interface Template {
  id: string
  name: string
  description: string
  category: string
  image?: string
}

export interface Component {
  id: string
  label: string
  content: string
  category: string
}
