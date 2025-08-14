# 🛒 Hotmart Test - Aplicação de Teste para Integração

Uma aplicação React moderna para testar e validar integrações com a plataforma Hotmart. Desenvolvida com Vite, TypeScript e React Router.

## 🚀 Funcionalidades

### ✅ Checkout
- Teste do processo de checkout do Hotmart
- Suporte a checkout em popup e redirecionamento direto
- Configuração de produtos e preços
- Simulação de diferentes cenários de pagamento

### 🔗 Webhooks
- Monitoramento de webhooks em tempo real
- Simulação de diferentes tipos de eventos
- Visualização detalhada dos payloads recebidos
- Teste de cenários de compra, cancelamento e reembolso

### ⚙️ Configurações
- Interface para configurar produtos do Hotmart
- Gerenciamento de URLs de webhook
- Configuração de credenciais da API
- Salvamento local das configurações

### 📊 Dashboard
- Visualização de estatísticas de vendas
- Histórico de transações
- Gráficos e métricas
- Dados simulados para testes

## 🛠️ Tecnologias Utilizadas

- **React 18** - Biblioteca de interface
- **TypeScript** - Tipagem estática
- **Vite** - Build tool e dev server
- **React Router** - Roteamento da aplicação
- **Axios** - Cliente HTTP
- **CSS3** - Estilização moderna e responsiva

## 🔗 Conformidade com Hotmart

✅ **Conforme com a [Documentação Oficial do Hotmart](https://developers.hotmart.com/docs/pt-BR/)**

- URLs de checkout seguem o padrão oficial
- Widget de checkout implementado
- Webhooks com estrutura de payload oficial
- Eventos de assinatura conforme documentação
- Veja detalhes em [HOTMART_COMPLIANCE.md](./HOTMART_COMPLIANCE.md)

## 📦 Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd hotmart-test
```

2. Instale as dependências:
```bash
npm install
```

3. Execute o servidor de desenvolvimento:
```bash
npm run dev
```

4. Acesse a aplicação em `http://localhost:5173`

## 🎯 Como Usar

### 1. Configuração Inicial
- Acesse a página "Configurações"
- Configure o ID do produto do Hotmart
- Defina a URL do webhook (pode usar ngrok para testes locais)
- Salve as configurações

### 2. Teste de Checkout
- Vá para a página "Checkout"
- Configure as informações do produto
- Teste os botões de checkout (popup e direto)
- Monitore o console para logs detalhados

### 3. Teste de Webhooks
- Acesse a página "Webhooks"
- Inicie a escuta de eventos
- Use os botões de simulação para testar diferentes cenários
- Observe os eventos recebidos em tempo real

### 4. Dashboard
- Visualize estatísticas na página "Dashboard"
- Adicione vendas de teste
- Monitore o histórico de transações

## 🔧 Configuração do Hotmart

### ID do Produto
1. Acesse o painel do Hotmart
2. Vá para "Meus Produtos"
3. Copie o ID do produto desejado

### Webhooks
1. Configure a URL do webhook no painel do Hotmart
2. Para testes locais, use ngrok:
```bash
ngrok http 5173
```
3. Use a URL do ngrok como webhook URL

### API Credentials
1. Acesse "Configurações" → "API" no Hotmart
2. Crie um novo aplicativo
3. Copie o Client ID e Client Secret

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── HotmartCheckout.tsx    # Componente de checkout
│   ├── HotmartWebhook.tsx     # Componente de webhooks
│   ├── HotmartConfig.tsx      # Componente de configurações
│   └── Navigation.tsx         # Navegação principal
├── pages/
│   ├── Home.tsx              # Página inicial
│   ├── Checkout.tsx          # Página de checkout
│   ├── Webhooks.tsx          # Página de webhooks
│   ├── Config.tsx            # Página de configurações
│   └── Dashboard.tsx         # Página do dashboard
├── App.tsx                   # Componente principal
├── main.tsx                  # Ponto de entrada
└── App.css                   # Estilos da aplicação
```

## 🎨 Características da Interface

- **Design Moderno**: Interface limpa e profissional
- **Responsiva**: Funciona em desktop e mobile
- **Gradientes**: Uso de gradientes para elementos visuais
- **Animações**: Transições suaves e hover effects
- **Cards**: Layout em cards para melhor organização

## 🔒 Segurança

- Credenciais salvas localmente no navegador
- Não há envio de dados sensíveis para servidores externos
- Uso de HTTPS recomendado para webhooks em produção

## 🚨 Limitações

- Esta é uma aplicação de teste, não para produção
- Dados simulados para demonstração
- Não faz integração real com a API do Hotmart
- Webhooks são simulados localmente

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

## 🆘 Suporte

Para dúvidas ou problemas:
- Abra uma issue no GitHub
- Consulte a documentação do Hotmart
- Verifique os logs no console do navegador

## 🔄 Próximas Melhorias

- [ ] Integração real com a API do Hotmart
- [ ] Gráficos interativos com Chart.js
- [ ] Sistema de notificações em tempo real
- [ ] Exportação de dados
- [ ] Testes automatizados
- [ ] PWA (Progressive Web App)

---

**Desenvolvido com ❤️ para facilitar testes de integração com Hotmart**
