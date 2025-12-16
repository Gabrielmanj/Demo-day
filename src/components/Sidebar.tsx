import React from 'react';

interface NavItemProps {
    href: string;
    iconName: string;
    label: string;
}

const NavItem: React.FC<NavItemProps> = ({ href, iconName, label }) => (
    <li>
        <a href={href} className="no-select item-side mouse flex items-center p-3 hover:bg-gray-100 rounded-lg">
            <span className="icon-side w-6 h-6 mr-3 text-xl">{iconName}</span> 
            <span>{label}</span>
        </a>
    </li>
);


export const Sidebar = () => {
    const [isPedidosOpen, setIsPedidosOpen] = React.useState(false);

    return (
        <section id="sidebar" className="sidebar w-64 bg-white border-r border-gray-200">
            <nav className="nav p-4">
                <div id="active-menu" className="menu no-select flex items-center mb-6 p-2 bg-gray-100 rounded-lg font-bold">
                    {/* Substitua a tag <img> por um componente Next/Image ou use a URL da imagem */}
                    <img src="img/barra-lateral.png" alt="" className="w-5 h-5 mr-3" />
                    <span>Minha conta</span>
                </div>
                
                <ul className="sidebar-itens space-y-1">
                    <NavItem href="#" iconName="👤" label="Meu Perfil" />
                    <li className="mouse">
                        <div 
                            className="no-select item flex justify-between items-center cursor-pointer p-3 hover:bg-gray-100 rounded-lg"
                            onClick={() => setIsPedidosOpen(!isPedidosOpen)}
                        >
                            <div className="item-side pedido flex items-center">
                                <span className="icon-side w-6 h-6 mr-3 text-xl">🛒</span>
                                <span>Meus Pedidos</span>
                            </div>
                            <span className="icon-side2 transition-transform duration-200 transform">
                                {isPedidosOpen ? '▲' : '▼'}
                            </span>
                        </div>
                        
                        {isPedidosOpen && (
                            <ul className="sub-menu pl-8 pt-1 pb-1 space-y-1 bg-gray-50 rounded-b-lg">
                                <li><a href="./aluguel.html" className="mouse block py-1.5 hover:text-blue-600">Alugueis</a></li>
                                <li><a href="./compra.html" className="mouse block py-1.5 hover:text-blue-600">Compras</a></li>
                                <li><a href="H" className="mouse block py-1.5 hover:text-blue-600">Histórico</a></li>
                            </ul>
                        )}
                    </li>

                    <NavItem href="#" iconName="📚" label="Estante" />
                    <NavItem href="#" iconName="💰" label="Cupons" />
                    <NavItem href="#" iconName="🏅" label="Assinaturas" />
                    <NavItem href="#" iconName="⚙️" label="Configuração" />
                    <NavItem href="#" iconName="🚪" label="Sair da conta" />
                </ul>
            </nav>
        </section>
    );
};