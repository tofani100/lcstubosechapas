import React from 'react';
import { Link } from 'react-router-dom';
import { Scissors, ArrowUpDown, Orbit, Flame, Paintbrush, Wrench, ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from '../lcstubos_components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../lcstubos_components/ui/card';
import { lcsServicesData } from '../lcstubos_data/lcsServicesData';

export function LcsServicosPage() {
  const iconMap = {
    corte: Scissors,
    dobra: ArrowUpDown,
    calandragem: Orbit,
    "oxicorte-plasma": Flame,
    "jato-pintura": Paintbrush,
    "solda-montagem": Wrench
  };

  return (
    <div className="bg-white py-12 space-y-16">
      {/* Banner */}
      <section className="relative bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold uppercase">
            Beneficiamento e Soluções Industriais
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Nossos Serviços
          </h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Oferecemos processos completos de corte, dobra, calandragem e conformação de aço para entregar o material exatamente sob a medida do seu projeto.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {lcsServicesData.map((serv) => {
            const Icon = iconMap[serv.id] || Scissors;
            return (
              <Card key={serv.id} className="overflow-hidden shadow-lg border-gray-200 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="relative h-52 overflow-hidden">
                    <img src={serv.imageUrl} alt={serv.title} className="w-full h-full object-cover" />
                    <div className="absolute top-4 right-4 w-10 h-10 rounded-lg bg-blue-600 text-white flex items-center justify-center shadow-md">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-2xl text-gray-900">{serv.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-gray-600 leading-relaxed">{serv.description}</p>
                  </CardContent>
                </div>
                <div className="p-6 pt-0">
                  <Button asChild className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold">
                    <Link to="/Contato" className="flex items-center justify-center gap-2">
                      Solicitar este Serviço <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
