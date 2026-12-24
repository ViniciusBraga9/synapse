import { DataTypes } from 'sequelize'
import { sequelize } from '../config/database'

const Pasta = sequelize.define(
  'Pasta',
  {
    nome: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: true }
    },
    cor: DataTypes.STRING,
    // Nulo quando é uma pasta principal; preenchido quando é uma subpasta.
    pastaPaiId: DataTypes.INTEGER
  },
  {
    tableName: 'pastas',
    // Excluir só preenche deletedAt, e restore() desfaz a exclusão.
    paranoid: true
  }
)

export default Pasta
