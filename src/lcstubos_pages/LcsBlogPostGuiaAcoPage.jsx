import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, User, Share2 } from 'lucide-react';
import { Button } from '../lcstubos_components/ui/button';

export function LcsBlogPostGuiaAcoPage() {
  return (
    <article className="min-h-screen bg-white pb-16">
      {/* Post Header */}
      <section className="relative py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/Blog" className="inline-flex items-center text-sm text-gray-300 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Voltar ao Blog
          </Link>
          <div className="space-y-4">
            <span className="px-3 py-1 bg-blue-600/80 rounded-full text-xs font-semibold uppercase tracking-wider">
              Guia Técnico
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
              Guia Completo dos Tipos de Aço e Suas Aplicações Industriais
            </h1>
            <div className="flex items-center gap-6 text-sm text-gray-300 pt-2">
              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-blue-400" /> 15 de Março de 2024</span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-blue-400" /> 5 min de leitura</span>
            </div>
          </div>
        </div>
      </section>

      {/* Post Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="prose prose-lg max-w-none text-gray-700 space-y-6 leading-relaxed">
          <p className="text-xl text-gray-600 font-medium leading-relaxed">
            O aço é o elemento fundamental do desenvolvimento industrial moderno. Conhecer a fundo as características mecânicas e químicas de cada categoria permite tomar decisões precisas que equilibram resistência, custo e durabilidade.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 pt-4">1. Aço Carbono: O Pilar da Construção e da Indústria</h2>
          <p>
            O aço carbono é composto principalmente de ferro e teores controlados de carbono. Conforme a porcentagem de carbono, ele é classificado em:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Baixo Carbono (até 0,30% C):</strong> Alta ductilidade, excelente soldabilidade e facilidade de conformação. É a base para tubos industriais (NBR 6591) e chapas finas a frio e a quente.</li>
            <li><strong>Médio Carbono (0,30% a 0,60% C):</strong> Maior resistência mecânica e dureza, indicado para eixos, engrenagens e peças estruturais.</li>
            <li><strong>Alto Carbono (acima de 0,60% C):</strong> Altíssima dureza e resistência ao desgaste, utilizado em molas e ferramentas de corte.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 pt-4">2. Aços Estruturais e Normas Aplicadas</h2>
          <p>
            Na construção civil e de grandes maquinários, destacam-se aços como o <strong>ASTM A36</strong> e <strong>ASTM A572 Grau 50</strong>. Eles oferecem limite de escoamento garantido e excelente soldabilidade para vigas W, perfis estruturais e chapas grossas.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 pt-4">3. Aço Inoxidável: Resistência Máxima à Corrosão</h2>
          <p>
            Com teor mínimo de 10,5% de cromo, os aços inoxidáveis criam uma camada passiva de óxido de cromo que impede a oxidação, sendo vitais para ambientes alimentícios, químicos e marítimos.
          </p>

          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-xl mt-8">
            <h3 className="text-lg font-bold text-blue-900 mb-2">Precisa de Ajuda na Escolha do Material?</h3>
            <p className="text-sm text-blue-800 mb-4">
              Nossa equipe técnica analisa a especificação do seu projeto para indicar o aço ideal com o melhor custo-benefício.
            </p>
            <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white font-semibold">
              <Link to="/Contato">Falar com um Especialista</Link>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
