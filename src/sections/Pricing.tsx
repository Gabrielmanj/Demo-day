"use client";
import CheckIcon from "@/assets/check.svg";
import { twMerge } from "tailwind-merge";
import { motion } from "framer-motion";
const pricingTiers = [
  {
    title: "Explorador de Estantes",
    monthlyPrice: 0,
    buttonText: "Comece grátis",
    popular: false,
    inverse: false,
    features: [
      "Aluguel",
      "Frete pago",
      "13 dias de leitura",
      "Alugue até 2 livros",
      "Suporte",
    ],
  },
  {
    title: "Desbravador de Histórias",
    monthlyPrice: 18.99,
    buttonText: "Assine agora",
    popular: true,
    inverse: true,
    features: [
      "Compra",
      "Descontos de até 15%",
      "20 dias de leitura",
      "Inteligência artificial",
      "Frete grátis",
    ],
  },
  {
    title: "Mestre dos Livros",
    monthlyPrice: 45.00,
    buttonText: "Assine agora",
    popular: false,
    inverse: false,
    features: [
      "Descontos de até 20%",
      "25 dias de leitura",
      "Acesso a sorteios",
      "Cupons de desconto",
      "Seguro",
      "Inteligência artificial avançada",
    ],
  },
];

export const Pricing = () => {

  const orangeTitles = ["Explorador de Estantes", "Mestre dos Livros"];
  const orangeCard = "Desbravador de Histórias";

  return (
    <section className="py-24 bg-white">
      <div className="container">
        <div className="section-heading">
          <h2 className="section-title">Leitura que vira benefícios</h2>
          <p className="section-description mt-5">
            Assine um plano e tenha mais dias de leitura, descontos de até 20%,
            recomendações personalizadas e acesso à nossa IA para uma experiência mais prática.
          </p>
        </div>
        <div className="flex flex-col gap-6 items-center mt-10 lg:flex-row lg:items-end lg:justify-center">
          {pricingTiers.map(
            ({
              title,
              monthlyPrice,
              buttonText,
              popular,
              inverse,
              features
            }) => (
              <div
                className={twMerge(
                  "card",
                  inverse === true && 'border-black bg-black text-white',
                  title === orangeCard && "bg-[#E6641F] border-[#E6641E]"
                )}
              >
                <div className="flex justify-between">
                  <h3
                    className={twMerge(
                      "text-lg font-bold",
                      orangeTitles.includes(title)
                        ? "text-[#E6641E]"
                        : "text-black/50",
                      inverse === true && "text-white"
                    )}
                  >
                    {title}
                  </h3>
                  {popular === true && (
                    <div className="inline-flex text-sm px-4 py-1.5 rounded-xl border border-white/60">
                      <motion.span
                        className="
                        font-medium
                        text-transparent
                        bg-clip-text
                        bg-[linear-gradient(90deg,#F97316,#FDBA73,#B23E00,#F97316)]
                        bg-[length:300%_100%]
                      "
                        animate={{
                          backgroundPositionX: ["0%", "100%"],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: 'linear',
                          repeatType: 'loop',
                        }}
                      >
                        Mais popular
                      </motion.span>
                    </div>
                  )}

                </div>
                <div className="flex items-baseline gap-1 mt-[30px]">
                  <span className="text-4xl font-bold tracking-tighter leading-none">
                    R${monthlyPrice}
                  </span>
                  <span className={twMerge(
                    "tracking-tight font-bold",
                    title === "Desbravador de Histórias" ? "text-white" : "text-black/50"
                  )}
                  >
                    /mês
                  </span>
                </div>
                <button
                  className={twMerge(
                    "btn btn-primary w-full mt-[30px]",
                    inverse === true && "bg-white text-black"
                  )}
                >
                  {buttonText}
                </button>
                <ul className="flex flex-col gap-5 mt-8">
                  {features.map((feature) => (
                    <li className="text-sm flex items-center gap-4">
                      <CheckIcon className="h-6 w-6" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          )}

        </div>
      </div>
    </section>
  );
};
