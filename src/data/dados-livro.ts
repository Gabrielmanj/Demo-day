export interface Livro {
  nome: string;
  valorAluguel: number;
  valorCompra: number;
  codigoISBN: string;
}

const livros: Livro[] = [
  {
    nome: "Livro Exemplo 1",
    valorAluguel: 12.9,
    valorCompra: 49.9,
    codigoISBN: "978000000001",
  },
  {
    nome: "Livro Exemplo 2",
    valorAluguel: 15.5,
    valorCompra: 59.9,
    codigoISBN: "978000000002",
  },
];

export default livros;