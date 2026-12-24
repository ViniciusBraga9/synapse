import { sequelize } from '../config/database'
import { Nota, Pasta } from '../models'
import { validarTexto } from './validarTexto'

// O findByPk ignora o que foi excluído, por causa do paranoid.
export async function buscarPasta(id) {
  const pasta = await Pasta.findByPk(id)
  if (!pasta) throw new Error('Pasta não encontrada.')
  return pasta
}

export async function criarPasta({ nome, cor, pastaPaiId = null }) {
  if (pastaPaiId !== null) await buscarPasta(pastaPaiId)
  return Pasta.create({ nome: validarTexto(nome, 'nome'), cor, pastaPaiId })
}

export async function renomearPasta(id, nome) {
  const pasta = await buscarPasta(id)
  return pasta.update({ nome: validarTexto(nome, 'nome') })
}

// Devolve o id da pasta e os de todas as subpastas, em qualquer nível.
async function listarIdsDaArvore(id, opcoes) {
  const ids = [id]
  let nivel = [id]

  while (nivel.length > 0) {
    const subpastas = await Pasta.findAll({
      ...opcoes,
      attributes: ['id'],
      where: { ...opcoes.where, pastaPaiId: nivel }
    })
    nivel = subpastas.map((subpasta) => subpasta.id)
    ids.push(...nivel)
  }

  return ids
}

// Exclui a pasta com tudo o que está dentro dela.
// Todos os itens recebem a mesma data, para o restaurar saber o que saiu junto.
export async function excluirPasta(id) {
  await buscarPasta(id)
  const deletedAt = new Date()

  await sequelize.transaction(async (transaction) => {
    const ids = await listarIdsDaArvore(id, { transaction })
    await Nota.update({ deletedAt }, { where: { pastaId: ids }, transaction })
    await Pasta.update({ deletedAt }, { where: { id: ids }, transaction })
  })
}

// Restaura só o que foi excluído junto com a pasta.
// Uma nota que já tinha sido excluída antes continua excluída.
export async function restaurarPasta(id) {
  const pasta = await Pasta.findByPk(id, { paranoid: false })
  if (!pasta) throw new Error('Pasta não encontrada.')
  if (!pasta.deletedAt) return pasta

  if (pasta.pastaPaiId !== null && !(await Pasta.findByPk(pasta.pastaPaiId))) {
    throw new Error('Restaure primeiro a pasta que contém esta.')
  }

  const { deletedAt } = pasta
  await sequelize.transaction(async (transaction) => {
    const ids = await listarIdsDaArvore(id, { where: { deletedAt }, paranoid: false, transaction })
    await Pasta.restore({ where: { id: ids }, transaction })
    await Nota.restore({ where: { pastaId: ids, deletedAt }, transaction })
  })

  return buscarPasta(id)
}
