import { listarArvore } from '../services/arvoreService'
import { registrarNotas } from './notaController'
import { registrarPastas } from './pastaController'
import { responder } from './responder'

export function registrarControllers() {
  responder('arvore:listar', listarArvore)
  registrarPastas()
  registrarNotas()
}
