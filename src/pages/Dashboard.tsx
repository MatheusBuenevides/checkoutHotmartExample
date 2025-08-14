import React, { useState, useEffect } from 'react';

interface SaleData {
  id: string;
  productName: string;
  buyerEmail: string;
  amount: number;
  status: string;
  date: string;
}

const Dashboard: React.FC = () => {
  const [salesData, setSalesData] = useState<SaleData[]>([]);
  const [stats, setStats] = useState({
    totalSales: 0,
    totalRevenue: 0,
    pendingSales: 0,
    approvedSales: 0
  });

  useEffect(() => {
    // Carregar dados de vendas do localStorage
    const savedSales = localStorage.getItem('hotmartSales');
    if (savedSales) {
      const sales = JSON.parse(savedSales);
      setSalesData(sales);
      calculateStats(sales);
    }
  }, []);

  const calculateStats = (sales: SaleData[]) => {
    const totalSales = sales.length;
    const totalRevenue = sales.reduce((sum, sale) => sum + sale.amount, 0);
    const pendingSales = sales.filter(sale => sale.status === 'pending').length;
    const approvedSales = sales.filter(sale => sale.status === 'approved').length;

    setStats({
      totalSales,
      totalRevenue,
      pendingSales,
      approvedSales
    });
  };

  const addMockSale = () => {
    const mockSale: SaleData = {
      id: Date.now().toString(),
      productName: 'Produto Teste',
      buyerEmail: `comprador${Date.now()}@exemplo.com`,
      amount: Math.floor(Math.random() * 200) + 50,
      status: Math.random() > 0.5 ? 'approved' : 'pending',
      date: new Date().toISOString()
    };

    const newSales = [mockSale, ...salesData];
    setSalesData(newSales);
    calculateStats(newSales);
    localStorage.setItem('hotmartSales', JSON.stringify(newSales));
  };

  const clearSales = () => {
    setSalesData([]);
    setStats({
      totalSales: 0,
      totalRevenue: 0,
      pendingSales: 0,
      approvedSales: 0
    });
    localStorage.removeItem('hotmartSales');
  };

  return (
    <div className="container mx-auto px-4">
      {/* Page Header */}
      <div className="text-center py-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Dashboard de Vendas
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Visualize dados e estatísticas de vendas
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
            Total de Vendas
          </h3>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
            {stats.totalSales}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
            Receita Total
          </h3>
          <p className="text-3xl font-bold text-green-600 dark:text-green-400 mt-2">
            R$ {stats.totalRevenue.toFixed(2)}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
            Vendas Aprovadas
          </h3>
          <p className="text-3xl font-bold text-blue-600 dark:text-blue-400 mt-2">
            {stats.approvedSales}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
            Vendas Pendentes
          </h3>
          <p className="text-3xl font-bold text-orange-600 dark:text-orange-400 mt-2">
            {stats.pendingSales}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <button 
          onClick={addMockSale} 
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
        >
          Adicionar Venda de Teste
        </button>
        <button 
          onClick={clearSales} 
          className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
        >
          Limpar Dados
        </button>
      </div>

      {/* Sales Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Histórico de Vendas
        </h3>
        {salesData.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-center py-8">
            Nenhuma venda registrada ainda.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Produto
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Comprador
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Valor
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Data
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {salesData.map((sale) => (
                  <tr key={sale.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {sale.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {sale.productName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {sale.buyerEmail}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      R$ {sale.amount.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        sale.status === 'approved' 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                          : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                      }`}>
                        {sale.status === 'approved' ? 'Aprovada' : 'Pendente'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {new Date(sale.date).toLocaleDateString('pt-BR')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Vendas por Status
          </h4>
          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6 text-center">
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Gráfico de pizza mostrando vendas aprovadas vs pendentes
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-green-600 dark:text-green-400">Aprovadas:</span>
                <span className="font-semibold">{stats.approvedSales}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-orange-600 dark:text-orange-400">Pendentes:</span>
                <span className="font-semibold">{stats.pendingSales}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Receita Mensal
          </h4>
          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6 text-center">
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Gráfico de barras mostrando receita por mês
            </p>
            <div className="text-sm">
              <div className="flex justify-between">
                <span className="text-blue-600 dark:text-blue-400">Receita Total:</span>
                <span className="font-semibold">R$ {stats.totalRevenue.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Notes */}
      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-300 mb-4">
          Observações
        </h3>
        <ul className="space-y-2 text-blue-800 dark:text-blue-200 text-sm">
          <li className="flex items-start">
            <span className="mr-2">•</span>
            Este dashboard mostra dados simulados para fins de teste
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            Em produção, os dados viriam da API do Hotmart
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            Use os botões para adicionar dados de teste
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            Os dados são salvos localmente no navegador
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
