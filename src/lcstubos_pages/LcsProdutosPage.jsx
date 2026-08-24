import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Phone, Box, Layers, Settings, Square, Zap, Info } from 'lucide-react';
import { Button } from '../lcstubos_components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../lcstubos_components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../lcstubos_components/ui/tabs';
import { LCS_CONFIG } from '../lcstubos_services/base44Client';
import {
  lcsProductCategories,
  lcsTubosConducao,
  lcsTubosEstruturais,
  lcsChapasData,
  lcsPerfisData,
  lcsVigasData
} from '../lcstubos_data/lcsProductsData';

export function LcsProdutosPage() {
  const [activeTab, setActiveTab] = useState("todos");

  return (
    <div className="bg-white py-12 space-y-16">
      {/* Banner Top */}
      <section className="relative bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold uppercase">
            Catálogo Oficial LCS
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Nossos Produtos em Aço
          </h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Consulte nossa linha completa de tubos redondos, metalons, tubos de condução, chapas laminadas, perfis e vigas com garantia de procedência e especificações rigorosas.
          </p>
        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section: Tubos de Aço */}
        <section id="tubos" className="scroll-mt-24 space-y-8">
          <div className="border-b border-gray-200 pb-4">
            <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <Box className="w-8 h-8 text-blue-600" />
              Tubos de Aço Estruturais e Industriais
            </h2>
            <p className="text-gray-600 mt-2 text-base">
              Produzidos em conformidade com as normas NBR 6591 e NBR 8261 para aplicações industriais, serralherias e estruturas metálicas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {lcsTubosEstruturais.map((item) => (
              <Card key={item.value} className="overflow-hidden shadow-lg border-gray-200 hover:shadow-xl transition-shadow">
                <img src={item.imageUrl} alt={item.title} className="w-full h-52 object-cover" />
                <CardHeader>
                  <CardTitle className="text-xl text-gray-900">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
                  <div className="p-3 bg-blue-50 rounded-lg text-xs text-blue-900 font-medium space-y-1">
                    <div className="font-bold flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-blue-600" /> Vantagens:</div>
                    <div>{item.advantages}</div>
                  </div>
                  <Button asChild className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold">
                    <Link to="/Contato">Cotar este Produto</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Section: Tubos de Condução */}
        <section id="tubos-conducao" className="scroll-mt-24 space-y-8">
          <div className="border-b border-gray-200 pb-4">
            <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <Settings className="w-8 h-8 text-blue-600" />
              Tubos de Condução de Fluidos (Schedule e NBR 5580)
            </h2>
            <p className="text-gray-600 mt-2 text-base">
              Normas ASTM A-53 / A106, API 5L e NBR 5580, pretos e galvanizados, com e sem costura.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {lcsTubosConducao.map((item) => (
              <Card key={item.value} className="overflow-hidden shadow-lg border-gray-200 hover:shadow-xl transition-shadow">
                <img src={item.imageUrl} alt={item.title} className="w-full h-60 object-cover" />
                <CardHeader>
                  <CardTitle className="text-xl text-gray-900">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
                  <div className="p-3 bg-blue-50 rounded-lg text-xs text-blue-900 font-medium space-y-1">
                    <div className="font-bold flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-blue-600" /> Vantagens:</div>
                    <div>{item.advantages}</div>
                  </div>
                  <Button asChild className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold">
                    <Link to="/Contato">Cotar este Produto</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Section: Chapas de Aço */}
        <section id="chapas" className="scroll-mt-24 space-y-8">
          <div className="border-b border-gray-200 pb-4">
            <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <Layers className="w-8 h-8 text-blue-600" />
              Chapas de Aço
            </h2>
            <p className="text-gray-600 mt-2 text-base">
              Chapas laminadas a quente e a frio, chapas grossas para caldeiraria, chapas perfuradas e chapas piso xadrez antiderrapantes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {lcsChapasData.map((item) => (
              <Card key={item.value} className="overflow-hidden shadow-lg border-gray-200 hover:shadow-xl transition-shadow">
                <img src={item.imageUrl} alt={item.title} className="w-full h-52 object-cover" />
                <CardHeader>
                  <CardTitle className="text-xl text-gray-900">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
                  <div className="p-3 bg-blue-50 rounded-lg text-xs text-blue-900 font-medium space-y-1">
                    <div className="font-bold flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-blue-600" /> Vantagens:</div>
                    <div>{item.advantages}</div>
                  </div>
                  <Button asChild className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold">
                    <Link to="/Contato">Cotar este Produto</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Section: Perfis Estruturais */}
        <section id="perfis" className="scroll-mt-24 space-y-8">
          <div className="border-b border-gray-200 pb-4">
            <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <Square className="w-8 h-8 text-blue-600" />
              Perfis de Aço
            </h2>
            <p className="text-gray-600 mt-2 text-base">
              Perfis U simples e enrijecidos, perfis I, W e H para colunas e vigamentos de alta capacidade de carga.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {lcsPerfisData.map((item) => (
              <Card key={item.value} className="overflow-hidden shadow-lg border-gray-200 hover:shadow-xl transition-shadow flex flex-col justify-between">
                <div>
                  <img src={item.imageUrl} alt={item.title} className="w-full h-44 object-cover" />
                  <CardHeader>
                    <CardTitle className="text-lg text-gray-900">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-xs text-gray-600 leading-relaxed">{item.description}</p>
                  </CardContent>
                </div>
                <div className="p-6 pt-0">
                  <Button asChild size="sm" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold">
                    <Link to="/Contato">Solicitar Orçamento</Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Section: Vigas de Aço */}
        <section id="vigas" className="scroll-mt-24 space-y-8">
          <div className="border-b border-gray-200 pb-4">
            <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <Square className="w-8 h-8 text-blue-600" />
              Vigas de Aço Estruturais
            </h2>
            <p className="text-gray-600 mt-2 text-base">
              Vigas I, Vigas H e Vigas Estruturais Enrijecidas para pontes, galpões, mezaninos e edifícios.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {lcsVigasData.map((item) => (
              <Card key={item.value} className="overflow-hidden shadow-lg border-gray-200 hover:shadow-xl transition-shadow">
                <img src={item.imageUrl} alt={item.title} className="w-full h-52 object-cover" />
                <CardHeader>
                  <CardTitle className="text-xl text-gray-900">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
                  <div className="p-3 bg-blue-50 rounded-lg text-xs text-blue-900 font-medium space-y-1">
                    <div className="font-bold flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-blue-600" /> Vantagens:</div>
                    <div>{item.advantages}</div>
                  </div>
                  <Button asChild className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold">
                    <Link to="/Contato">Cotar este Produto</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Section: Linha Inox */}
        <section id="linha-inox" className="scroll-mt-24 space-y-8">
          <div className="border-b border-gray-200 pb-4">
            <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <Zap className="w-8 h-8 text-blue-600" />
              Linha Inox Especial
            </h2>
            <p className="text-gray-600 mt-2 text-base">
              Aço inoxidável austenítico e ferrítico (AISI 304, 316, 430) com altíssima resistência à oxidação.
            </p>
          </div>

          <Card className="overflow-hidden shadow-xl border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <img
                src="/lcstubos_assets/images/4ebd3f154_image.png"
                alt="Linha Inox LCS"
                className="w-full h-80 object-cover"
              />
              <div className="p-8 space-y-6">
                <h3 className="text-2xl font-bold text-gray-900">Soluções Completas em Aço Inox</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  O aço inoxidável é a melhor escolha para a indústria química, farmacêutica, alimentícia e hospitalar, além de projetos arquitetônicos refinados que exigem higiene e proteção contra corrosão severa.
                </p>
                <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-gray-700">
                  <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-blue-600" /> Tubos Redondos Inox</div>
                  <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-blue-600" /> Metalons Quadrados Inox</div>
                  <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-blue-600" /> Chapas Escovadas e Polidas</div>
                  <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-blue-600" /> Barras e Cantoneiras Inox</div>
                </div>
                <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white font-bold">
                  <Link to="/Contato">Solicitar Cotação para Linha Inox</Link>
                </Button>
              </div>
            </div>
          </Card>
        </section>

      </div>
    </div>
  );
}
