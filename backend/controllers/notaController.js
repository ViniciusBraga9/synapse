import {
  buscarNota,
  criarNota,
  excluirNota,
  renomearNota,
  restaurarNota,
  salvarConteudo
} from '../services/notaService'
import { responder } from './responder'

export function registrarNotas() {
  responder('notas:buscar', buscarNota)
  responder('notas:criar', criarNota)
  responder('notas:renomear', renomearNota)
  responder('notas:salvar', salvarConteudo)
  responder('notas:excluir', excluirNota)
  responder('notas:restaurar', restaurarNota)
}
