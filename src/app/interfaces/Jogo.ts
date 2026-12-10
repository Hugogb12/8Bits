export interface Jogo {
  id?: string;
  nome: string;
  descricao: string;
  generos: string[];
  classificacao: string;
  modo_de_jogo: string[];
  img: string;
  img_gameplay: string[];
  preco: number;
}
