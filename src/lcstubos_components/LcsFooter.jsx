import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import { LCS_CONFIG } from '../lcstubos_services/base44Client';

export function LcsFooter() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Col 1: About */}
          <div className="space-y-4">
            <img
              src={LCS_CONFIG.logoWhiteUrl}
              alt="LCS Tubos e Chapas"
              className="h-12 w-auto object-contain"
            />
            <p className="text-sm text-gray-400 leading-relaxed">
              Distribuição e soluções completas em tubos, chapas, perfis e vigas de aço para indústria, construção civil e estruturas em todo o Brasil.
            </p>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h3 className="text-white text-base font-semibold mb-4 tracking-wider uppercase">Navegação</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-blue-500" />
                  Início
                </Link>
              </li>
              <li>
                <Link to="/Produtos" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-blue-500" />
                  Produtos em Aço
                </Link>
              </li>
              <li>
                <Link to="/Servicos" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-blue-500" />
                  Nossos Serviços
                </Link>
              </li>
              <li>
                <Link to="/Sobre" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-blue-500" />
                  Sobre a LCS
                </Link>
              </li>
              <li>
                <Link to="/Blog" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-blue-500" />
                  Blog e Artigos
                </Link>
              </li>
              <li>
                <Link to="/Contato" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-blue-500" />
                  Fale Conosco
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Products */}
          <div>
            <h3 className="text-white text-base font-semibold mb-4 tracking-wider uppercase">Produtos</h3>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li><Link to="/Produtos#tubos" className="hover:text-blue-400 transition-colors">Tubos de Aço Redondos e Metalons</Link></li>
              <li><Link to="/Produtos#tubos-conducao" className="hover:text-blue-400 transition-colors">Tubos Schedule e NBR 5580</Link></li>
              <li><Link to="/Produtos#chapas" className="hover:text-blue-400 transition-colors">Chapas Laminadas e Grossas</Link></li>
              <li><Link to="/Produtos#chapas-piso" className="hover:text-blue-400 transition-colors">Chapas Piso Xadrez e Perfuradas</Link></li>
              <li><Link to="/Produtos#perfis" className="hover:text-blue-400 transition-colors">Perfis I, U, W e H</Link></li>
              <li><Link to="/Produtos#linha-inox" className="hover:text-blue-400 transition-colors">Linha Inox Especial</Link></li>
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div>
            <h3 className="text-white text-base font-semibold mb-4 tracking-wider uppercase">Atendimento</h3>
            <div className="space-y-3 text-sm">
              <a href={`tel:${LCS_CONFIG.phoneRaw}`} className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors">
                <Phone className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-white font-medium">{LCS_CONFIG.phoneDisplay}</div>
                  <div className="text-xs text-gray-500">WhatsApp Comercial</div>
                </div>
              </a>
              <a href="tel:1639480505" className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors">
                <Phone className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-white font-medium">{LCS_CONFIG.phoneLandline}</div>
                  <div className="text-xs text-gray-500">Telefone Fixo</div>
                </div>
              </a>
              <a href={`mailto:${LCS_CONFIG.email}`} className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors">
                <Mail className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-white font-medium">{LCS_CONFIG.email}</div>
                  <div className="text-xs text-gray-500">Cotações e Orçamentos</div>
                </div>
              </a>
              <div className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                <span>Ribeirão Preto e Região - Atendimento Nacional</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 text-center sm:flex sm:justify-between text-xs text-gray-500">
          <p>© {new Date().getFullYear()} LCS Tubos e Chapas. Todos os direitos reservados.</p>
          <p className="mt-2 sm:mt-0">Domínio: lcstubosechapas.com.br</p>
        </div>
      </div>
    </footer>
  );
}
