# LCS Tubos e Chapas - Web App (`lcstubosechapas.com.br`)

Aplicação web completa, original e responsiva da **LCS Tubos e Chapas**, configurada para deploy no **Firebase Hosting**, **Google Cloud Run** e **GitHub Actions**.

## 🚀 Tecnologias Utilizadas
- **React 18** + **Vite** (Build ultrarrápido)
- **Tailwind CSS** (Design system completo e responsivo)
- **React Router DOM v6** (Roteamento SPA)
- **Lucide React** (Ícones modernos)
- **Base44 SDK** (`@base44/sdk`)
- **Docker & Nginx** (Container para Cloud Run na porta 8080)
- **Firebase Hosting** (Deploy estático com rewrites para SPA)

## 📁 Estrutura Exclusiva do Projeto
```
src/
├── lcstubos_assets/        # Imagens e ativos originais em alta resolução
├── lcstubos_components/    # Layout, cabeçalho, rodapé, botão flutuante WhatsApp, UI
├── lcstubos_data/          # Catálogos de produtos, serviços, blog e dados de contato
├── lcstubos_pages/         # Todas as páginas do site
│   ├── LcsHomePage.jsx
│   ├── LcsProdutosPage.jsx
│   ├── LcsSobrePage.jsx
│   ├── LcsContatoPage.jsx
│   ├── LcsServicosPage.jsx
│   ├── LcsBlogPage.jsx
│   ├── LcsBlogPostGuiaAcoPage.jsx
│   ├── LcsBlogPostCorteLaserPlasmaPage.jsx
│   ├── LcsBlogPostProtecaoAcoPage.jsx
│   └── LcsNotFoundPage.jsx
├── lcstubos_services/      # Conexão Base44 SDK e configurações de domínio
├── App.jsx
├── index.css
└── main.jsx
```

## 🛠️ Comandos de Desenvolvimento
```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Gerar build de produção
npm run build

# Testar build localmente
npm run preview
```

## 🌐 Domínio e Deploy
- **Domínio Personalizado:** `lcstubosechapas.com.br`
- **Firebase:** `firebase.json` configurado com suporte a SPA.
- **Cloud Run:** `Dockerfile` otimizado com Nginx na porta `8080`.
