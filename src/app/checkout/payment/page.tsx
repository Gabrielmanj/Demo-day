"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function PaymentPage() {
  const router = useRouter();

  const [qrGerado, setQrGerado] = useState(false);
  const [totalPedido, setTotalPedido] = useState(0);

  useEffect(() => {
    const total = Number(localStorage.getItem("totalPedido")) || 0;
    setTotalPedido(total);
  }, []);

  function gerarQrCode() {
    setQrGerado(true);
  }

  function finalizarPedido() {
    // aqui futuramente entra API / backend
    localStorage.removeItem("totalPedido");
    localStorage.removeItem("valorFrete");

    alert("Pagamento confirmado com sucesso!");
    router.push("/"); // ou /pedido-concluido no futuro
  }

  return (
    <>
      {/* Skip link */}
      <a href="#main-content" className="skip-link">
        Pular para o conteúdo principal
      </a>

      {/* HEADER */}
      <header className="header">
        <div className="header-container">
          <a href="/" className="logo">
            <div className="logo-icon">
              <img src="/assets/image/Logo.svg" alt="Logo Livraê" />
            </div>
          </a>
        </div>
      </header>

      {/* PROGRESSO */}
      <section className="progress-container">
        <div className="progress-steps">
          <div className="step completed">
            <div className="step-circle">1</div>
            <span>Carrinho</span>
          </div>
          <div className="step completed">
            <div className="step-circle">2</div>
            <span>Endereço</span>
          </div>
          <div className="step active">
            <div className="step-circle">3</div>
            <span>Pagamento</span>
          </div>
          <div className="step">
            <div className="step-circle">4</div>
            <span>Pedido</span>
          </div>
        </div>
      </section>

      {/* CONTEÚDO */}
      <main id="main-content" className="main-content">
        <h1 className="page-title">
          Para concluir o pedido faça o pagamento com Pix
        </h1>

        {/* INFORMAÇÕES */}
        <section className="order-info-card">
          <div className="order-info-grid">
            <div className="info-item">
              <span>ID Pedido:</span>
              <span>123987</span>
            </div>
            <div className="info-item">
              <span>Total:</span>
              <span className="info-value">
                R$ {totalPedido.toFixed(2)}
              </span>
            </div>
            <div className="info-item">
              <span>Pagamento:</span>
              <span>Pix</span>
            </div>
          </div>
        </section>

        {/* PIX */}
        <section className="payment-card">
          <h2 className="payment-header">
            <span className="payment-icon">◉</span>
            Pagamento via Pix
          </h2>

          <div className="qrcode-container">
            <div className="qrcode-placeholder">
              {qrGerado ? (
                <img
                  src="/assets/pix-qr.svg"
                  alt="QR Code Pix"
                  style={{ width: 200 }}
                />
              ) : (
                <span>QR Code será gerado aqui</span>
              )}
            </div>

            {!qrGerado ? (
              <button className="btn-generate-qr" onClick={gerarQrCode}>
                Gerar código Pix
              </button>
            ) : (
              <button className="btn-generate-qr" onClick={finalizarPedido}>
                Confirmar pagamento
              </button>
            )}

            <div className="qrcode-instructions">
              <strong>Código vale até 00:00</strong>
              <p>
                Se o pagamento não for confirmado, o pedido será cancelado.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-bottom">
          <p>© 2025 Livraê. Todos os direitos reservados.</p>
        </div>
      </footer>
    </>
  );
}