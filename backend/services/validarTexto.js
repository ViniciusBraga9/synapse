export function validarTexto(valor, campo) {
  const texto = typeof valor === 'string' ? valor.trim() : ''
  if (!texto) throw new Error(`Preencha o campo ${campo}.`)
  return texto
}
