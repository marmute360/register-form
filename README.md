# **Projeto de Cadastro** 

Este projeto foi desenvolvido para **gestão de cadastros** de informações pessoais, residenciais e profissionais, utilizando o **Angular** como framework, **NgRx** para gerenciamento de estado e **Material Design** para a interface de usuário. A aplicação permite a coleta de dados em etapas e oferece uma interface amigável com validações de formulário e navegação passo a passo.

## **Tecnologias Utilizadas**

- **Angular**: Framework JavaScript para criação de aplicações web dinâmicas.
- **NgRx**: Biblioteca para gerenciamento de estado baseada em **Redux**.
- **Angular Material**: Biblioteca de componentes UI para Angular, seguindo as diretrizes de Material Design.
- **jsPDF**: Biblioteca para geração de arquivos PDF diretamente do navegador.
- **Vercel**: Plataforma para deployda aplicação (front-end).
- **Karma**: Para testes.

## **Funcionalidades do Projeto**

1. **Cadastro de Dados Pessoais**: Coleta de informações como nome, telefone, data de nascimento e CPF.
2. **Cadastro de Dados Residenciais**: Coleta de informações como endereço, bairro, cidade, estado e CEP.
3. **Cadastro de Dados Profissionais**: Coleta de informações sobre a profissão, empresa e salário.
4. **Validação de Formulários**: Cada campo do formulário possui validação, como telefone, CPF, e-mail e salário(utilizado guard para só acessar a tela quando todas as informações obrigatórias estiverem válidas).
5. **Geração de PDF**: Após o preenchimento do formulário, o usuário pode gerar um PDF com os dados inseridos.
6. **Navegação por Etapas**: O cadastro é dividido em etapas (dados pessoais, dados residenciais, dados profissionais) utilizando um **stepper** do Angular Material.

## **Passos para Rodar a Aplicação**

### **Pré-requisitos**
Antes de começar, é necessário ter o **Node.js** instalado na sua máquina. Você pode verificar se o Node.js está instalado rodando o comando:

```bash
node -v
```
**obs**: Foi utilizado a versão `v20.10.0`
## 1. Clonar o Repositório

  Clone este repositório para sua máquina local:
```bash
git clone git@github.com:marmute360/register-form.git
```
## 2. Instalar as Dependências

  Navegue até o diretório do projeto e instale as dependências do Node.js:
```bash
cd seu-repositorio
npm install
```

## 3. Rodar a Aplicação

  Depois de instalar as dependências, você pode rodar a aplicação localmente com o seguinte comando:
```bash
ng serve
```

**A aplicação estará disponível em http://localhost:4200/.**

## Testes

Este projeto inclui testes automatizados utilizando Jasmine e Karma.

Rodar os Testes

Para rodar os testes, execute o seguinte comando:
```bash
ng test
```

Isso irá abrir o Karma e rodar todos os testes do projeto.


## Deploy

Este projeto foi hospedado utilizando o Vercel. Você pode visualizar a aplicação no seguinte link:

**https://register-form-mu-nine.vercel.app**

### Como Funciona o Gerenciamento de Estado com NgRx

A aplicação utiliza o **NgRx** para gerenciar o estado de forma centralizada. As ações e reducers são usados para manipular os dados dos formulários de cadastro:

- Ações: Definem o que está sendo feito (ex: `setPersonalData`, `setResidentialData`).

- Reducers: Manipulam o estado da aplicação com base nas ações.

- Selectors: Permitem que a aplicação leia o estado de forma eficiente.
