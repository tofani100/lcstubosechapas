import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2, Clock } from 'lucide-react';
import { Button } from '../lcstubos_components/ui/button';
import { Input } from '../lcstubos_components/ui/input';
import { Textarea } from '../lcstubos_components/ui/textarea';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../lcstubos_components/ui/card';
import { LCS_CONFIG } from '../lcstubos_services/base44Client';

export function LcsContatoPage() {
  const [formData, setFormData] = useState({
    nome: '',
    empresa: '',
    email: '',
    telefone: '',
    mensagem: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simula envio e formata WhatsApp direto se preferir
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      // Redireciona com mensagem pré-formatada para o WhatsApp da LCS
      const msg = encodeURIComponent(`Olá! Solicitação de Orçamento via Site:\n\nNome: ${formData.nome}\nEmpresa: ${formData.empresa}\nE-mail: ${formData.email}\nTelefone: ${formData.telefone}\n\nMensagem:\n${formData.mensagem}`);
      window.open(`https://wa.me/${LCS_CONFIG.phoneRaw}?text=${msg}`, '_blank');
      setFormData({ nome: '', empresa: '', email: '', telefone: '', mensagem: '' });
    }, 600);
  };

  return (
    <div className="bg-white py-12 space-y-16">
      {/* Banner */}
      <section className="relative bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold uppercase">
            Atendimento Rápido
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Fale Conosco e Solicite Seu Orçamento
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Preencha o formulário abaixo ou entre em contato pelos nossos canais diretos para obter cotações personalizadas.
          </p>
        </div>
      </section>

      {/* Main Form & Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Contact Info Col */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Canais de Atendimento</h2>
              <p className="text-gray-600 mt-2 text-sm leading-relaxed">
                Nossa equipe comercial está pronta para atender solicitações de orçamentos, dúvidas técnicas e pedidos para entrega em todo o território nacional.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4 p-5 rounded-xl bg-gray-50 border border-gray-100">
                <div className="w-10 h-10 rounded-lg bg-blue-600 text-white flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">WhatsApp Comercial</div>
                  <a href={LCS_CONFIG.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-base font-bold text-gray-900 hover:text-blue-600 transition-colors">
                    {LCS_CONFIG.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-xl bg-gray-50 border border-gray-100">
                <div className="w-10 h-10 rounded-lg bg-blue-600 text-white flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Telefone Fixo</div>
                  <a href="tel:1639480505" className="text-base font-bold text-gray-900 hover:text-blue-600 transition-colors">
                    {LCS_CONFIG.phoneLandline}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-xl bg-gray-50 border border-gray-100">
                <div className="w-10 h-10 rounded-lg bg-blue-600 text-white flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">E-mail Comercial</div>
                  <a href={`mailto:${LCS_CONFIG.email}`} className="text-base font-bold text-gray-900 hover:text-blue-600 transition-colors">
                    {LCS_CONFIG.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-xl bg-gray-50 border border-gray-100">
                <div className="w-10 h-10 rounded-lg bg-blue-600 text-white flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Horário de Atendimento</div>
                  <div className="text-sm font-semibold text-gray-900">Segunda a Sexta: 07h30 às 17h30</div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Col */}
          <div className="lg:col-span-7">
            <Card className="shadow-xl border-gray-200/80">
              <CardHeader className="space-y-1">
                <CardTitle className="text-2xl text-gray-900">Solicite sua Cotação</CardTitle>
                <CardDescription>
                  Informe os produtos e quantidades desejadas. Retornaremos rapidamente.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {submitted ? (
                  <div className="p-8 text-center space-y-4 bg-green-50 rounded-xl border border-green-200">
                    <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto" />
                    <h3 className="text-xl font-bold text-green-900">Solicitação Iniciada com Sucesso!</h3>
                    <p className="text-sm text-green-700">
                      Sua mensagem foi redirecionada para nosso atendimento via WhatsApp. Caso a janela não tenha aberto, entre em contato diretamente pelo número {LCS_CONFIG.phoneDisplay}.
                    </p>
                    <Button onClick={() => setSubmitted(false)} variant="outline" className="mt-4">
                      Enviar Outra Mensagem
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700">Seu Nome *</label>
                        <Input
                          name="nome"
                          value={formData.nome}
                          onChange={handleChange}
                          placeholder="Ex: João da Silva"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700">Nome da Empresa</label>
                        <Input
                          name="empresa"
                          value={formData.empresa}
                          onChange={handleChange}
                          placeholder="Ex: Indústria Metalúrgica Ltda"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700">E-mail *</label>
                        <Input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="seuemail@empresa.com.br"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700">Telefone / WhatsApp *</label>
                        <Input
                          name="telefone"
                          value={formData.telefone}
                          onChange={handleChange}
                          placeholder="(16) 99999-9999"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700">Descrição do Pedido / Mensagem *</label>
                      <Textarea
                        name="mensagem"
                        rows={4}
                        value={formData.mensagem}
                        onChange={handleChange}
                        placeholder="Descreva os produtos, medidas (espessura, diâmetro, comprimento), quantidades e localidade de entrega..."
                        required
                      />
                    </div>

                    <Button type="submit" disabled={loading} size="lg" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-base shadow-md">
                      {loading ? "Enviando..." : (
                        <span className="flex items-center justify-center gap-2">
                          Enviar Solicitação de Orçamento <Send className="w-4 h-4" />
                        </span>
                      )}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </div>
  );
}
