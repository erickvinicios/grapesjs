export const dynamic = 'force-dynamic'

export async function GET() {
  return Response.json(
    {
      status: 'ok',
      message: 'API do Website Builder',
      version: '1.0.0',
    },
    { status: 200 }
  )
}
