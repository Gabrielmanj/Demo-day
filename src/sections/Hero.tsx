"use client";
import ArrowIcon from '@/assets/arrow-right.svg';
import liviaImage from '@/assets/livia-Photoroom.png';
import caixaSuperior from '@/assets/creation_2038140042-removebg-preview.png';
import caixaInferior from '@/assets/creation_2038146096-removebg-preview.png';
import Image from 'next/image';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { useRef } from 'react';

export const Hero = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start end', 'end start'],
  });
  const translateY = useTransform(scrollYProgress, [0, 1], [150, -150]);

  return (
    <section
      ref={heroRef}
      className="pt-8 pb-20 md:pt-5 md:pb-10 bg-[radial-gradient(ellipse_200%_60%_at_bottom_left,#EA580C,#EAEEFE_100%)] overflow-x-clip"
    >
      <div className="container">
        <div className="md:flex items-center">
          <div className="md:w-[478px]">
            <div className="tag">Versão 2.0</div>
            <h1 className="text-5xl md:text-7xl text-[99px] font-extrabold tracking-tighter bg-gradient-to-b from-orange-500 to-[#B23E00] text-transparent bg-clip-text mt-6">
              LIVRAÊ
            </h1>
            <h2 className="text-3xl font-bold text-[#E6641E] mt-2 tracking-tight">
              Histórias passando de mão em mão
            </h2>
            <p className="text-xl text-[#010D3E] tracking-tight mt-6">
              Impulsione seus estudos com uma livraria que coloca os
              livros certos nas suas mãos, com aluguel acessível e delivery direto para você.
            </p>
            <div className="flex gap-1 items-center mt-[30px]">
              <button className="btn btn-primary">Conhecer</button>
              <button className="btn btn-text gap-1">
                <span>Ler mais</span>
                <ArrowIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
          <div className="mt-20 md:mt-0 md:h-[648px] md:flex-1 relative">
            <motion.img
              src={liviaImage.src}
              alt="Imagem da Livia"
              className="md:absolute md:h-full md:w-auto md:max-w-none md:-left-6 lg:left-0"
              animate={{
                translateY: [-30, 30],
              }}
              transition={{
                repeat: Infinity,
                repeatType: "mirror",
                duration: 4,
                ease: "easeInOut",
              }}
            />
            <motion.img
              src={caixaSuperior.src}
              width={220}
              height={220}
              alt="Caixa de entrega"
              className="hidden md:block -top-8 -left-32 md:absolute"
              style={{
                translateY: translateY,
              }}
            />
            <motion.img
              src={caixaInferior.src}
              width={220}
              alt="Caixa de entrega"
              className="hidden lg:block absolute top-[524px] left-[448px] rotate-[30deg]"
              style={{
                rotate: 30,
                translateY: translateY,
              }}
            />
          </div>

        </div>
      </div>
    </section>
  );
};