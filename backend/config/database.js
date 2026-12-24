import { app } from 'electron'
import { join } from 'path'
import { Sequelize } from 'sequelize'

// O banco fica na pasta de dados do usuário porque, no app empacotado,
// a pasta de instalação é somente leitura.
export const databasePath = join(app.getPath('userData'), 'synapse.sqlite')

export const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: databasePath,
  logging: false
})

// Abre a conexão e cria as tabelas que ainda não existem.
// Os models precisam ser importados antes desta chamada.
export async function connectDatabase() {
  await sequelize.authenticate()
  await sequelize.sync()
}
