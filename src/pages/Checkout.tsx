import React, { useState, useEffect } from 'react';
import HotmartCheckout from '../components/HotmartCheckout';

const Checkout: React.FC = () => {
  const [config, setConfig] = useState({
    productId: '',
    productName: 'Produto Teste',
    price: 97.00
  });

  useEffect(() => {
    // Carregar configurações salvas
    const savedConfig = localStorage.getItem('hotmartConfig');
    if (savedConfig) {
      const parsedConfig = JSON.parse(savedConfig);
      setConfig({
        productId: parsedConfig.productId || '',
        productName: parsedConfig.productName || 'Produto Teste',
        price: parsedConfig.price || 97.00
      });
    }
  }, []);

  const handleSuccess = (data: any) => {
    console.log('Compra realizada com sucesso:', data);
    alert('Compra realizada com sucesso!');
  };

  const handleError = (error: any) => {
    console.error('Erro na compra:', error);
    alert('Erro na compra. Verifique o console para mais detalhes.');
  };

  return (
    <div className="container mx-auto px-4">
      {/* Page Header */}
      <div className="text-center py-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Teste de Checkout Hotmart
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Teste o processo de checkout e pagamento
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Product Info */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Informações do Produto
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="font-medium text-gray-700 dark:text-gray-300">ID do Produto:</span>
                <span className="text-gray-900 dark:text-white">{config.productId || 'Não configurado'}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-gray-700 dark:text-gray-300">Nome:</span>
                <span className="text-gray-900 dark:text-white">{config.productName}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-gray-700 dark:text-gray-300">Preço:</span>
                <span className="text-gray-900 dark:text-white">R$ {config.price.toFixed(2)}</span>
              </div>
            </div>
            
            {!config.productId && (
              <div className="mt-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-md">
                <p className="text-yellow-800 dark:text-yellow-200 text-sm">
                  ⚠️ Configure o ID do produto nas configurações para testar o checkout real.
                </p>
              </div>
            )}
          </div>

          {/* Tips */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Dicas para Teste
            </h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li className="flex items-start">
                <span className="mr-2">•</span>
                Use dados de teste para evitar cobranças reais
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                Teste diferentes métodos de pagamento
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                Verifique se os webhooks estão sendo recebidos
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                Monitore o console para logs detalhados
              </li>
            </ul>
          </div>
        </div>

        {/* Checkout Component */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Checkout Hotmart
            </h2>
            <HotmartCheckout
              productId={config.productId || 'demo-product'}
              productName={config.productName}
              price={config.price}
              onSuccess={handleSuccess}
              onError={handleError}
            />
          </div>
        </div>
      </div>

      {/* Test Scenarios */}
      <div className="mt-8">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
          Cenários de Teste
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              Compra Aprovada
            </h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Teste o fluxo completo de uma compra bem-sucedida
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              Compra Cancelada
            </h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Teste o comportamento quando o usuário cancela
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              Erro de Pagamento
            </h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Teste cenários de erro e falha no pagamento
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              Assinatura
            </h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Teste produtos com assinatura recorrente
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
