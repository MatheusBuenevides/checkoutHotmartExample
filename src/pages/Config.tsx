import React from 'react';
import HotmartConfig from '../components/HotmartConfig';

const Config: React.FC = () => {
  return (
    <div className="container mx-auto px-4">
      {/* Page Header */}
      <div className="text-center py-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Configurações do Hotmart
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Configure produtos, preços e URLs de webhook
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Config Component */}
        <div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Configurações
            </h2>
            <HotmartConfig />
          </div>
        </div>

        {/* Help Section */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Guia de Configuração
            </h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  1. ID do Produto
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  O ID do produto pode ser encontrado no painel do Hotmart. 
                  Vá para "Meus Produtos" e copie o ID do produto desejado.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  2. URL do Webhook
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-2">
                  A URL do webhook deve ser pública e acessível pela internet. 
                  Você pode usar serviços como ngrok para testar localmente.
                </p>
                <div className="bg-gray-50 dark:bg-gray-900 rounded-md p-3">
                  <span className="font-semibold text-gray-700 dark:text-gray-300 text-sm">Exemplo:</span>
                  <code className="block text-blue-600 dark:text-blue-400 text-sm mt-1">
                    https://seu-dominio.com/api/hotmart/webhook
                  </code>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  3. Client ID e Secret
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-3">
                  Para usar a API do Hotmart, você precisa criar um aplicativo 
                  no painel de desenvolvedores e obter as credenciais.
                </p>
                <ol className="list-decimal list-inside space-y-1 text-sm text-gray-600 dark:text-gray-300">
                  <li>Acesse o painel do Hotmart</li>
                  <li>Vá para "Configurações" → "API"</li>
                  <li>Crie um novo aplicativo</li>
                  <li>Copie o Client ID e Client Secret</li>
                </ol>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  4. Testando a Configuração
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-2">
                  Após configurar, você pode testar:
                </p>
                <ul className="list-disc list-inside space-y-1 text-sm text-gray-600 dark:text-gray-300">
                  <li>Checkout do produto</li>
                  <li>Recebimento de webhooks</li>
                  <li>Integração com a API</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Tips */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Dicas Importantes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">🔒 Segurança</h4>
                <p className="text-blue-800 dark:text-blue-200 text-sm">Nunca compartilhe suas credenciais da API</p>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                <h4 className="font-semibold text-green-900 dark:text-green-300 mb-2">🌐 Webhooks</h4>
                <p className="text-green-800 dark:text-green-200 text-sm">Use HTTPS para URLs de webhook em produção</p>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                <h4 className="font-semibold text-purple-900 dark:text-purple-300 mb-2">📝 Logs</h4>
                <p className="text-purple-800 dark:text-purple-200 text-sm">Mantenha logs de todos os webhooks recebidos</p>
              </div>
              <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4">
                <h4 className="font-semibold text-orange-900 dark:text-orange-300 mb-2">🔄 Testes</h4>
                <p className="text-orange-800 dark:text-orange-200 text-sm">Teste sempre em ambiente de desenvolvimento primeiro</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Config;
