import { Project } from '@/types'

// Simulação de armazenamento em memória
// Em produção, seria um banco de dados real
const projects = new Map<string, Project>()

export const createProject = (project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>): Project => {
  const id = Date.now().toString()
  const newProject: Project = {
    ...project,
    id,
    createdAt: new Date(),
    updatedAt: new Date(),
  }
  projects.set(id, newProject)
  return newProject
}

export const getProject = (id: string): Project | undefined => {
  return projects.get(id)
}

export const updateProject = (id: string, updates: Partial<Project>): Project | undefined => {
  const project = projects.get(id)
  if (!project) return undefined

  const updated: Project = {
    ...project,
    ...updates,
    id: project.id,
    createdAt: project.createdAt,
    updatedAt: new Date(),
  }
  projects.set(id, updated)
  return updated
}

export const deleteProject = (id: string): boolean => {
  return projects.delete(id)
}

export const listProjects = (): Project[] => {
  return Array.from(projects.values()).sort((a, b) =>
    b.updatedAt.getTime() - a.updatedAt.getTime()
  )
}

export const exportProjectHTML = (project: Project): string => {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${project.name}</title>
  <style>
    ${project.css}
  </style>
</head>
<body>
  ${project.html}
</body>
</html>`
}
