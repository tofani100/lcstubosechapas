import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, ShieldCheck, Paintbrush, Layers, Droplets } from 'lucide-react';
import { Button } from '../lcstubos_components/ui/button';

export function LcsBlogPostProtecaoAcoPage() {
  const methods = [
    { icon: Paintbrush, title: "1. Pintura Protetora", desc: "A aplicação de tintas específicas (epóxi, poliuretano) cria uma barreira física entre o aço e os agentes corrosivos. É essencial preparar a superfície via jateamento antes da pintura." },
    { icon: Layers, title: "2. Galvanização a Fogo", desc: "Consiste em revestir o aço com uma camada de zinco por imersão a quente. O zinco protege o metal base mesmo que haja pequenos danos mecânicos na superfície." },
    { icon: ShieldCheck, title: "3. Sistema Duplex (Galvanização + Pintura)", desc: "A união dos dois métodos oferece proteção extrema contra corrosão química e desgaste mecânico em atmosferas marinhas e industriais pesadas." },
    { icon: Layers, title: "4. Escolha de Ligas Resistentes", desc: "A utilização de aço inoxidável ou ligas tipo corten minimiza o risco de oxidação precoce." },
    { icon: Droplets, title: "5. Drenagem e Manutenção Periódica", desc: "Evitar o acúmulo de água estagnada e resíduos químicos garante a longevidade da estrutura de aço por décadas." }
  ];

  return (
    <article className="min-h-screen bg-white pb-16">
      <section className="relative py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/Blog" className="inline-flex items-center text-sm text-gray-300 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Voltar ao Blog
          </Link>
          <div className="space-y-4">
            <span className="px-3 py-1 bg-green-600/80 rounded-full text-xs font-semibold uppercase tracking-wider">
              Manutenção & Vida Útil
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
              Como Proteger Chapas de Aço Contra Corrosão
            </h1>
            <div className="flex items-center gap-6 text-sm text-gray-300 pt-2">
              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-blue-400" /> 10 de Fevereiro de 2024</span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-blue-400" /> 4 min de leitura</span>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-8">
        <p className="text-xl text-gray-600 font-medium leading-relaxed">
          A corrosão é o maior desafio para a integridade de estruturas metálicas e chapas de aço. Conheça as 5 abordagens essenciais para maximizar a vida útil de seus produtos siderúrgicos.
        </p>

        <div className="space-y-6">
          {methods.map((m, idx) => {
            const Icon = m.icon;
            return (
              <div key={idx} className="p-6 rounded-xl bg-gray-50 border border-gray-100 space-y-2">
                <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <Icon className="w-5 h-5 text-blue-600" /> {m.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">{m.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </article>
  );
}
