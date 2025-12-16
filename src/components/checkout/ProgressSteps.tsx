interface Props { currentStep: number; }

export const ProgressSteps = ({ currentStep }: Props) => {
  const steps = ["Carrinho", "Endereço", "Pagamento", "Confirmação"];
  
  return (
    <section className="etapas-container py-8">
      <div className="etapas flex justify-center gap-4">
        {steps.map((step, index) => (
          <div key={index} className={`etapa ${index + 1 < currentStep ? 'completed' : index + 1 === currentStep ? 'active' : ''}`}>
            <div className="circle">{index + 1}</div>
            <div className="label">{step}</div>
          </div>
        ))}
      </div>
    </section>
  );
};