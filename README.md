# App Livros

Aplicação web front-end desenvolvida em React (inicializada com Create React App) para o projeto **App Livros**. O sistema utiliza roteamento no lado do cliente (*Single Page Application*) para gerenciar a navegação entre as telas da aplicação.

## Telas e Rotas

A navegação é gerenciada em `src/App.js` através do `react-router-dom`:

- **`/` (`Load`):** Tela inicial / de carregamento.
- **`/Login` (`Login`):** Tela de autenticação de usuário.
- **`/Cadastro` (`Cadastro`):** Tela de cadastro de novos usuários.

*(Nota: o arquivo `App.js` também prevê a futura inclusão das rotas `Home` e `Perfil`, atualmente comentadas no código.)*

## Tecnologias Utilizadas

- **Biblioteca Front-end:** React 18 (`react`, `react-dom`)
- **Roteamento:** React Router DOM v6 (`react-router-dom`)
- **Tooling / Build:** Create React App (`react-scripts`)
- **Estilização:** CSS3
- **Testes:** Jest e React Testing Library (`@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`)
- **Monitoramento de Performance:** Web Vitals (`web-vitals`)

## Estrutura Principal

```text
app-livros/
├── public/
│   └── index.html          # Template HTML principal
├── src/
│   ├── pages/
│   │   ├── Load            # Página inicial / carregamento
│   │   ├── Login           # Página de login
│   │   └── Cadastro        # Página de cadastro
│   ├── App.js              # Configuração de rotas e estrutura principal
│   ├── App.css             # Estilos do componente App
│   ├── index.js            # Ponto de entrada da aplicação React
│   └── index.css           # Estilos globais
├── package.json            # Dependências e scripts do projeto
└── README.md
```

## Como Rodar o Projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado (com `npm` incluso)

### Passo a passo

1. Clone o repositório:
   ```bash
   git clone [https://github.com/Flavia-20/app-livros.git](https://github.com/Flavia-20/app-livros.git)
   cd app-livros
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Inicie o servidor de desenvolvimento:
   ```bash
   npm start
   ```

4. Acesse no navegador:
   ```text
   http://localhost:3000
   ```

## Scripts Disponíveis

- **`npm start`**: Executa a aplicação em modo de desenvolvimento com recarregamento automático ao salvar alterações.
- **`npm test`**: Inicia o executor de testes em modo interativo (*watch mode*).
- **`npm run build`**: Gera a build otimizada e minificada para produção na pasta `build/`.
- **`npm run eject`**: Expõe as configurações internas do Create React App (webpack, Babel, ESLint). Operação irreversível.



# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
