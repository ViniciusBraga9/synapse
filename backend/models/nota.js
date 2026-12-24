import { DataTypes } from 'sequelize'
import { sequelize } from '../config/database'

const Nota = sequelize.define(
  'Nota',
  {
    titulo: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: true }
    },
    // Texto da nota em Markdown.
    conteudo: {
      type: DataTypes.TEXT,
      allowNull: false,
      defaultValue: ''
    },
    pastaId: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  },
  {
    tableName: 'notas',
    paranoid: true
  }
)

export default Nota
