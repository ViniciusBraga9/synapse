import { criarPasta, excluirPasta, renomearPasta, restaurarPasta } from '../services/pastaService'
import { responder } from './responder'

export function registrarPastas() {
  responder('pastas:criar', criarPasta)
  responder('pastas:renomear', renomearPasta)
  responder('pastas:excluir', excluirPasta)
  responder('pastas:restaurar', restaurarPasta)
}
