"use client";

import { Header } from "@/sections/Header";
import { Footer } from "@/sections/Footer";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AddressPage() {
  const router = useRouter();

  const [cep, setCep] = useState("");
  const [rua, setRua] = useState("");
  const [numero, setNumero] = useState("");
  const [complemento, setComplemento] = useState("");
  const [bairro, setBairro] = useState("");
  const [cidade, setCidade] = useState("");
  const [estado, setEstado] = useState("");

  const [tipoEndereco, setTipoEndereco] = useState("");
  const [mostrarResumo, setMostrarResumo] = useState(false);

  const [totalCarrinho, setTotalCarrinho] = useState(0);
  const [frete, setFrete] = useState(0);
  const [totalPedido, setTotalPedido] = useState(0);

  useEffect(() => {
    const total = Number(localStorage.getItem("totalPedido")) || 0;
    setTotalCarrinho(total);
  }, []);

  async function buscarCep(e: React.MouseEvent) {
    e.preventDefault();

    const cepLimpo = cep.replace(/\D/g, "");
    if (cepLimpo.length !== 8) {
      alert("Digite um CEP válido");
      return;
    }

    try {
      const response = await fetch(
        `https://viacep.com.br/ws/${cepLimpo}/json/`
      );
      const data = await response.json();

      if (data.erro) {
        alert("CEP não encontrado");
        return;
      }

      setRua(data.logradouro);
      setBairro(data.bairro);
      setCidade(data.localidade);
      setEstado(data.uf);
    } catch {
      alert("Erro ao buscar CEP");
    }
  }

  function confirmarEndereco(e: React.FormEvent) {
    e.preventDefault();

    if (!rua || !numero || !bairro || !cidade || !cep) {
      alert("Preencha todos os campos obrigatórios");
      return;
    }

    if (!tipoEndereco) {
      alert("Selecione o tipo de endereço");
      return;
    }

    const valorFrete = 7;
    const total = totalCarrinho + valorFrete;

    setFrete(valorFrete);
    setTotalPedido(total);
    setMostrarResumo(true);

    localStorage.setItem("valorFrete", valorFrete.toString());
    localStorage.setItem("totalPedido", total.toString());
  }

  function continuarPagamento() {
    router.push("/payment");
  }

  return (
    <>
      <Header />

      <main className="etapa-endereco">
        {/* Etapas */}
        <section className="etapas-container">
          <div className="etapas">
            <div className="etapa completed">
              <div className="circle">1</div>
              <div className="label">Carrinho</div>
            </div>
            <div className="etapa active">
              <div className="circle">2</div>
              <div className="label">Endereço</div>
            </div>
            <div className="etapa">
              <div className="circle">3</div>
              <div className="label">Pagamento</div>
            </div>
            <div className="etapa">
              <div className="circle">4</div>
              <div className="label">Confirmação</div>
            </div>
          </div>
        </section>

        <section className="wrapper-etapa-endereco">
          {/* FORM */}
          <section className="container-endereco">
            <form onSubmit={confirmarEndereco}>
              <h2>Endereço de entrega</h2>

              <div className="tipos-endereco">
                {["Casa", "Trabalho", "Outro"].map(tipo => (
                  <div
                    key={tipo}
                    className={`card-tipo ${
                      tipoEndereco === tipo ? "selecionado" : ""
                    }`}
                    onClick={() => setTipoEndereco(tipo)}
                  >
                    <h4>{tipo}</h4>
                  </div>
                ))}
              </div>

              <div className="cep-container">
                <input
                  className="input-cep"
                  placeholder="CEP"
                  value={cep}
                  onChange={e => setCep(e.target.value)}
                />
                <button id="btn-AddCep" onClick={buscarCep}>
                  Buscar
                </button>
              </div>

              <input value={rua} placeholder="Rua" onChange={e => setRua(e.target.value)} />
              <input value={numero} placeholder="Número" onChange={e => setNumero(e.target.value)} />
              <input
                value={complemento}
                placeholder="Complemento"
                onChange={e => setComplemento(e.target.value)}
              />
              <input value={bairro} placeholder="Bairro" onChange={e => setBairro(e.target.value)} />
              <input value={cidade} placeholder="Cidade" onChange={e => setCidade(e.target.value)} />
              <input value={estado} placeholder="Estado" onChange={e => setEstado(e.target.value)} />

              <button className="btn-continuar">Confirmar endereço</button>
            </form>
          </section>

          {/* RESUMO */}
          {mostrarResumo && (
            <aside className="container-resumo">
              <h2>Resumo</h2>

              <div className="endereco-confirmado">
                <span>
                  {tipoEndereco} - {rua}, {numero} - {bairro} - {cidade}
                </span>
                <span>{cep}</span>
              </div>

              <div className="linha">
                <span>Carrinho</span>
                <span id="valor-carrinho">
                  R$ {totalCarrinho.toFixed(2)}
                </span>
              </div>

              <div className="linha">
                <span>Frete</span>
                <span id="valor-frete">R$ {frete.toFixed(2)}</span>
              </div>

              <div className="linha total">
                <span>Total</span>
                <span className="valor-total">
                  R$ {totalPedido.toFixed(2)}
                </span>
              </div>

              <button
                id="btn-confirmar"
                className="btn-continuar"
                onClick={continuarPagamento}
              >
                Ir para pagamento
              </button>
            </aside>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}