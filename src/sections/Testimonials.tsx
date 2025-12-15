"use client";
import avatar1 from "@/assets/avatar-1.png";
import avatar2 from "@/assets/avatar-2.png";
import avatar3 from "@/assets/avatar-3.png";
import avatar4 from "@/assets/avatar-4.png";
import avatar5 from "@/assets/avatar-5.png";
import avatar6 from "@/assets/avatar-6.png";
import avatar7 from "@/assets/avatar-7.png";
import avatar8 from "@/assets/avatar-8.png";
import avatar9 from "@/assets/avatar-9.png";
import Image from "next/image";
import { twMerge } from "tailwind-merge";
import { motion } from "framer-motion";
import React from "react";

const testimonials = [
  {
    text: "Como entusiasta da leitura, sempre em busca de novas formas de acessar bons livros, a Livraê chamou minha atenção imediatamente.",
    imageSrc: avatar1.src,
    name: "Jéssica Ribeiro",
    username: "@jessitech00",
  },
  {
    text: "Nossa experiência com a Livraê transformou a forma como acessamos livros, a praticidade do serviço e a rapidez do delivery tornaram nossa rotina de leitura muito mais fluida e eficiente.",
    imageSrc: avatar2.src,
    name: "Jean Lucas",
    username: "@jjsmith",
  },
  {
    text: "A Livraê transformou completamente a forma como escolho, organizo e recebo meus livros, tornando minha experiência de leitura muito mais prática e prazerosa.",
    imageSrc: avatar3.src,
    name: "Paulo Henrique",
    username: "@henriquepaulo21",
  },
  {
    text: "Fiquei surpreso com o quanto foi rápido encaixar a Livraê na minha rotina. Em pouco tempo, já estava habituado com a entrega feita de forma simples, prática e sem complicação.",
    imageSrc: avatar4.src,
    name: "Jordan Macedo",
    username: "@macedorj",
  },
  {
    text: "Com a Livraê, escolher e receber livros ficou muito mais fácil. Dá pra organizar tudo direitinho e curtir a leitura sem se preocupar com detalhes ou imprevistos.",
    imageSrc: avatar5.src,
    name: "Renan Yocobataki",
    username: "@rnkobataki",
  },
  {
    text: "As opções de personalização e a forma como a Livraê se adapta à nossa rotina de leitura são excelentes, deixando tudo mais prático e com a nossa cara.",
    imageSrc: avatar6.src,
    name: "Rayssa Soares",
    username: "@rayssasr1",
  },
  {
    text: "Depois que começamos a usar a Livraê, tudo ficou mais simples: escolher livros, organizar as leituras e compartilhar experiências ficou muito mais fácil para todo mundo.",
    imageSrc: avatar7.src,
    name: "João Patel",
    username: "@jpatelsdesign",
  },
  {
    text: "Com a Livraê, eu consigo escolher os livros, acompanhar os pedidos e organizar as leituras, tudo em um só lugar, de forma simples e sem complicação.",
    imageSrc: avatar8.src,
    name: "Samira Gomes",
    username: "@samgomes",
  },
  {
    text: "A Livraê tem uma interface fácil de usar e recursos que realmente atendem às nossas necessidades do dia a dia, minha experiência de leitura se tornou muito mais agradável.",
    imageSrc: avatar9.src,
    name: "Samuel Manja",
    username: "@sammanja",
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

const TestimonialsColumn = (props: {
  ClassName?: string;
  testimonials: typeof testimonials;
  duration?: number;
}) => (
  <div className={props.ClassName}>
    <motion.div
      animate={{
        translateY: "-50%",
      }}
      transition={{
        duration: props.duration || 10,
        repeat: Infinity,
        ease: 'linear',
        repeatType: 'loop',
      }}
      className="flex flex-col gap-6 pb-6"
    >
      {[...new Array(2)].fill(0).map((_, index) => (
        <React.Fragment key={index}>
          {props.testimonials.map(({ text, imageSrc, name, username }) => (
            <div className="card">
              <div>{text}</div>
              <div className="flex items-center gap-2 mt-5">
                <Image
                  src={imageSrc}
                  alt={name}
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full"
                />
                <div className="flex flex-col">
                  <div className="font-medium tracking-tight leading-5">
                    {name}
                  </div>
                  <div className="leading-5 tracking-tight">
                    {username}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </React.Fragment>
      ))}
    </motion.div>
  </div>
)


export const Testimonials = () => {
  return (
    <section className="bg-white">
      <div className="container">
        <div className="section-heading">
          <div className="flex justify-center">
            <div className="tag">Depoimentos</div>
          </div>
          <h2 className="section-title mt-5">O que dizem nossos usuários</h2>
          <p className="section-description mt-5">
            Entre páginas e entregas rápidas, nossos leitores compartilham experiências
            leves e encantadoras. Explore os depoimentos de quem já embarcou na jornada da Livraê
            e veja como nosso delivery se tornou um capítulo especial em suas rotinas.
          </p>
        </div>
        <div className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] max-h-[738px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn} duration={15} />
          <TestimonialsColumn
            testimonials={secondColumn}
            ClassName="hidden md:block"
            duration={19}
          />
          <TestimonialsColumn
            testimonials={thirdColumn}
            ClassName="hidden lg:block"
            duration={17}
          />
        </div>
      </div>
    </section>
  )
};
