import { useCallback, useState } from 'react'
import { Project } from '@/types'
import { createProject, updateProject, getProject, deleteProject } from '@/lib/storage'

export const useProjects = () => {
  const [projects, setProjects] = useState<Project[]>([])

  const create = useCallback((data: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>) => {
    const project = createProject(data)
    setProjects(prev => [project, ...prev])
    return project
  }, [])

  const update = useCallback((id: string, updates: Partial<Project>) => {
    const project = updateProject(id, updates)
    if (project) {
      setProjects(prev =>
        prev.map(p => (p.id === id ? project : p)).sort((a, b) =>
          b.updatedAt.getTime() - a.updatedAt.getTime()
        )
      )
    }
    return project
  }, [])

  const remove = useCallback((id: string) => {
    deleteProject(id)
    setProjects(prev => prev.filter(p => p.id !== id))
  }, [])

  const get = useCallback((id: string) => getProject(id), [])

  return { create, update, remove, get }
}
