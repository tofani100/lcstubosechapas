import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Clock, ShieldCheck, Star, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '../lcstubos_components/ui/button';
import { LCS_CONFIG } from '../lcstubos_services/base44Client';

export function LcsSobrePage() {
  const pillars = [
    { icon: Award, title: "Qualidade", description: "Materiais que atendem rigorosamente aos mais exigentes padrões do mercado." },
    { icon: Clock, title: "Agilidade", description: "Precisão no atendimento e rapidez nas cotações de orçamentos." },
    { icon: ShieldCheck, title: "Confiabilidade", description: "Fornecimento garantido com total respeito a prazos e especificações." },
    { icon: Star, title: "Excelência", description: "Custo-benefício que agrega valor real e competitividade aos negócios dos clientes." }
  ];

  const differentials = [
    "Fornecimento de materiais de altíssima qualidade com rastreabilidade",
    "Custo-benefício que agrega valor aos negócios e projetos dos clientes",
    "Ampla variedade de produtos, incluindo medidas específicas sob encomenda",
    "Agilidade e precisão técnica no atendimento e na cotação",
    "Equipe especializada com anos de experiência no setor siderúrgico",
    "Relacionamento próximo e sólido com as principais usinas e fornecedores"
  ];

  return (
    <div className="bg-white py-12 space-y-16">
      {/* Banner */}
      <section className="relative bg-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold uppercase">
            Conheça Nossa História
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Sobre a LCS Tubos e Chapas
          </h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Tradição, confiabilidade e compromisso contínuo com o fornecimento das melhores soluções em aço para o mercado brasileiro.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900 leading-snug">
              Compromisso com a Qualidade e a Satisfação dos Nossos Clientes
            </h2>
            <p className="text-gray-600 leading-relaxed text-base">
              A <strong>LCS Tubos e Chapas</strong> consolidou-se como referência na comercialização e distribuição de tubos de aço, chapas laminadas, perfis estruturais e vigas. Com um portfólio robusto e atendimento altamente técnico, buscamos suprir as demandas das indústrias, construtoras, caldeirarias e serralherias com agilidade e precisão.
            </p>
            <p className="text-gray-600 leading-relaxed text-base">
              Nossa equipe compreende profundamente as especificações técnicas de cada norma (NBR, ASTM, API) para indicar sempre o material mais adequado, otimizando custos e garantindo segurança operacional em cada projeto.
            </p>
            <div className="pt-2">
              <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white font-bold">
                <Link to="/Contato" className="flex items-center gap-2">
                  Fale Conosco <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-100">
            <img
              src="/lcstubos_assets/images/c9f2428a9_image.png"
              alt="Instalações e Estoque LCS Tubos e Chapas"
              className="w-full h-96 object-cover"
            />
          </div>
        </div>

        {/* Pillars */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900">Nossos Pilares</h2>
            <p className="text-gray-600 mt-2 text-sm">Princípios que guiam cada negociação e entrega da LCS.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((p, idx) => {
              const Icon = p.icon;
              return (
                <div key={idx} className="p-6 rounded-xl bg-gray-50 border border-gray-100 space-y-3">
                  <div className="w-12 h-12 rounded-lg bg-blue-600 text-white flex items-center justify-center shadow">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{p.title}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">{p.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Differentials List */}
        <div className="bg-blue-50/60 rounded-3xl p-8 sm:p-12 border border-blue-100 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center">Nossos Diferenciais Competitivos</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
            {differentials.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700 font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
