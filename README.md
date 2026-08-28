# 🎁 Amigo Secreto — ONE + Alura

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge\&logo=html5\&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge\&logo=css3\&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge\&logo=javascript\&logoColor=black)
![Alura](https://img.shields.io/badge/Alura-Programa%20ONE-orange?style=for-the-badge)
![Oracle](https://img.shields.io/badge/Oracle-Next%20Education-red?style=for-the-badge)

> **3ª Fase — Desafio Amigo Secreto | Oracle Next Education (ONE) + Alura**

---

## 📌 Sobre o projeto

O **Amigo Secreto** é uma aplicação web desenvolvida durante a formação **Oracle Next Education (ONE)** em parceria com a **Alura**.

O projeto tem como objetivo praticar fundamentos de **lógica de programação**, **JavaScript**, manipulação do **DOM** e interação com o usuário por meio de uma aplicação web simples e funcional.

A aplicação permite cadastrar nomes de participantes e realizar um sorteio aleatório de um dos nomes adicionados.

O projeto foi desenvolvido com foco em colocar em prática conceitos fundamentais de programação front-end, especialmente a utilização de **JavaScript para criar comportamentos dinâmicos em uma página HTML**.

---

# 🎯 Objetivo

Desenvolver uma aplicação capaz de:

* Adicionar nomes de participantes;
* Armazenar os nomes em uma lista;
* Exibir os participantes cadastrados;
* Impedir o cadastro de nomes vazios;
* Impedir nomes duplicados;
* Realizar um sorteio aleatório;
* Exibir o resultado diretamente na interface;
* Trabalhar conceitos de lógica de programação e manipulação do DOM.

---

# 🚀 Funcionalidades

### 👤 Adicionar participantes

O usuário pode inserir o nome de um amigo e adicioná-lo à lista de participantes.

### ✅ Validação dos nomes

A aplicação verifica se:

* O campo não está vazio;
* O nome ainda não foi cadastrado.

### 📋 Lista de participantes

Os nomes adicionados são exibidos dinamicamente na página.

### 🎲 Sorteio

Ao clicar em **"Sortear amigo"**, a aplicação seleciona aleatoriamente um dos participantes cadastrados.

### 🏆 Exibição do resultado

O nome sorteado é apresentado diretamente na interface, com destaque visual.

### ⚠️ Tratamento de situações inválidas

A aplicação também informa o usuário caso tente realizar um sorteio sem cadastrar participantes.

---

# 🧠 Conceitos de programação aplicados

Durante o desenvolvimento foram praticados conceitos importantes de lógica de programação:

* Variáveis;
* Arrays;
* Funções;
* Estruturas condicionais;
* Métodos de arrays;
* Manipulação do DOM;
* Eventos e interação com elementos HTML;
* Validação de dados;
* Geração de números aleatórios;
* Template literals;
* Criação dinâmica de elementos HTML.

Entre os principais conceitos utilizados estão:

```text
Array
if / else
forEach()
includes()
push()
Math.random()
Math.floor()
document.getElementById()
document.createElement()
```

> O código completo da aplicação está organizado nos arquivos do projeto e não é reproduzido integralmente neste README.

---

# 🛠️ Tecnologias utilizadas

## Front-end

* **HTML5** — estrutura da aplicação;
* **CSS3** — estilização e layout;
* **JavaScript** — lógica da aplicação e interação com o usuário.

## Ferramentas

* **Visual Studio Code**
* **Git**
* **GitHub**
* **Google Fonts**

---

# 📂 Estrutura do projeto

```text
Challenge-Amigo-Secreto---Oracle-One/
│
├── assets/
│   ├── amigo-secreto.png
│   └── play_circle_outline.png
│
├── index.html
├── app.js
├── style.css
└── README.md
```

### 📄 Principais arquivos

**`index.html`**

Responsável pela estrutura da página, incluindo:

* título;
* campo para inserir nomes;
* botão de adicionar;
* lista de participantes;
* botão de sorteio;
* área de exibição do resultado.

**`style.css`**

Responsável pela apresentação visual da aplicação, incluindo:

* layout;
* cores;
* tipografia;
* espaçamentos;
* botões;
* listas;
* destaque do resultado.

**`app.js`**

Responsável pela lógica da aplicação, incluindo:

* cadastro dos participantes;
* validação;
* atualização da lista;
* sorteio;
* apresentação do resultado.

---

# 🔄 Funcionamento da aplicação

O fluxo da aplicação é simples:

```text
Usuário
   │
   ▼
Digite o nome
   │
   ▼
Adicionar participante
   │
   ├── Nome vazio? ──────► Mensagem de alerta
   │
   ├── Nome duplicado? ──► Mensagem de alerta
   │
   ▼
Nome armazenado
   │
   ▼
Lista atualizada
   │
   ▼
Sortear amigo
   │
   ▼
Seleção aleatória
   │
   ▼
Resultado exibido
```

---

# 🎨 Interface

A interface foi construída para proporcionar uma experiência simples e intuitiva.

O usuário encontra:

1. **Título da aplicação**
2. **Campo para inserir nomes**
3. **Botão "Adicionar"**
4. **Lista de participantes**
5. **Botão "Sortear amigo"**
6. **Resultado do sorteio**

---

# ▶️ Como executar o projeto

## 💻 Execução local

### 1. Clone o repositório

```bash
git clone https://github.com/Lufsenna/Challenge-Amigo-Secreto---Oracle-One.git
```

### 2. Entre na pasta

```bash
cd Challenge-Amigo-Secreto---Oracle-One
```

### 3. Execute a aplicação

Como o projeto utiliza HTML, CSS e JavaScript puro, não é necessário instalar dependências.

Basta abrir o arquivo:

```text
index.html
```

no navegador.

### 💡 Recomendação

No **Visual Studio Code**, o projeto pode ser executado utilizando a extensão **Live Server**, permitindo visualizar as alterações automaticamente durante o desenvolvimento.

---

# 🧪 Exemplo de utilização

### 1️⃣ Adicione os participantes

```text
Ana
Carlos
Mariana
João
Pedro
```

### 2️⃣ A lista será apresentada na interface

```text
Ana
Carlos
Mariana
João
Pedro
```

### 3️⃣ Clique em:

```text
🎲 Sortear amigo
```

### 4️⃣ Resultado

```text
Sorteado: Mariana
```

O resultado é selecionado aleatoriamente a partir dos nomes cadastrados.

---

# 🛡️ Validações implementadas

A aplicação possui algumas validações para melhorar a experiência do usuário.

### Campo vazio

Caso o usuário tente adicionar um nome sem preencher o campo:

```text
Por favor, digite um nome válido.
```

### Nome duplicado

Caso o mesmo nome seja inserido novamente:

```text
Esse nome já foi adicionado.
```

### Sorteio sem participantes

Caso o usuário tente realizar um sorteio sem adicionar nomes:

```text
Adicione pelo menos 1 amigo para sortear.
```

Essas validações demonstram a aplicação prática de **estruturas condicionais e regras de negócio em JavaScript**.

---

# 📚 Aprendizados

O desenvolvimento deste projeto contribuiu para a prática de fundamentos importantes da programação, especialmente:

* Lógica de programação;
* JavaScript;
* Manipulação de arrays;
* Funções;
* Estruturas condicionais;
* Manipulação do DOM;
* Criação dinâmica de elementos;
* Validação de entradas;
* Geração de números aleatórios;
* Integração entre HTML, CSS e JavaScript;
* Organização de um projeto front-end;
* Utilização do Git e GitHub para versionamento.

---

# 🎓 Formação

Projeto desenvolvido durante a formação:

**Oracle Next Education (ONE) + Alura**

O desafio faz parte da trilha de desenvolvimento e tem como foco o fortalecimento das competências de **lógica de programação e desenvolvimento web**.

---

# 👨‍💻 Autor

## Luciano Sena

Profissional em transição para a área de Tecnologia, com experiência profissional em **Gestão, Vendas, Finanças e Relacionamento com Clientes**, atualmente direcionando sua carreira para **Programação, Ciência de Dados e Inteligência Artificial**.

### 💻 Áreas de interesse

* 🐍 Python
* 📊 Data Science
* 🤖 Inteligência Artificial
* 💻 Desenvolvimento Web
* 🟨 JavaScript
* 🗄️ SQL
* 📈 Análise de Dados
* 🤖 Machine Learning
* ☁️ Oracle Cloud
* 🔧 Git & GitHub

---

# 🔗 Repositório

**GitHub:**
https://github.com/Lufsenna/Challenge-Amigo-Secreto---Oracle-One

---

## ⭐ Considerações finais

Este projeto representa uma etapa prática da formação **Oracle Next Education + Alura**, aplicando conceitos fundamentais de programação na construção de uma aplicação web funcional.

Embora seja uma aplicação simples, o projeto demonstra conhecimentos importantes de **lógica, JavaScript, manipulação do DOM, validação de dados e organização de código**, servindo como base para projetos front-end mais complexos.

---

⭐ **Se você gostou do projeto, considere deixar uma estrela no repositório!**
