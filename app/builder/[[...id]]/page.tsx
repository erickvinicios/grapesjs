'use client'

import { useParams } from 'next/navigation'
import Builder from '@/components/Builder'

export default function BuilderPage() {
  const params = useParams()
  const projectId = params?.id as string | undefined

  return <Builder projectId={projectId} />
}
