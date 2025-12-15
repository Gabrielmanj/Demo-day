"use client";
import zeelusLogo from '@/assets/Logo Zeelus.png'
import proaLogo from '@/assets/Logo Proa.png'
import senacLogo from '@/assets/Senac_logo atualizada.png'
import zeelusLogo2 from '@/assets/Logo Zeelus.png'
import proaLogo2 from '@/assets/Logo Proa.png'
import senacLogo2 from '@/assets/Senac_logo atualizada.png'
import Image from 'next/image';
import { motion } from "framer-motion";

export const LogoTicker = () => {
  return (
    <div className="py-8 md:py-12 bg-white">
      <div className="container">
        <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black,transparent)]">
          <motion.div
            className="flex gap-14 flex-none pr-14"
            animate={{
              translateX: "-50%",
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
              repeatType: "loop",
            }}
          >
            <Image
              src={zeelusLogo}
              alt="Camada Logo Zeelus"
              className="logo-ticker-image"
            />
            <Image
              src={proaLogo}
              alt="Camada Logo Proa"
              className="logo-ticker-image"
            />
            <Image
              src={senacLogo}
              alt="Camada Logo Senac"
              className="logo-ticker-image"
            />
            <Image
              src={zeelusLogo2}
              alt="Camada Logo Zeelus"
              className="logo-ticker-image"
            />
            <Image
              src={proaLogo2}
              alt="Camada Logo Proa"
              className="logo-ticker-image"
            />
            <Image
              src={senacLogo2}
              alt="Camada Logo Senac"
              className="logo-ticker-image"
            />
            {/* Segundo conjunto de Logotipos para animação */}
            <Image
              src={zeelusLogo}
              alt="Camada Logo Zeelus"
              className="logo-ticker-image"
            />
            <Image
              src={proaLogo}
              alt="Camada Logo Proa"
              className="logo-ticker-image"
            />
            <Image
              src={senacLogo}
              alt="Camada Logo Senac"
              className="logo-ticker-image"
            />
            <Image
              src={zeelusLogo2}
              alt="Camada Logo Zeelus"
              className="logo-ticker-image"
            />
            <Image
              src={proaLogo2}
              alt="Camada Logo Proa"
              className="logo-ticker-image"
            />
            <Image
              src={senacLogo2}
              alt="Camada Logo Senac"
              className="logo-ticker-image"
            />

          </motion.div>
        </div>
      </div>
    </div>
  );
};
