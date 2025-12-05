# Teste Cypress Reposição - Testes E2E SauceDemo

Este projeto implementa testes automatizados End-to-End (E2E) utilizando Cypress para validar funcionalidades do site [SauceDemo](https://www.saucedemo.com).

## 📋 Sobre o Projeto

O projeto contém 3 testes automatizados principais:
1. **Login com Sucesso** - Valida o fluxo de login com credenciais válidas
2. **Login com Credenciais Inválidas** - Verifica tratamento de erro para credenciais inválidas
3. **Adicionar Produto ao Carrinho** - Testa a funcionalidade de adicionar produtos ao carrinho

## 🚀 Pré-requisitos

- Node.js (versão 14 ou superior)
- npm ou yarn

## 📦 Instalação

1. Clone o repositório:
```bash
git clone https://github.com/jimmyadmsenior/TestCypressReplacement.git
cd TestCypressReplacement
```

2. Instale as dependências:
```bash
npm install
```

## 🧪 Como Executar os Testes

### Execução em modo headless (linha de comando):
```bash
npm test
# ou
npm run cypress:run
```

### Execução em modo interativo (interface gráfica):
```bash
npm run cypress:open
```

### Execução com browser visível:
```bash
npm run test:headed
```

## 📁 Estrutura do Projeto

```
TestCypressReplacement/
├── cypress/
│   ├── e2e/
│   │   └── saucedemo.cy.js      # Arquivo principal dos testes
│   ├── screenshots/             # Screenshots gerados pelos testes
│   │   ├── login-sucesso.png
│   │   ├── login-erro.png
│   │   └── carrinho.png
│   ├── support/
│   │   ├── commands.js          # Comandos customizados
│   │   └── e2e.js              # Configurações globais
│   └── videos/                  # Vídeos dos testes (se habilitado)
├── cypress.config.js            # Configuração do Cypress
├── package.json
└── README.md
```

## 🧪 Detalhes dos Testes

### Teste 1: Login com Sucesso
- Acessa o site saucedemo.com
- Preenche credenciais válidas (standard_user/secret_sauce)
- Verifica redirecionamento para página de produtos
- Captura screenshot `login-sucesso.png`

### Teste 2: Login com Credenciais Inválidas
- Acessa o site saucedemo.com
- Preenche credenciais inválidas
- Verifica exibição de mensagem de erro
- Captura screenshot `login-erro.png`

### Teste 3: Adicionar Produto ao Carrinho
- Realiza login válido
- Adiciona produto ao carrinho
- Verifica contador do carrinho
- Verifica produto listado no carrinho
- Captura screenshot `carrinho.png`

## 📊 Resultados Obtidos

Todos os 3 testes foram implementados com sucesso e validam:
- ✅ Fluxo de login bem-sucedido
- ✅ Tratamento de erro para credenciais inválidas
- ✅ Funcionalidade de adicionar produtos ao carrinho
- ✅ Screenshots automáticos para documentação

## 🔧 Configurações

O projeto está configurado com:
- Base URL: `https://www.saucedemo.com`
- Screenshots salvos em: `cypress/screenshots/`
- Seletores otimizados usando `data-test` attributes
- Configuração para executar em diferentes modos

## 📸 Screenshots

Os testes geram automaticamente screenshots que podem ser encontrados na pasta `cypress/screenshots/`:
- `login-sucesso.png` - Página de produtos após login
- `login-erro.png` - Mensagem de erro de login
- `carrinho.png` - Carrinho com produto adicionado

## 🛠️ Comandos Cypress Utilizados

- `cy.visit()` - Navegar para URLs
- `cy.get()` - Selecionar elementos
- `cy.type()` - Inserir texto
- `cy.click()` - Clicar em elementos
- `cy.should()` - Verificações/assertions
- `cy.screenshot()` - Capturar screenshots
- `cy.url().should()` - Verificar URLs

## 👥 Autor

Desenvolvido como parte da atividade de reposição - Testes de Software com foco em Testes Automatizados E2E com Cypress.

