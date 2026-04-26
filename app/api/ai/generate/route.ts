import { generateWithAI } from '@/lib/ai'
import { AIGenerationRequest } from '@/types'

export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  try {
    const body: AIGenerationRequest = await request.json()

    if (!body.prompt || !body.type) {
      return Response.json(
        { error: 'Prompt e tipo são obrigatórios' },
        { status: 400 }
      )
    }

    const response = await generateWithAI(body)

    return Response.json(response)
  } catch (error) {
    console.error('Erro na geração com IA:', error)
    return Response.json(
      { error: 'Erro ao gerar componente' },
      { status: 500 }
    )
  }
}
