export interface Project {
  id: string
  name: string
  description: string
  html: string
  css: string
  grapesData: any
  createdAt: Date
  updatedAt: Date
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
}

export interface AIGenerationResponse {
  grapesComponent: GrapesComponent
  html: string
  css: string
}
