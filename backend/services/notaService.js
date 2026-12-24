import { Nota, Pasta } from '../models'
import { buscarPasta } from './pastaService'
import { validarTexto } from './validarTexto'

export async function buscarNota(id) {
  const nota = await Nota.findByPk(id)
  if (!nota) throw new Error('Nota não encontrada.')
  return nota
}

export async function criarNota({ titulo, conteudo = '', pastaId }) {
  await buscarPasta(pastaId)
  return Nota.create({ titulo: validarTexto(titulo, 'título'), conteudo, pastaId })
}

export async function renomearNota(id, titulo) {
  const nota = await buscarNota(id)
  return nota.update({ titulo: validarTexto(titulo, 'título') })
}

export async function salvarConteudo(id, conteudo) {
  const nota = await buscarNota(id)
  return nota.update({ conteudo })
}

export async function excluirNota(id) {
  const nota = await buscarNota(id)
  await nota.destroy()
}

export async function restaurarNota(id) {
  const nota = await Nota.findByPk(id, { paranoid: false })
  if (!nota) throw new Error('Nota não encontrada.')
  if (!(await Pasta.findByPk(nota.pastaId))) {
    throw new Error('Restaure primeiro a pasta desta nota.')
  }

  await nota.restore()
  return nota
}
