import React from 'react';
import HotmartWebhook from '../components/HotmartWebhook';

const Webhooks: React.FC = () => {
  return (
    <div className="container mx-auto px-4">
      {/* Page Header */}
      <div className="text-center py-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Teste de Webhooks Hotmart
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Monitore e teste webhooks em tempo real
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Webhook Info */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Como Funcionam os Webhooks
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Webhooks são notificações em tempo real enviadas pelo Hotmart quando 
              eventos específicos ocorrem, como compras aprovadas, cancelamentos, etc.
            </p>
            
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Tipos de Webhook
              </h3>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                <li className="flex items-start">
                  <span className="font-semibold text-blue-600 dark:text-blue-400 mr-2">PURCHASE_APPROVED:</span>
                  <span>Compra aprovada</span>
                </li>
                <li className="flex items-start">
                  <span className="font-semibold text-red-600 dark:text-red-400 mr-2">PURCHASE_CANCELLED:</span>
                  <span>Compra cancelada</span>
                </li>
                <li className="flex items-start">
                  <span className="font-semibold text-orange-600 dark:text-orange-400 mr-2">SUBSCRIPTION_CANCELLED:</span>
                  <span>Assinatura cancelada</span>
                </li>
                <li className="flex items-start">
                  <span className="font-semibold text-purple-600 dark:text-purple-400 mr-2">REFUND_REQUESTED:</span>
                  <span>Reembolso solicitado</span>
                </li>
                <li className="flex items-start">
                  <span className="font-semibold text-green-600 dark:text-green-400 mr-2">SUBSCRIPTION_ACTIVATED:</span>
                  <span>Assinatura ativada</span>
                </li>
                <li className="flex items-start">
                  <span className="font-semibold text-indigo-600 dark:text-indigo-400 mr-2">SUBSCRIPTION_RENEWED:</span>
                  <span>Assinatura renovada</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Setup Steps */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Configuração de Webhooks
            </h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mr-3">
                  <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm">1</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">Configure a URL</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Defina a URL do webhook nas configurações do Hotmart</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mr-3">
                  <span className="text-green-600 dark:text-green-400 font-semibold text-sm">2</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">Teste a Conexão</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Use os botões de simulação para testar diferentes eventos</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mr-3">
                  <span className="text-purple-600 dark:text-purple-400 font-semibold text-sm">3</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">Monitore Eventos</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Observe os eventos recebidos em tempo real</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center mr-3">
                  <span className="text-orange-600 dark:text-orange-400 font-semibold text-sm">4</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">Implemente a Lógica</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Desenvolva a lógica de negócio baseada nos eventos</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Webhook Component */}
        <div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Monitor de Webhooks
            </h2>
            <HotmartWebhook />
          </div>
        </div>
      </div>

      {/* Examples */}
      <div className="mt-8">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
          Exemplos de Payload
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Compra Aprovada
            </h4>
            <pre className="bg-gray-50 dark:bg-gray-900 rounded-md p-4 text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
{`{
  "event": "PURCHASE_APPROVED",
  "data": {
    "product": {
      "id": "12345",
      "name": "Produto Teste"
    },
    "buyer": {
      "email": "comprador@exemplo.com",
      "name": "João Silva"
    },
    "payment": {
      "status": "approved",
      "amount": 97.00,
      "currency": "BRL"
    }
  }
}`}
            </pre>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Assinatura Cancelada
            </h4>
            <pre className="bg-gray-50 dark:bg-gray-900 rounded-md p-4 text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
{`{
  "event": "SUBSCRIPTION_CANCELLED",
  "data": {
    "subscription": {
      "id": "sub_123",
      "status": "cancelled",
      "cancel_reason": "user_request"
    },
    "buyer": {
      "email": "assinante@exemplo.com"
    }
  }
}`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Webhooks;
