import React, { useEffect, useState } from 'react';

interface HotmartCheckoutProps {
  productId: string;
  productName: string;
  price: number;
  onSuccess?: (data: any) => void;
  onError?: (error: any) => void;
}

const HotmartCheckout: React.FC<HotmartCheckoutProps> = ({
  productId,
  productName,
  price,
  onSuccess,
  onError
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [checkoutUrl, setCheckoutUrl] = useState('');

  useEffect(() => {
    // Carregar o script do Hotmart conforme documentação oficial
    const script = document.createElement('script');
    script.src = 'https://static.hotmart.com/checkout/widget.min.js';
    script.async = true;
    script.onload = () => {
      console.log('Hotmart checkout widget carregado');
    };
    document.head.appendChild(script);

    return () => {
      // Limpar o script quando o componente for desmontado
      const existingScript = document.querySelector('script[src="https://static.hotmart.com/checkout/widget.min.js"]');
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
    };
  }, []);

  const handleCheckout = () => {
    setIsLoading(true);
    
    // URL do checkout conforme documentação oficial do Hotmart
    // Formato: https://pay.hotmart.com/{PRODUCT_ID}?off={PRODUCT_ID}
    const checkoutUrl = `https://pay.hotmart.com/${productId}?off=${productId}`;
    setCheckoutUrl(checkoutUrl);
    
    // Abrir o checkout em uma nova janela
    window.open(checkoutUrl, '_blank', 'width=800,height=600');
    
    setIsLoading(false);
  };

  const handleDirectCheckout = () => {
    setIsLoading(true);
    
    // Redirecionamento direto para o checkout
    const checkoutUrl = `https://pay.hotmart.com/${productId}?off=${productId}`;
    window.location.href = checkoutUrl;
  };

  const handleWidgetCheckout = () => {
    setIsLoading(true);
    
    // Usar o widget do Hotmart conforme documentação
    if (window.HotmartCheckout) {
      window.HotmartCheckout.show({
        productId: productId,
        successUrl: window.location.origin + '/success',
        errorUrl: window.location.origin + '/error',
        onSuccess: (data: any) => {
          console.log('Compra realizada com sucesso:', data);
          onSuccess?.(data);
        },
        onError: (error: any) => {
          console.error('Erro na compra:', error);
          onError?.(error);
        }
      });
    } else {
      console.error('Widget do Hotmart não carregado');
      // Fallback para checkout direto
      handleDirectCheckout();
    }
    
    setIsLoading(false);
  };

  return (
    <div className="space-y-6">
      {/* Product Info */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          {productName}
        </h3>
        <p className="text-3xl font-bold text-green-600 dark:text-green-400">
          R$ {price.toFixed(2)}
        </p>
      </div>
      
      {/* Checkout Buttons */}
      <div className="space-y-3">
        <button 
          onClick={handleWidgetCheckout}
          disabled={isLoading}
          className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-medium py-3 px-4 rounded-md transition-colors"
        >
          {isLoading ? 'Carregando...' : '🛒 Comprar (Widget - Recomendado)'}
        </button>
        
        <button 
          onClick={handleCheckout}
          disabled={isLoading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-3 px-4 rounded-md transition-colors"
        >
          {isLoading ? 'Carregando...' : '🪟 Comprar (Popup)'}
        </button>
        
        <button 
          onClick={handleDirectCheckout}
          disabled={isLoading}
          className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white font-medium py-3 px-4 rounded-md transition-colors"
        >
          {isLoading ? 'Carregando...' : '➡️ Comprar (Direto)'}
        </button>
      </div>

      {/* Checkout URL */}
      {checkoutUrl && (
        <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            URL do Checkout:
          </p>
          <a 
            href={checkoutUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm break-all"
          >
            {checkoutUrl}
          </a>
        </div>
      )}

      {/* Checkout Info */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
        <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
          ℹ️ Informações sobre o Checkout:
        </h4>
        <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
          <li className="flex items-start">
            <span className="font-semibold text-green-600 dark:text-green-400 mr-2">Widget:</span>
            <span>Usa o widget oficial do Hotmart (recomendado)</span>
          </li>
          <li className="flex items-start">
            <span className="font-semibold text-blue-600 dark:text-blue-400 mr-2">Popup:</span>
            <span>Abre em nova janela</span>
          </li>
          <li className="flex items-start">
            <span className="font-semibold text-purple-600 dark:text-purple-400 mr-2">Direto:</span>
            <span>Redireciona para a página de pagamento</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

// Declaração global para o widget do Hotmart
declare global {
  interface Window {
    HotmartCheckout?: {
      show: (config: {
        productId: string;
        successUrl: string;
        errorUrl: string;
        onSuccess?: (data: any) => void;
        onError?: (error: any) => void;
      }) => void;
    };
  }
}

export default HotmartCheckout;
