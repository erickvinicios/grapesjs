import { Project } from '@/types'
import { getProject, updateProject } from '@/lib/storage'

export const dynamic = 'force-dynamic'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const project = getProject(id)

  if (!project) {
    return Response.json(
      { error: 'Projeto não encontrado' },
      { status: 404 }
    )
  }

  return Response.json(project)
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const body = await request.json()

  const updated = updateProject(id, body)

  if (!updated) {
    return Response.json(
      { error: 'Projeto não encontrado' },
      { status: 404 }
    )
  }

  return Response.json(updated)
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const body = await request.json()

  const updated = updateProject(id, body)

  if (!updated) {
    return Response.json(
      { error: 'Projeto não encontrado' },
      { status: 404 }
    )
  }

  return Response.json(updated)
}
