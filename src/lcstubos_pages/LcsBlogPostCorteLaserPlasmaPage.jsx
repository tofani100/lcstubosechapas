import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { Button } from '../lcstubos_components/ui/button';

export function LcsBlogPostCorteLaserPlasmaPage() {
  return (
    <article className="min-h-screen bg-white pb-16">
      <section className="relative py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/Blog" className="inline-flex items-center text-sm text-gray-300 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Voltar ao Blog
          </Link>
          <div className="space-y-4">
            <span className="px-3 py-1 bg-orange-600/80 rounded-full text-xs font-semibold uppercase tracking-wider">
              Processos Industriais
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
              Corte a Laser vs. Corte a Plasma: Qual a Melhor Opção para Seu Projeto?
            </h1>
            <div className="flex items-center gap-6 text-sm text-gray-300 pt-2">
              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-blue-400" /> 28 de Fevereiro de 2024</span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-blue-400" /> 7 min de leitura</span>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="prose prose-lg max-w-none text-gray-700 space-y-6 leading-relaxed">
          <p className="text-xl text-gray-600 font-medium leading-relaxed">
            A escolha entre corte a laser e corte a plasma é uma das decisões mais comuns na transformação do aço. Cada processo possui pontos fortes específicos quanto a espessura, tolerância geométrica e custo por metro cortado.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 pt-4">Corte a Laser: Extrema Precisão e Detalhamento</h2>
          <p>
            O corte a laser utiliza um feixe de luz concentrado de altíssima densidade energética. É a tecnologia ideal para chapas finas a médias (geralmente até 25mm), produzindo bordas perfeitas, sem rebarbas e com tolerâncias milimétricas.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 pt-4">Corte a Plasma: Potência e Custo Otimizado em Chapas Grossas</h2>
          <p>
            O plasma utiliza um jato de gás ionizado em alta velocidade e temperatura extrema. É imbatível em velocidade e economia para o corte de chapas grossas (acima de 25mm até mais de 100mm), amplamente utilizado em caldeiraria e implementos agrícolas.
          </p>

          <div className="bg-gray-50 border border-gray-200 p-6 rounded-xl mt-8">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Tabela Comparativa Rápida</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-gray-700">
                <thead className="bg-gray-100 text-gray-900 font-semibold border-b">
                  <tr>
                    <th className="p-3">Característica</th>
                    <th className="p-3">Corte a Laser</th>
                    <th className="p-3">Corte a Plasma</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  <tr>
                    <td className="p-3 font-medium">Precisão</td>
                    <td className="p-3">Altíssima (±0.1 mm)</td>
                    <td className="p-3">Boa (±0.5 a 1.0 mm)</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium">Faixa Ideal de Espessura</td>
                    <td className="p-3">0,5 mm a 25 mm</td>
                    <td className="p-3">6 mm a 100+ mm</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium">Acabamento de Borda</td>
                    <td className="p-3">Liso, sem rebarbas</td>
                    <td className="p-3">Leve angulação em espessuras altas</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
