import Nota from './nota'
import Pasta from './pasta'

Pasta.hasMany(Pasta, { as: 'subpastas', foreignKey: 'pastaPaiId' })
Pasta.belongsTo(Pasta, { as: 'pastaPai', foreignKey: 'pastaPaiId' })
Pasta.hasMany(Nota, { as: 'notas', foreignKey: 'pastaId' })
Nota.belongsTo(Pasta, { as: 'pasta', foreignKey: 'pastaId' })

export { Nota, Pasta }
