import { createClient } from '@base44/sdk';

export const base44 = createClient({
  appId: "68d5f8d4fb7afac99ea6bab6",
  headers: {
    "api_key": "35eea69a62bb4c189692972f8f74851b"
  }
});

export const LCS_CONFIG = {
  appId: "68d5f8d4fb7afac99ea6bab6",
  apiKey: "35eea69a62bb4c189692972f8f74851b",
  domain: "lcstubosechapas.com.br",
  siteUrl: "https://lcstubosechapas.com.br",
  companyName: "LCS Tubos e Chapas",
  phoneDisplay: "(16) 99307-4061",
  phoneLandline: "(16) 3948-0505",
  phoneRaw: "5516993074061",
  email: "vendas@lcstubos.com.br",
  whatsappUrl: "https://wa.me/5516993074061?text=Ol%C3%A1!%20Venho%20atrav%C3%A9s%20do%20site%20www.lcstubosechapas.com.br%20e%20gostaria%20de%20ter%20maiores%20informa%C3%A7%C3%B5es.",
  logoUrl: "/lcstubos_assets/images/421a70a8a_LogoLCS.png",
  logoWhiteUrl: "/lcstubos_assets/images/57d744073_logoFundotransparenteFonteBranca.png"
};
