import { ipcMain } from 'electron'

// Liga um canal a uma função e devolve { dados } ou { erro } para o preload.
export function responder(canal, acao) {
  ipcMain.handle(canal, async (_evento, ...args) => {
    try {
      const resultado = await acao(...args)
      // Um model do Sequelize não passa pelo IPC; toJSON() deixa só os dados.
      return { dados: resultado?.toJSON ? resultado.toJSON() : resultado }
    } catch (error) {
      console.error(`Erro em ${canal}:`, error.message)
      return { erro: error.message }
    }
  })
}
