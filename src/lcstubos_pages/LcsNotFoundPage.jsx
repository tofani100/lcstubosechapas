import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../lcstubos_components/ui/button';

export function LcsNotFoundPage() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center py-20 px-4">
      <div className="text-center space-y-6 max-w-md">
        <h1 className="text-8xl font-black text-gray-200">404</h1>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-gray-900">Página Não Encontrada</h2>
          <p className="text-gray-600 text-sm">
            O endereço que você tentou acessar não existe ou foi alterado.
          </p>
        </div>
        <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold">
          <Link to="/" className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> Voltar para o Início
          </Link>
        </Button>
      </div>
    </div>
  );
}
