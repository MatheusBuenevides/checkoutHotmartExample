import React, { useState } from 'react';

interface HotmartConfig {
  productId: string;
  productName: string;
  price: number;
  webhookUrl: string;
  clientId: string;
  clientSecret: string;
}

const HotmartConfig: React.FC = () => {
  const [config, setConfig] = useState<HotmartConfig>({
    productId: '',
    productName: 'Produto Teste',
    price: 97.00,
    webhookUrl: '',
    clientId: '',
    clientSecret: ''
  });

  const [isEditing, setIsEditing] = useState(false);

  const handleInputChange = (field: keyof HotmartConfig, value: string | number) => {
    setConfig(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    // Salvar configurações no localStorage
    localStorage.setItem('hotmartConfig', JSON.stringify(config));
    setIsEditing(false);
  };

  const handleLoad = () => {
    const savedConfig = localStorage.getItem('hotmartConfig');
    if (savedConfig) {
      setConfig(JSON.parse(savedConfig));
    }
  };

  const handleReset = () => {
    setConfig({
      productId: '',
      productName: 'Produto Teste',
      price: 97.00,
      webhookUrl: '',
      clientId: '',
      clientSecret: ''
    });
  };

  const generateWebhookUrl = () => {
    const baseUrl = window.location.origin;
    const webhookUrl = `${baseUrl}/api/hotmart/webhook`;
    setConfig(prev => ({
      ...prev,
      webhookUrl
    }));
  };

  return (
    <div className="space-y-6">
      {/* Config Header */}
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Configurações do Hotmart
        </h3>
        <button 
          onClick={() => setIsEditing(!isEditing)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
        >
          {isEditing ? '❌ Cancelar' : '✏️ Editar'}
        </button>
      </div>

      {/* Config Form */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            ID do Produto:
          </label>
          <input
            type="text"
            value={config.productId}
            onChange={(e) => handleInputChange('productId', e.target.value)}
            disabled={!isEditing}
            placeholder="Digite o ID do produto no Hotmart"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 dark:disabled:bg-gray-700 disabled:text-gray-500 dark:disabled:text-gray-400"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Nome do Produto:
          </label>
          <input
            type="text"
            value={config.productName}
            onChange={(e) => handleInputChange('productName', e.target.value)}
            disabled={!isEditing}
            placeholder="Nome do produto"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 dark:disabled:bg-gray-700 disabled:text-gray-500 dark:disabled:text-gray-400"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Preço (R$):
          </label>
          <input
            type="number"
            step="0.01"
            value={config.price}
            onChange={(e) => handleInputChange('price', parseFloat(e.target.value) || 0)}
            disabled={!isEditing}
            placeholder="0.00"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 dark:disabled:bg-gray-700 disabled:text-gray-500 dark:disabled:text-gray-400"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            URL do Webhook:
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={config.webhookUrl}
              onChange={(e) => handleInputChange('webhookUrl', e.target.value)}
              disabled={!isEditing}
              placeholder="URL para receber webhooks"
              className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 dark:disabled:bg-gray-700 disabled:text-gray-500 dark:disabled:text-gray-400"
            />
            {isEditing && (
              <button 
                onClick={generateWebhookUrl} 
                className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
              >
                🔗 Gerar
              </button>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Client ID:
          </label>
          <input
            type="text"
            value={config.clientId}
            onChange={(e) => handleInputChange('clientId', e.target.value)}
            disabled={!isEditing}
            placeholder="Client ID da API do Hotmart"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 dark:disabled:bg-gray-700 disabled:text-gray-500 dark:disabled:text-gray-400"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Client Secret:
          </label>
          <input
            type="password"
            value={config.clientSecret}
            onChange={(e) => handleInputChange('clientSecret', e.target.value)}
            disabled={!isEditing}
            placeholder="Client Secret da API do Hotmart"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 dark:disabled:bg-gray-700 disabled:text-gray-500 dark:disabled:text-gray-400"
          />
        </div>

        {isEditing && (
          <div className="flex gap-3 pt-4">
            <button 
              onClick={handleSave} 
              className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
            >
              💾 Salvar
            </button>
            <button 
              onClick={handleReset} 
              className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
            >
              🔄 Resetar
            </button>
          </div>
        )}
      </div>

      {/* Config Actions */}
      <div className="pt-4">
        <button 
          onClick={handleLoad} 
          className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
        >
          📂 Carregar Configurações Salvas
        </button>
      </div>

      {/* Config Info */}
      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
        <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-3">
          ℹ️ Informações Importantes:
        </h4>
        <ul className="space-y-2 text-blue-800 dark:text-blue-200 text-sm">
          <li className="flex items-start">
            <span className="mr-2">•</span>
            O ID do produto pode ser encontrado no painel do Hotmart
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            A URL do webhook deve ser pública e acessível
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            Client ID e Secret são necessários para usar a API do Hotmart
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            As configurações são salvas localmente no navegador
          </li>
        </ul>
      </div>
    </div>
  );
};

export default HotmartConfig;
