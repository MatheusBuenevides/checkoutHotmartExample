import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="container mx-auto px-4">
      {/* Hero Section */}
      <div className="text-center py-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
          Teste de Integração Hotmart
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Uma aplicação para testar e validar integrações com a plataforma Hotmart
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">🛒 Checkout</h3>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Teste o processo de checkout e pagamento do Hotmart
          </p>
          <Link 
            to="/checkout" 
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
          >
            Testar Checkout
          </Link>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">🔗 Webhooks</h3>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Monitore e teste webhooks do Hotmart em tempo real
          </p>
          <Link 
            to="/webhooks" 
            className="inline-block bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
          >
            Testar Webhooks
          </Link>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">⚙️ Configurações</h3>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Configure produtos, preços e URLs de webhook
          </p>
          <Link 
            to="/config" 
            className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
          >
            Configurar
          </Link>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">📊 Dashboard</h3>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Visualize dados e estatísticas de vendas
          </p>
          <Link 
            to="/dashboard" 
            className="inline-block bg-orange-600 hover:bg-orange-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
          >
            Ver Dashboard
          </Link>
        </div>
      </div>

      {/* Info Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Sobre esta Aplicação
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          Esta aplicação foi desenvolvida para facilitar o teste e desenvolvimento 
          de integrações com a plataforma Hotmart. Com ela você pode:
        </p>
        <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
          <li>Testar o processo de checkout sem fazer compras reais</li>
          <li>Simular webhooks para testar sua lógica de negócio</li>
          <li>Configurar produtos e preços para diferentes cenários</li>
          <li>Monitorar eventos em tempo real</li>
        </ul>
      </div>

      {/* Getting Started */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Como Começar
        </h2>
        <ol className="list-decimal list-inside space-y-2 text-gray-600 dark:text-gray-300">
          <li>Configure seu produto nas configurações</li>
          <li>Teste o checkout com diferentes cenários</li>
          <li>Monitore os webhooks recebidos</li>
          <li>Analise os dados no dashboard</li>
        </ol>
      </div>
    </div>
  );
};

export default Home;
