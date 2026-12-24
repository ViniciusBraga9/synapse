import { Nota, Pasta } from '../models'

// Traz o que a sidebar precisa. O texto das notas fica de fora para a lista ser leve.
export async function listarArvore() {
  const [pastas, notas] = await Promise.all([
    Pasta.findAll({ attributes: ['id', 'nome', 'cor', 'pastaPaiId'], order: ['nome'], raw: true }),
    Nota.findAll({ attributes: ['id', 'titulo', 'pastaId'], order: ['titulo'], raw: true })
  ])
  return { pastas, notas }
}
