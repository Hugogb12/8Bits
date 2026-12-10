export interface Compra {
  id?: string,
  id_usuario: string,
  id_jogo: string,
  data_compra: string | null,
  situacao: "Carrinho" | "Comprado",
  preco_pago: number | null
}