import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Clock, Award, Users, CheckCircle, Phone, ArrowUpRight, Box, Layers, Settings, Square, Zap } from 'lucide-react';
import { Button } from '../lcstubos_components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../lcstubos_components/ui/card';
import { LCS_CONFIG } from '../lcstubos_services/base44Client';
import { lcsProductCategories } from '../lcstubos_data/lcsProductsData';

export function LcsHomePage() {
  const sectors = [
    { title: "Construção Civil", img: "/lcstubos_assets/images/a910aa416_ConstruoCivil.png", desc: "Estruturas metálicas, coberturas, pilares e armaduras de alta resistência." },
    { title: "Indústria Automotiva", img: "/lcstubos_assets/images/bb9a1c50a_IndstriaAutomotiva.png", desc: "Chapas especiais, tubos de precisão e conformados para autopeças." },
    { title: "Serralherias & Estruturas", img: "/lcstubos_assets/images/7cd011b71_Serralherias.png", desc: "Linha completa de tubos industriais, metalons, perfis e chapas sob medida." },
    { title: "Setor Naval & Caldeiraria", img: "/lcstubos_assets/images/557efad53_SetorNaval.png", desc: "Chapas grossas, tubos schedule de condução e vigas pesadas." }
  ];

  const highlights = [
    { icon: Award, title: "Qualidade Comprovada", desc: "Materiais certificados de acordo com rigorosas normas técnicas nacionais e internacionais (ABNT/NBR, ASTM, API)." },
    { icon: Clock, title: "Agilidade na Entrega", desc: "Logística ágil e estoque diversificado para atender sua demanda com máxima pontualidade." },
    { icon: ShieldCheck, title: "Confiabilidade & Tradição", desc: "Anos de mercado fornecendo soluções robustas para os maiores projetos e indústrias." },
    { icon: Users, title: "Atendimento Consultivo", desc: "Equipe especializada pronta para orientar sua empresa na escolha ideal de especificações e medidas." }
  ];

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-gray-900 via-gray-800 to-blue-950 text-white py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-semibold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" /> Distribuidora Especializada
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
                LCS Tubos e Chapas: <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Excelência em Aço</span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-300 max-w-2xl leading-relaxed">
                Seu principal portal para tubos industriais e de condução, chapas laminadas e grossas, perfis estruturais e linha inox de alta qualidade com atendimento ágil em todo o Brasil.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-base shadow-xl shadow-blue-600/30">
                  <Link to="/Contato" className="flex items-center gap-2">
                    Solicitar Orçamento <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="bg-white/10 hover:bg-white/20 text-white border-white/30 text-base">
                  <Link to="/Produtos">
                    Ver Catálogo Completo
                  </Link>
                </Button>
              </div>
            </div>
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-gray-800">
                <img
                  src="/lcstubos_assets/images/7a65076f2_tubosdeaco.jpg"
                  alt="LCS Tubos e Chapas de Aço"
                  className="w-full h-80 sm:h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <div className="text-sm font-semibold text-blue-400 uppercase tracking-wider">Pronta Entrega</div>
                  <div className="text-xl font-bold">Estoque Completo e Medidas Especiais</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Categories */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600">Catálogo Principal</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-gray-900">
              Nossos Produtos em Destaque
            </p>
            <p className="text-gray-600 text-base leading-relaxed">
              Fornecemos uma linha completa de tubos, chapas e perfis de aço em diversas especificações técnicas para atender seu projeto com total segurança.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {lcsProductCategories.map((cat) => (
              <Card key={cat.id} className="group overflow-hidden bg-white border-gray-200/80 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={cat.imageUrl}
                    alt={cat.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/70 via-transparent to-transparent"></div>
                  <h3 className="absolute bottom-4 left-4 text-xl font-bold text-white">
                    {cat.title}
                  </h3>
                </div>
                <CardContent className="p-6 space-y-4">
                  <p className="text-sm text-gray-600 leading-relaxed min-h-[48px]">
                    {cat.description}
                  </p>
                  <Link
                    to={`/Produtos#${cat.id}`}
                    className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors group-hover:translate-x-1"
                  >
                    <span>Ver especificações e medidas</span>
                    <ArrowRight className="ml-1.5 w-4 h-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold">
              <Link to="/Produtos" className="flex items-center gap-2">
                Explorar Todos os Produtos <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600">Diferenciais LCS</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-gray-900">
              Por Que Escolher a LCS Tubos e Chapas?
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:border-blue-200 hover:bg-blue-50/50 transition-all duration-300 space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-md">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sectors Served */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-blue-400">Aplicações Industriais</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-white">
              Setores Atendidos
            </p>
            <p className="text-gray-400 text-base leading-relaxed">
              Nossos tubos e chapas compõem desde obras civis e maquinários agrícolas até grandes indústrias automotivas e navais.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sectors.map((sec, idx) => (
              <div key={idx} className="group relative rounded-2xl overflow-hidden border border-gray-800 bg-gray-800/50 hover:border-blue-500/50 transition-all duration-300">
                <div className="h-48 overflow-hidden">
                  <img
                    src={sec.img}
                    alt={sec.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <h3 className="text-lg font-bold text-white">{sec.title}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">{sec.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-700 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Pronto para Fazer Sua Cotação?
          </h2>
          <p className="text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Fale diretamente com nossa equipe comercial e receba uma cotação rápida com o melhor custo-benefício do mercado.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <Button asChild size="lg" className="bg-white text-blue-900 hover:bg-gray-100 font-bold text-base shadow-xl">
              <Link to="/Contato" className="flex items-center gap-2">
                Solicitar Cotação Agora <ArrowRight className="w-5 h-5 text-blue-900" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white/10 font-bold text-base">
              <a href={LCS_CONFIG.whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <Phone className="w-5 h-5" /> Atendimento via WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
