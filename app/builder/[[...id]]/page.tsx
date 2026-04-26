'use client'

import { useParams } from 'next/navigation'
import Builder from '@/components/Builder'

export default function BuilderPage() {
  const params = useParams()
  const projectId = Array.isArray(params?.id) ? params.id[0] : params?.id

  return <Builder projectId={projectId} />
}
