import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../lcstubos_components/ui/card';
import { lcsBlogPosts } from '../lcstubos_data/lcsBlogData';

export function LcsBlogPage() {
  return (
    <div className="bg-white py-12 space-y-16">
      {/* Banner */}
      <section className="relative bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold uppercase">
            Conteúdo Técnico & Notícias
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Blog da LCS Tubos e Chapas
          </h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Dicas técnicas, guias de materiais siderúrgicos e novidades sobre os processos de corte, conformação e conservação do aço.
          </p>
        </div>
      </section>

      {/* Blog Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {lcsBlogPosts.map((post) => (
            <Card key={post.id} className="overflow-hidden shadow-lg border-gray-200 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between">
              <div>
                <Link to={post.link}>
                  <img src={post.imageUrl} alt={post.title} className="w-full h-52 object-cover hover:scale-105 transition-transform duration-300" />
                </Link>
                <CardHeader className="space-y-2">
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-blue-600" /> {post.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-blue-600" /> {post.readTime}</span>
                  </div>
                  <CardTitle className="text-xl text-gray-900 hover:text-blue-600 transition-colors">
                    <Link to={post.link}>{post.title}</Link>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 leading-relaxed">{post.excerpt}</p>
                </CardContent>
              </div>
              <div className="p-6 pt-0">
                <Link to={post.link} className="inline-flex items-center text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors">
                  Ler Artigo Completo <ArrowRight className="ml-1.5 w-4 h-4" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
