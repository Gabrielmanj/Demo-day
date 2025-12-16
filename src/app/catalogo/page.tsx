"use client";

import livros, { Livro } from "@/data/dados-livro";
import { useRouter } from "next/navigation";

export default function CatalogoPage() {
  const router = useRouter();

  const verDetalhes = (isbn: string) => {
    router.push(`/detalhes-livro?isbn=${isbn}`);
  };

  return (
    <>
      {/* ================= HEADER ================= */}
      <header className="header">
        <h2>HEADER</h2>
      </header>

      {/* ================= MAIN ================= */}
      <main className="main-catalogo">
        <div className="container-filtro"></div>

        <div className="container-catologo">
          <h2>CATALOGO</h2>

          <div id="container-livros" className="cards-livros">
            {livros.map((livro: Livro) => (
              <div className="card-livro" key={livro.codigoISBN}>
                <div className="container-img-livro">
                  <img
                    src="/img-livro/img-livro1.jpg"
                    alt={livro.nome}
                    className="img-livro"
                  />
                </div>

                <div className="content-livro">
                  <h3 className="title-livro">{livro.nome}</h3>
                </div>

                <div className="precos-livro">
                  <div className="preco-aluguel">
                    <span className="tipo-preco">
                      <ion-icon name="alarm-outline"></ion-icon>
                      Aluguel
                    </span>
                    <span className="preco-aluguel-livro">
                      R$ {livro.valorAluguel.toFixed(2)}
                    </span>
                  </div>

                  <div className="preco-compra">
                    <span className="tipo-preco">
                      <ion-icon name="cart-outline"></ion-icon>
                      Ou Compre
                    </span>
                    <span className="preco-compra-livro">
                      R$ {livro.valorCompra.toFixed(2)}
                    </span>
                  </div>
                </div>

                <div className="acoes-livro">
                  <button
                    className="btn-detalhes"
                    onClick={() => verDetalhes(livro.codigoISBN)}
                  >
                    Ver Detalhes
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <h2>FOOTER</h2>
      </footer>
    </>
  );
}