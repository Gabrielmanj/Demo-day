import "@/styles/pagamento.css";
import Header from "@/sections/Header";
import Footer from "@/sections/Footer";
import ProgressSteps from "@/components/checkout/ProgressSteps";
import OrderSummary from "@/components/checkout/OrderSummary";
import Image from "next/image";

export default function PixPaymentPage() {
  return (
    <>
      <Header />

      {/* Progresso */}
      <ProgressSteps
        steps={[
          { label: "Carrinho", status: "completed" },
          { label: "Dados", status: "completed" },
          { label: "Forma de pagamento", status: "active" },
          { label: "Pedido", status: "pending" },
        ]}
      />

      <main id="main-content" className="main-content">
        <h1 className="page-title">
          Para concluir o pedido faça o pagamento com Pix
        </h1>

        {/* Informações do pedido */}
        <section className="order-info-card">
          <div className="order-info-grid">
            <div className="info-item">
              <span className="info-label">ID Pedido:</span>
              <span className="info-value">123987</span>
            </div>

            <div className="info-item">
              <span className="info-label">Total:</span>
              <span className="info-value">R$ 99,90</span>
            </div>

            <div className="info-item">
              <span className="info-label">Carrinho:</span>
              <span className="info-value">3 itens</span>
            </div>

            <div className="info-item">
              <span className="info-label">Pagamento:</span>
              <span className="info-value">Pix</span>
            </div>
          </div>
        </section>

        {/* Pagamento Pix */}
        <section className="payment-card">
          <h2 className="payment-header">
            <span className="payment-icon">◉</span>
            Pagamento via Pix
          </h2>

          <div className="qrcode-container">
            <div className="qrcode-placeholder">
              <Image
                src="/assets/pix-qr.svg"
                alt="QR Code Pix"
                width={200}
                height={200}
              />
            </div>

            <button type="button" className="btn-generate-qr">
              Gerar código Pix
            </button>

            <div className="qrcode-instructions">
              <strong>Código vale até 00:00</strong>
              <p>
                Se o pagamento não for confirmado, não se preocupe, o pedido será
                cancelado
              </p>
            </div>
          </div>
        </section>

        {/* Resumo reutilizável */}
        <OrderSummary />
      </main>

      <Footer />
    </>
  );
}