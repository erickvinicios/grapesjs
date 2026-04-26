import { useEffect, useRef, useState } from 'react'
import { Editor } from 'grapesjs'

interface UseGrapesJSOptions {
  container: HTMLElement | null
  height?: string
  storageManager?: boolean
}

export const useGrapesJS = (options: UseGrapesJSOptions) => {
  const [editor, setEditor] = useState<Editor | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!options.container) return

    const initEditor = async () => {
      try {
        const GrapesJS = (await import('grapesjs')).default
        const grapesjsBlockBasic = (await import('grapesjs-blocks-basic')).default
        const grapesjsBlockForms = (await import('grapesjs-plugin-forms')).default

        const grapesEditor = GrapesJS.init({
          container: options.container,
          height: options.height || '100vh',
          storageManager: options.storageManager ?? false,
          plugins: [grapesjsBlockBasic, grapesjsBlockForms],
          pluginsOpts: {
            [grapesjsBlockBasic.id]: {},
            [grapesjsBlockForms.id]: {},
          },
          showOffsets: true,
          noticeOnUnload: true,
        })

        setEditor(grapesEditor)
        setIsLoading(false)
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Erro ao carregar GrapesJS'
        setError(message)
        setIsLoading(false)
      }
    }

    initEditor()

    return () => {
      if (editor) {
        editor.destroy()
      }
    }
  }, [options.container])

  return { editor, isLoading, error }
}
