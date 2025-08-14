import React, { useState, useEffect } from 'react';

interface WebhookEvent {
  id: string;
  event: string;
  data: any;
  timestamp: string;
}

// Tipos de eventos conforme documentação oficial do Hotmart
const WEBHOOK_EVENTS = {
  PURCHASE_APPROVED: 'PURCHASE_APPROVED',
  PURCHASE_CANCELLED: 'PURCHASE_CANCELLED',
  SUBSCRIPTION_ACTIVATED: 'SUBSCRIPTION_ACTIVATED',
  SUBSCRIPTION_CANCELLED: 'SUBSCRIPTION_CANCELLED',
  SUBSCRIPTION_RENEWED: 'SUBSCRIPTION_RENEWED',
  REFUND_REQUESTED: 'REFUND_REQUESTED',
  REFUND_APPROVED: 'REFUND_APPROVED',
  REFUND_DENIED: 'REFUND_DENIED',
  SUBSCRIPTION_PAYMENT_FAILED: 'SUBSCRIPTION_PAYMENT_FAILED',
  SUBSCRIPTION_PAYMENT_RECOVERED: 'SUBSCRIPTION_PAYMENT_RECOVERED'
};

const HotmartWebhook: React.FC = () => {
  const [webhookEvents, setWebhookEvents] = useState<WebhookEvent[]>([]);
  const [isListening, setIsListening] = useState(false);

  useEffect(() => {
    // Simular recebimento de webhooks
    const handleWebhook = (event: MessageEvent) => {
      if (event.origin === 'https://pay.hotmart.com' || event.origin === window.location.origin) {
        try {
          const webhookData = event.data;
          const newEvent: WebhookEvent = {
            id: Date.now().toString(),
            event: webhookData.event || 'unknown',
            data: webhookData,
            timestamp: new Date().toISOString()
          };
          
          setWebhookEvents(prev => [newEvent, ...prev]);
        } catch (error) {
          console.error('Erro ao processar webhook:', error);
        }
      }
    };

    if (isListening) {
      window.addEventListener('message', handleWebhook);
    }

    return () => {
      window.removeEventListener('message', handleWebhook);
    };
  }, [isListening]);

  const toggleListening = () => {
    setIsListening(!isListening);
  };

  const clearEvents = () => {
    setWebhookEvents([]);
  };

  const simulateWebhook = (eventType: string) => {
    // Payloads conforme documentação oficial do Hotmart
    const webhookPayloads: { [key: string]: any } = {
      [WEBHOOK_EVENTS.PURCHASE_APPROVED]: {
        event: WEBHOOK_EVENTS.PURCHASE_APPROVED,
        data: {
          product: {
            id: '12345',
            name: 'Produto Teste',
            price: 97.00,
            currency: 'BRL'
          },
          buyer: {
            email: 'comprador@exemplo.com',
            name: 'João Silva',
            document: '123.456.789-00'
          },
          payment: {
            status: 'approved',
            amount: 97.00,
            currency: 'BRL',
            payment_type: 'credit_card',
            installments: 1
          },
          purchase: {
            id: 'purchase_123',
            status: 'approved',
            created_at: new Date().toISOString()
          }
        }
      },
      [WEBHOOK_EVENTS.SUBSCRIPTION_ACTIVATED]: {
        event: WEBHOOK_EVENTS.SUBSCRIPTION_ACTIVATED,
        data: {
          subscription: {
            id: 'sub_123',
            status: 'active',
            plan: {
              id: 'plan_123',
              name: 'Plano Mensal',
              price: 29.90,
              currency: 'BRL',
              interval: 'month'
            },
            next_payment: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
          },
          buyer: {
            email: 'assinante@exemplo.com',
            name: 'Maria Santos'
          }
        }
      },
      [WEBHOOK_EVENTS.SUBSCRIPTION_CANCELLED]: {
        event: WEBHOOK_EVENTS.SUBSCRIPTION_CANCELLED,
        data: {
          subscription: {
            id: 'sub_123',
            status: 'cancelled',
            cancel_reason: 'user_request',
            cancelled_at: new Date().toISOString()
          },
          buyer: {
            email: 'assinante@exemplo.com',
            name: 'Maria Santos'
          }
        }
      },
      [WEBHOOK_EVENTS.REFUND_REQUESTED]: {
        event: WEBHOOK_EVENTS.REFUND_REQUESTED,
        data: {
          refund: {
            id: 'refund_123',
            status: 'pending',
            amount: 97.00,
            currency: 'BRL',
            reason: 'customer_request'
          },
          purchase: {
            id: 'purchase_123',
            product_id: '12345'
          },
          buyer: {
            email: 'comprador@exemplo.com',
            name: 'João Silva'
          }
        }
      }
    };

    const mockWebhook = webhookPayloads[eventType] || {
      event: eventType,
      data: {
        message: 'Evento não implementado'
      }
    };

    const newEvent: WebhookEvent = {
      id: Date.now().toString(),
      event: eventType,
      data: mockWebhook,
      timestamp: new Date().toISOString()
    };

    setWebhookEvents(prev => [newEvent, ...prev]);
  };

  return (
    <div className="space-y-6">
      {/* Webhook Info */}
      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
        <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-3">
          📋 Eventos Suportados pela Documentação Oficial:
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-blue-800 dark:text-blue-200">
          <div className="flex items-start">
            <span className="font-semibold text-green-600 dark:text-green-400 mr-2">PURCHASE_APPROVED:</span>
            <span>Compra aprovada</span>
          </div>
          <div className="flex items-start">
            <span className="font-semibold text-red-600 dark:text-red-400 mr-2">PURCHASE_CANCELLED:</span>
            <span>Compra cancelada</span>
          </div>
          <div className="flex items-start">
            <span className="font-semibold text-green-600 dark:text-green-400 mr-2">SUBSCRIPTION_ACTIVATED:</span>
            <span>Assinatura ativada</span>
          </div>
          <div className="flex items-start">
            <span className="font-semibold text-orange-600 dark:text-orange-400 mr-2">SUBSCRIPTION_CANCELLED:</span>
            <span>Assinatura cancelada</span>
          </div>
          <div className="flex items-start">
            <span className="font-semibold text-blue-600 dark:text-blue-400 mr-2">SUBSCRIPTION_RENEWED:</span>
            <span>Assinatura renovada</span>
          </div>
          <div className="flex items-start">
            <span className="font-semibold text-purple-600 dark:text-purple-400 mr-2">REFUND_REQUESTED:</span>
            <span>Reembolso solicitado</span>
          </div>
          <div className="flex items-start">
            <span className="font-semibold text-green-600 dark:text-green-400 mr-2">REFUND_APPROVED:</span>
            <span>Reembolso aprovado</span>
          </div>
          <div className="flex items-start">
            <span className="font-semibold text-red-600 dark:text-red-400 mr-2">REFUND_DENIED:</span>
            <span>Reembolso negado</span>
          </div>
          <div className="flex items-start">
            <span className="font-semibold text-red-600 dark:text-red-400 mr-2">SUBSCRIPTION_PAYMENT_FAILED:</span>
            <span>Falha no pagamento da assinatura</span>
          </div>
          <div className="flex items-start">
            <span className="font-semibold text-green-600 dark:text-green-400 mr-2">SUBSCRIPTION_PAYMENT_RECOVERED:</span>
            <span>Pagamento da assinatura recuperado</span>
          </div>
        </div>
      </div>
      
      {/* Webhook Controls */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button 
          onClick={toggleListening}
          className={`font-medium py-2 px-4 rounded-md transition-colors ${
            isListening 
              ? 'bg-red-600 hover:bg-red-700 text-white' 
              : 'bg-green-600 hover:bg-green-700 text-white'
          }`}
        >
          {isListening ? '🔴 Parar de Escutar' : '🟢 Iniciar Escuta'}
        </button>
        
        <button 
          onClick={clearEvents} 
          className="bg-gray-600 hover:bg-gray-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
        >
          🗑️ Limpar Eventos
        </button>
      </div>

      {/* Webhook Simulation */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
        <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
          🎯 Simular Webhooks (Conforme Documentação):
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <button 
            onClick={() => simulateWebhook(WEBHOOK_EVENTS.PURCHASE_APPROVED)}
            className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-3 rounded-md transition-colors text-sm"
          >
            ✅ Compra Aprovada
          </button>
          <button 
            onClick={() => simulateWebhook(WEBHOOK_EVENTS.SUBSCRIPTION_ACTIVATED)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-3 rounded-md transition-colors text-sm"
          >
            🔄 Assinatura Ativada
          </button>
          <button 
            onClick={() => simulateWebhook(WEBHOOK_EVENTS.SUBSCRIPTION_CANCELLED)}
            className="bg-orange-600 hover:bg-orange-700 text-white font-medium py-2 px-3 rounded-md transition-colors text-sm"
          >
            ❌ Assinatura Cancelada
          </button>
          <button 
            onClick={() => simulateWebhook(WEBHOOK_EVENTS.REFUND_REQUESTED)}
            className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-3 rounded-md transition-colors text-sm"
          >
            💰 Reembolso Solicitado
          </button>
        </div>
      </div>

      {/* Webhook Events */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
        <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
          📨 Eventos Recebidos:
        </h4>
        {webhookEvents.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-center py-8">
            Nenhum evento recebido ainda...
          </p>
        ) : (
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {webhookEvents.map((event) => (
              <div key={event.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <div className="flex justify-between items-center mb-3">
                  <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                    {event.event}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {new Date(event.timestamp).toLocaleString('pt-BR')}
                  </span>
                </div>
                <pre className="bg-gray-50 dark:bg-gray-900 rounded-md p-3 text-xs text-gray-800 dark:text-gray-200 overflow-x-auto">
                  {JSON.stringify(event.data, null, 2)}
                </pre>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Webhook Setup */}
      <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4">
        <h4 className="font-semibold text-yellow-900 dark:text-yellow-300 mb-3">
          ⚙️ Configuração de Webhooks:
        </h4>
        <p className="text-yellow-800 dark:text-yellow-200 text-sm mb-3">
          Para receber webhooks reais do Hotmart:
        </p>
        <ol className="list-decimal list-inside space-y-1 text-sm text-yellow-800 dark:text-yellow-200">
          <li>Configure a URL do webhook no painel do Hotmart</li>
          <li>Use HTTPS para URLs de produção</li>
          <li>Implemente validação de assinatura (HMAC)</li>
          <li>Retorne HTTP 200 para confirmar recebimento</li>
        </ol>
      </div>
    </div>
  );
};

export default HotmartWebhook;
