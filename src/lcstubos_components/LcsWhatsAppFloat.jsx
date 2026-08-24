import React from 'react';
import { LCS_CONFIG } from '../lcstubos_services/base44Client';

export function LcsWhatsAppFloat() {
  return (
    <aside aria-label="Atendimento via WhatsApp" className="fixed bottom-6 right-6 z-50">
      <a
        href={LCS_CONFIG.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-center w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-4 focus:ring-green-300 animate-bounce"
        aria-label="Fale conosco pelo WhatsApp"
      >
        <svg
          className="w-8 h-8 fill-current"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.54 1.777.818 2.784.818 3.18 0 5.767-2.587 5.767-5.766.001-3.182-2.585-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.312.045-.634.056-1.921-.497-1.579-.678-2.6-2.28-2.68-2.385-.078-.107-.638-.853-.638-1.626 0-.77.404-1.15.549-1.306.144-.155.312-.192.417-.192.103 0 .207.002.298.006.096.004.225-.036.35.268.13.315.442 1.082.481 1.161.04.079.066.172.013.277-.053.104-.08.169-.158.261-.078.093-.165.207-.235.279-.08.082-.163.171-.07.33.092.158.411.677.882 1.096.607.541 1.118.708 1.277.787.159.08.252.067.345-.04.093-.107.401-.466.507-.625.107-.159.213-.133.36-.079.147.053.931.439 1.091.519.159.08.265.12.305.187.04.066.04.385-.104.79zM12 2C6.477 2 2 6.477 2 12c0 1.891.523 3.662 1.434 5.176L2 22l4.981-1.309A9.957 9.957 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18c-1.708 0-3.292-.51-4.618-1.385l-.33-.22-2.964.778.791-2.893-.241-.384A7.95 7.95 0 014 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8z" />
        </svg>
      </a>
    </aside>
  );
}
