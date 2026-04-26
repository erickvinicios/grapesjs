'use client'

export function BlocksPanel() {
  const blocks = [
    { id: 'text', name: 'Texto', category: 'básico' },
    { id: 'image', name: 'Imagem', category: 'básico' },
    { id: 'button', name: 'Botão', category: 'básico' },
    { id: 'link', name: 'Link', category: 'básico' },
    { id: 'div', name: 'Container', category: 'layout' },
    { id: 'section', name: 'Seção', category: 'layout' },
    { id: 'row', name: 'Linha', category: 'layout' },
    { id: 'column', name: 'Coluna', category: 'layout' },
    { id: 'form', name: 'Formulário', category: 'forms' },
    { id: 'input', name: 'Input', category: 'forms' },
    { id: 'textarea', name: 'Textarea', category: 'forms' },
    { id: 'select', name: 'Select', category: 'forms' },
  ]

  const categories = ['básico', 'layout', 'forms']

  return (
    <div className="space-y-4">
      {categories.map(category => (
        <div key={category}>
          <h3 className="text-xs font-semibold text-muted-foreground uppercase mb-2 px-2">
            {category}
          </h3>
          <div className="space-y-1">
            {blocks
              .filter(b => b.category === category)
              .map(block => (
                <button
                  key={block.id}
                  draggable
                  onDragStart={e => {
                    e.dataTransfer?.setData('block-id', block.id)
                  }}
                  className="w-full px-3 py-2 text-sm text-left rounded bg-background hover:bg-border transition text-foreground cursor-move"
                >
                  {block.name}
                </button>
              ))}
          </div>
        </div>
      ))}
    </div>
  )
}
