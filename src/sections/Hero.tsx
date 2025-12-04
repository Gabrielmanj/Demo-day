import ArrowIcon from '@/assets/arrow-right.svg'

export const Hero = () => {
  return <section>
    <div className="container">
      <div>
        <div className="text-sm inline-flex border border-[#222]/10 px-3 py-1 rounded-lg tracking-tight">Versão 2.0</div>
        <h1 className="text-5xl font-bold tracking-tighter bg-gradient-to-b from-black to-[#001E80] text-transparent bg-clip-text mt-6">
          LIVRAÊ
        </h1>
        <p className="text-xl text-[#010D3E] tracking-tight mt-6">Impulsione seus estudos com uma livraria que coloca os 
          livros certos nas suas mãos, com aluguel acessível e delivery direto para você.”
        </p>
        <div className="flex gap-1 items-center mt-[30px]">
          <button className="btn btn-primary">Conhecer</button>
          <button className="btn btn-text gap-1">
            <span>Ler mais</span>
            <ArrowIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  </section>
};
