"use client";

import { Header } from "@/sections/Header";
import { Footer } from "@/sections/Footer";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type CartItem = {
  id: number;
  titulo: string;
  preco: number;
  selecionado: boolean;
};

export default function CartPage() {
  const [itens, setItens] = useState<CartItem[]>([
    { id: 1, titulo: "Livro A", preco: 19.9, selecionado: true },
    { id: 2, titulo: "Livro B", preco: 24.9, selecionado: true },
    { id: 3, titulo: "Livro C", preco: 14.9, selecionado: true },
  ]);

  const selecionarTodos = itens.every(item => item.selecionado);

  const total = useMemo(() => {
    return itens
      .filter(item => item.selecionado)
      .reduce((acc, item) => acc + item.preco, 0);
  }, [itens]);

  useEffect(() => {
    localStorage.setItem("totalPedido", total.toString());
  }, [total]);

  return (
    <>
      <Header />

      <main className="etapa-carrinho">
        {/* Etapas */}
        <section className="etapas-container">
          <div className="etapas">
            <div className="etapa completed">
              <div className="circle">1</div>
              <div className="label">Carrinho</div>
            </div>
            <div className="etapa completed">
              <div className="circle">2</div>
              <div className="label">Endereço</div>
            </div>
            <div className="etapa completed">
              <div className="circle">3</div>
              <div className="label">Pagamento</div>
            </div>
            <div className="etapa active">
              <div className="circle">4</div>
              <div className="label">Confirmação</div>
            </div>
          </div>
        </section>

        {/* Conteúdo */}
        <section className="wrapper-carrinho">
          {/* Carrinho */}
          <section className="container-carrinho">
            <div className="container-carrinho-info">
              <div className="header-carrinho">
                <h2>Meu Carrinho</h2>
                <span>{itens.length} itens</span>
              </div>

              <hr className="barra-lateral" />

              <div className="container-select">
                <input
                  type="checkbox"
                  className="checkbox"
                  checked={selecionarTodos}
                  onChange={() =>
                    setItens(prev =>
                      prev.map(item => ({
                        ...item,
                        selecionado: !selecionarTodos,
                      }))
                    )
                  }
                />
                <span>Selecionar todos os itens</span>
              </div>
            </div>

            <div className="container-pedidos">
              <h3>Pedidos</h3>

              {itens.map(item => (
                <div key={item.id} className="card-pedido">
                  <input
                    type="checkbox"
                    checked={item.selecionado}
                    onChange={() =>
                      setItens(prev =>
                        prev.map(i =>
                          i.id === item.id
                            ? { ...i, selecionado: !i.selecionado }
                            : i
                        )
                      )
                    }
                  />

                  <span>{item.titulo}</span>
                  <strong>R$ {item.preco.toFixed(2)}</strong>
                </div>
              ))}
            </div>
          </section>

          {/* Resumo */}
          <aside className="container-resumo-pedido">
            <div className="container-info-geral">
              <h2>
                <ion-icon name="ribbon-outline"></ion-icon>
                Informações gerais
              </h2>

              <div className="plano">
                <div className="icon-ponto">
                  <ion-icon name="ellipse"></ion-icon>
                </div>
                <div className="text-plano">
                  <h3>Plano Atual</h3>
                  <span>Desbravador de Histórias</span>
                </div>
              </div>

              <div className="limite-livro">
                <div className="icon-ponto">
                  <ion-icon name="ellipse"></ion-icon>
                </div>
                <div className="text-limite">
                  <h3>Limite de Livros</h3>
                  <span>5 livros alugados de 10</span>
                </div>
              </div>

              <div className="container-cupon">
                <input
                  type="text"
                  className="input-cep"
                  placeholder="Cupom de desconto"
                />
                <button className="btn-cupon">Aplicar</button>
              </div>
            </div>

            <div className="container-resumo">
              <h2>
                <ion-icon name="document-text-outline"></ion-icon>
                Resumo do Pedido
              </h2>

              <div className="content-resumo">
                <ul className="linhas-livro">
                  {itens
                    .filter(item => item.selecionado)
                    .map(item => (
                      <li key={item.id}>
                        <span>{item.titulo}</span>
                        <span>R$ {item.preco.toFixed(2)}</span>
                      </li>
                    ))}
                </ul>
              </div>

              <hr className="barra-lateral" />

              <div className="info">
                <div className="linha-total">
                  <span className="rotulo-total">Total no carrinho</span>
                  <span className="valor-total">
                    R$ {total.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="btn-action">
                <Link href="/address">
                  <button className="btn-continuar">Continuar</button>
                </Link>

                <Link href="/">
                  <button className="btn-mais">Escolher mais livros</button>
                </Link>
              </div>
            </div>
          </aside>
        </section>
      </main>

      <Footer />
    </>
  );
}