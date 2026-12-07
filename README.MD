<div align="center">

<img src="REDE_CINEMA-FRONT-END/assets/logo.png" alt="Logo original do Vision Cinemas utilizada no projeto" width="190" />

# 🎬 Vision Cinemas

**Plataforma acadêmica de cinema com catálogo, programação, reserva de assentos e painel de funcionários.**

![Java](https://img.shields.io/badge/Java-17-ED8B00?logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-4.1.0-6DB33F?logo=springboot&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-Banco%20de%20dados-4479A1?logo=mysql&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?logo=javascript&logoColor=black)
![HTML](https://img.shields.io/badge/HTML%20%2B%20CSS-Interface-E34F26?logo=html5&logoColor=white)

[**Conhecer as funcionalidades**](#funcionalidades-em-destaque) · [**Explorar o visual**](#identidade-visual-do-projeto) · [**Executar localmente**](#inicio-rapido) · [**Consultar a API**](#documentacao-da-api)

</div>

> **Sobre as imagens:** a galeria abaixo apresenta **arquivos gráficos originais que já fazem parte do sistema**, não montagens nem capturas de telas. O repositório ainda não contém screenshots de execução; por isso, não são exibidos prints inventados.

## Demonstração online

[![Abrir demonstração](https://img.shields.io/badge/ABRIR-DEMONSTRA%C3%87%C3%83O-f5c451?style=for-the-badge&logo=github&logoColor=black)](https://brunorobertocataneo.github.io/REDE-CINEMA-FINAL/)

O GitHub Pages executa a interface original com uma API simulada no navegador: catálogo, unidades, sessões, assentos, ingressos e painel de funcionários. A conta é fictícia e os dados da demo não são enviados ao MySQL; não há pagamentos ou emissão fiscal reais. A execução local continua usando Spring Boot e MySQL.

## Funcionalidades em destaque

| 🎟️ Experiência do cliente | 🎞️ Gestão do cinema |
| --- | --- |
| Escolha da unidade de cinema | Área exclusiva de funcionário |
| Catálogo de filmes em cartaz | Cadastro e exclusão de filmes |
| Consulta de programação e sessões | Configuração local da vitrine |
| Seleção e compra de assentos | Gestão de sessões pela API |
| Cadastro, login e meus ingressos | Integração com banco MySQL |

## Identidade visual do projeto

Estas imagens são **usadas pelo próprio front-end**, nos caminhos `assets/img/showcase` e `assets/img/poster`:

<div align="center">
<table>
<tr>
<td align="center" width="50%"><img src="REDE_CINEMA-FRONT-END/assets/img/showcase/mcqueen.png" width="290" alt="Arte de destaque do filme Carros utilizada na vitrine" /><br/><sub>Arte de destaque — Carros</sub></td>
<td align="center" width="50%"><img src="REDE_CINEMA-FRONT-END/assets/img/showcase/espinossauro.png" width="290" alt="Arte de destaque do filme Jurassic Park III utilizada na vitrine" /><br/><sub>Arte de destaque — Jurassic Park III</sub></td>
</tr>
<tr>
<td align="center"><img src="REDE_CINEMA-FRONT-END/assets/img/poster/divertida-mente-2.jpeg" height="230" alt="Cartaz utilizado no catálogo de Divertida Mente 2" /><br/><sub>Cartaz do catálogo — Divertida Mente 2</sub></td>
<td align="center"><img src="REDE_CINEMA-FRONT-END/assets/img/poster/planeta-dos-macacos-cartaz.jpeg" height="230" alt="Cartaz utilizado no catálogo de Planeta dos Macacos" /><br/><sub>Cartaz do catálogo — Planeta dos Macacos</sub></td>
</tr>
</table>
</div>

### Telas reais do sistema

Para documentar a interface em execução, recomenda-se capturar e adicionar em `docs/screenshots/` as telas abaixo. **Os arquivos de captura ainda não existem no repositório**, portanto nenhuma imagem fictícia é exibida:

| Tela | Arquivo HTML correspondente |
| --- | --- |
| Página inicial e vitrine | [`index.html`](REDE_CINEMA-FRONT-END/index.html) |
| Programação e escolha de assentos | [`programacao.html`](REDE_CINEMA-FRONT-END/programacao.html) |
| Meus ingressos | [`meus-ingressos.html`](REDE_CINEMA-FRONT-END/meus-ingressos.html) |
| Painel de funcionários | [`funcionario.html`](REDE_CINEMA-FRONT-END/funcionario.html) |
| Gestão de filmes | [`funcionario-filmes.html`](REDE_CINEMA-FRONT-END/funcionario-filmes.html) |

> Ao registrar screenshots, utilize dados de demonstração e evite expor credenciais, informações pessoais ou URLs internas.

## Arquitetura

```mermaid
flowchart LR
    C["Cliente / Funcionário"] --> W["Interface Web<br/>HTML + CSS + JavaScript"]
    W -->|"Requisições HTTP / JSON"| A["API REST<br/>Java + Spring Boot"]
    A --> J["Spring Data JPA / Hibernate"]
    J --> M[("MySQL")]
```

A aplicação web está em `REDE_CINEMA-FRONT-END/`, enquanto a API Spring Boot está em `rede-cinema-api/`. O projeto também mantém uma implementação Java com classes DAO e telas Swing dentro da pasta do front-end.

## Início rápido

1. Clone o repositório: `git clone https://github.com/brunorobertocataneo/REDE-CINEMA-FINAL.git`.
2. Inicie o **MySQL** e configure as variáveis `DB_USER` e `DB_PASSWORD` para o seu ambiente local.
3. Execute a API com `cd rede-cinema-api` e `./mvnw spring-boot:run` (Linux/macOS) ou `.\mvnw.cmd spring-boot:run` (Windows PowerShell).
4. Confira `http://localhost:8080/filmes` e abra `REDE_CINEMA-FRONT-END/index.html` com um servidor local (por exemplo, Live Server no VS Code).

**Importante:** o HTML pode ser aberto sem o backend, mas cadastro, autenticação e compra de ingressos dependem da API. Veja as instruções completas abaixo.

---

<details>
<summary><strong>📚 Documentação técnica detalhada — clique para expandir</strong></summary>

## Visao geral

O sistema simula uma rede de cinemas chamada **Vision Cinemas**. Ele permite:

- visualizar filmes em cartaz;
- escolher uma unidade de cinema;
- consultar programacao e sessoes;
- criar conta de cliente;
- fazer login de cliente;
- comprar ingressos com escolha de assentos;
- consultar ingressos comprados;
- acessar area de funcionario;
- cadastrar filmes;
- excluir filmes;
- editar a vitrine do site pelo painel de funcionario.

O projeto esta dividido em duas partes:

- `rede-cinema-api`: back-end Spring Boot responsavel por autenticar usuarios, manter cadastros, filmes, sessoes, assentos e ingressos.
- `REDE_CINEMA-FRONT-END`: front-end web estatico que consome a API em `http://localhost:8080`.

## Tecnologias

Back-end:

- Java 17
- Spring Boot 4.1.0
- Spring Web MVC
- Spring Data JPA
- Hibernate
- MySQL
- Maven Wrapper

Front-end:

- HTML5
- CSS3
- JavaScript puro
- LocalStorage
- Lucide icons via CDN
- Fonte Inter via Google Fonts

## Estrutura de pastas

```text
REDE-CINEMA/
├── rede-cinema-api/
│   ├── pom.xml
│   ├── mvnw
│   ├── mvnw.cmd
│   └── src/
│       ├── main/
│       │   ├── java/br/com/redecinema/
│       │   │   ├── controller/
│       │   │   ├── dto/
│       │   │   ├── model/
│       │   │   ├── repository/
│       │   │   ├── DataInitializer.java
│       │   │   └── RedeCinemaApiApplication.java
│       │   └── resources/
│       │       ├── application.properties
│       │       └── db/schema-mysql.sql
│       └── test/
└── REDE_CINEMA-FRONT-END/
    ├── index.html
    ├── programacao.html
    ├── login.html
    ├── cadastro.html
    ├── meus-ingressos.html
    ├── funcionario-login.html
    ├── funcionario.html
    ├── funcionario-filmes.html
    ├── funcionario-vitrine.html
    ├── css/main.css
    ├── js/
    ├── assets/
    ├── lib/
    └── src/
```

## Pre-requisitos

Antes de rodar o projeto, instale ou verifique:

- Java JDK 17 ou superior;
- MySQL Server em execucao;
- navegador web moderno;
- opcionalmente, uma extensao de servidor local, como **Live Server** no VS Code.

O Maven nao precisa estar instalado separadamente, pois o projeto da API possui Maven Wrapper (`mvnw.cmd` no Windows).

## Configuracao do banco de dados

A API esta configurada em:

```text
rede-cinema-api/src/main/resources/application.properties
```

Configuracao atual:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/REDE_CINEMAS?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=America/Sao_Paulo
spring.datasource.username=${DB_USER:root}
spring.datasource.password=${DB_PASSWORD:}
spring.jpa.hibernate.ddl-auto=update
server.port=8080
```

Por padrao, a API tenta conectar no MySQL local com:

- banco: `REDE_CINEMAS`
- usuario: `root`
- senha: definida na variavel de ambiente `DB_PASSWORD` (nao versionar senhas)
- porta MySQL: `3306`
- porta da API: `8080`

Antes de iniciar a API, defina as variaveis de ambiente `DB_PASSWORD` com a senha do MySQL e, opcionalmente, `DB_USER` com o usuario. No PowerShell: `$env:DB_PASSWORD = 'sua_senha_local'`. A classe JDBC do front-end tambem usa essas variaveis.

O banco pode ser criado automaticamente pela URL `createDatabaseIfNotExist=true` e pelas entidades JPA. Tambem existe um script SQL de referencia em:

```text
rede-cinema-api/src/main/resources/db/schema-mysql.sql
```

## Como rodar a API

1. Abra um terminal.
2. Entre na pasta da API:

```powershell
cd C:\Users\windows\Documents\REDE-CINEMA\rede-cinema-api
```

3. Rode o projeto:

```powershell
.\mvnw.cmd spring-boot:run
```

4. Aguarde a aplicacao iniciar na porta `8080`.

Quando a API estiver funcionando, ela ficara disponivel em:

```text
http://localhost:8080
```

Para testar rapidamente no navegador, acesse:

```text
http://localhost:8080/filmes
```

Se retornar uma lista em JSON, a API esta ativa.

## Como rodar o front-end

O front-end fica em:

```text
C:\Users\windows\Documents\REDE-CINEMA\REDE_CINEMA-FRONT-END
```

Opcao simples:

1. Abra a pasta `REDE_CINEMA-FRONT-END`.
2. Abra o arquivo `index.html` no navegador.

Opcao recomendada com servidor local:

1. Abra a pasta `REDE_CINEMA-FRONT-END` no VS Code.
2. Use a extensao **Live Server**.
3. Clique com o botao direito em `index.html`.
4. Escolha **Open with Live Server**.

O front-end chama a API fixa em:

```javascript
const API_URL = 'http://localhost:8080';
```

Por isso, a API precisa estar rodando antes de usar login, cadastro, sessoes, assentos e compra de ingressos.

## Credenciais e dados iniciais

Ao iniciar, a classe `DataInitializer.java` cria dados iniciais quando necessario.

Funcionario padrao:

```text
E-mail: funcionario@vision.com
Senha: 123456
```

Tambem e possivel entrar como funcionario usando CPF, pois o login de funcionario aceita e-mail ou CPF:

```text
CPF: 00000000000
Senha: 123456
```

Filmes iniciais:

- Planeta dos Macacos: O Reinado
- Divertida Mente 2
- Um Lugar Silencioso: Dia Um

Unidades iniciais:

- Cacador
- Videira
- Fraiburgo
- Rio do Sul
- Curitibanos

Para cada unidade, o sistema cria:

- uma sala ativa;
- assentos das fileiras `A` ate `F`;
- 10 assentos por fileira;
- sessoes nos horarios `15:05`, `19:30` e `21:35`;
- valor base de ingresso `32.00`.

## Fluxos do sistema

### Cliente

1. Acessa `index.html`.
2. Escolhe uma unidade.
3. Visualiza filmes em cartaz.
4. Abre a pagina de programacao.
5. Seleciona sessao e assento.
6. Faz login ou cadastro, se ainda nao estiver autenticado.
7. Finaliza compra.
8. Consulta ingressos em `meus-ingressos.html`.

O login de cliente e salvo no `localStorage` com a chave:

```text
usuarioLogado
```

### Funcionario

1. Acessa `funcionario-login.html`.
2. Entra com o funcionario padrao ou outro funcionario cadastrado.
3. Acessa `funcionario.html`.
4. Pode acessar:
   - atendimento;
   - cadastro de filmes;
   - edicao da vitrine.

O login de funcionario usa as chaves:

```text
visionFuncionarioLogado
visionFuncionarioId
visionFuncionarioNome
visionFuncionarioEmail
visionFuncionarioCpf
visionFuncionarioTelefone
visionFuncionarioUnidade
visionFuncionarioCargo
```

### Compra de ingresso

O front-end busca:

- sessoes em `/sessoes`;
- assentos da sala em `/assentos`;
- assentos disponiveis em `/assentos/disponiveis`;
- finaliza a compra em `/ingressos`.

Um assento nao pode ser comprado duas vezes para a mesma sessao. A API valida essa regra antes de salvar o ingresso.

## Documentacao da API

Base URL:

```text
http://localhost:8080
```

Todas as rotas usam `@CrossOrigin("*")`, permitindo chamadas do front-end local.

### Autenticacao

#### Cadastrar cliente

```http
POST /auth/cadastro
```

Body:

```json
{
  "nome": "Maria Silva",
  "cpf": "12345678901",
  "email": "maria@email.com",
  "senha": "123456"
}
```

Validacoes:

- nome com pelo menos 3 caracteres;
- CPF com 11 numeros;
- e-mail nao vazio;
- senha com pelo menos 6 caracteres;
- e-mail e CPF nao podem estar duplicados.

#### Login de cliente

```http
POST /auth/login
```

Body:

```json
{
  "email": "maria@email.com",
  "senha": "123456"
}
```

Resposta:

```json
{
  "idUsuario": 1,
  "nome": "Maria Silva",
  "email": "maria@email.com"
}
```

#### Cadastrar funcionario

```http
POST /auth/funcionario/cadastro
```

Body:

```json
{
  "nome": "Funcionario Caixa",
  "cpf": "00000000000",
  "email": "funcionario@vision.com",
  "telefone": "49999999999",
  "unidade": "Cacador",
  "cargo": "Atendimento",
  "senha": "123456"
}
```

#### Login de funcionario

```http
POST /auth/funcionario/login
```

Body com e-mail:

```json
{
  "email": "funcionario@vision.com",
  "senha": "123456"
}
```

Body com CPF:

```json
{
  "email": "00000000000",
  "senha": "123456"
}
```

### Filmes

#### Listar filmes

```http
GET /filmes
```

#### Buscar filme por ID

```http
GET /filmes/{id}
```

#### Criar filme

```http
POST /filmes
```

Body exemplo:

```json
{
  "tituloOriginal": "Inside Out 2",
  "tituloBrasil": "Divertida Mente 2",
  "duracaoMinutos": 96,
  "classificacaoIndicativa": "Livre",
  "sinopse": "Novas emocoes chegam para transformar a vida de Riley.",
  "imagemPoster": "assets/img/poster/divertida-mente-2.jpeg",
  "imagemDestaque": "assets/img/showcase/divertida-mente-2.png"
}
```

Ao criar um filme, a API tambem cria sessoes padrao para todas as salas cadastradas nos horarios:

- `15:05`
- `19:30`
- `21:35`

#### Atualizar filme

```http
PUT /filmes/{id}
```

#### Excluir filme

```http
DELETE /filmes/{id}
```

Ao excluir, a API remove ingressos e sessoes ligados ao filme antes de apagar o cadastro.

### Sessoes

#### Listar sessoes

```http
GET /sessoes
```

Filtros opcionais:

```http
GET /sessoes?filmeId=1
GET /sessoes?salaId=1
GET /sessoes?unidadeId=1
GET /sessoes?filmeId=1&unidadeId=1
```

#### Criar sessao

```http
POST /sessoes
```

Body:

```json
{
  "idFilme": 1,
  "idSala": 1,
  "inicio": "2026-06-16T19:30:00",
  "fim": "2026-06-16T21:06:00",
  "valorBase": 32.00,
  "idioma": "Dublado",
  "tipoExibicao": "2D",
  "statusSessao": "Aberta"
}
```

### Assentos

#### Listar assentos de uma sala

```http
GET /assentos?salaId=1
```

#### Listar assentos disponiveis por sala e sessao

```http
GET /assentos/disponiveis?salaId=1&sessaoId=1
```

#### Criar assento

```http
POST /assentos
```

Body exemplo:

```json
{
  "sala": {
    "idSala": 1
  },
  "fila": "A",
  "numero": 1,
  "tipoAssento": "Comum",
  "ativo": true
}
```

### Ingressos

#### Listar ingressos

```http
GET /ingressos
```

#### Listar ingressos de um usuario

```http
GET /ingressos?usuarioId=1
```

#### Buscar ingresso por ID

```http
GET /ingressos/{id}
```

#### Comprar ingresso

```http
POST /ingressos
```

Body:

```json
{
  "idSessao": 1,
  "idAssento": 1,
  "idUsuario": 1,
  "valorPago": 32.00
}
```

Resposta:

```json
{
  "idIngresso": 1,
  "status": "Vendido"
}
```

Regra importante:

- se o assento ja estiver vendido para a sessao escolhida, a API retorna erro com a mensagem `Assento ja reservado para esta sessao.`

### Cadastros auxiliares

#### Redes

```http
GET /cadastros/redes
POST /cadastros/redes
GET /cadastros/redes/{id}
```

#### Unidades

```http
GET /cadastros/unidades
GET /cadastros/redes/{idRede}/unidades
POST /cadastros/unidades
```

#### Salas

```http
GET /cadastros/salas
GET /cadastros/salas?unidadeId=1
POST /cadastros/salas
```

#### Generos

```http
GET /cadastros/generos
POST /cadastros/generos
```

#### Pessoas

```http
GET /cadastros/pessoas
POST /cadastros/pessoas
```

#### Funcoes

```http
GET /cadastros/funcoes
POST /cadastros/funcoes
```

### Equipe de filme

#### Vincular pessoa e funcao a um filme

```http
POST /filmes/{idFilme}/equipe
```

Body:

```json
{
  "idPessoa": 1,
  "idFuncao": 1,
  "personagem": "Nome do personagem"
}
```

## Modelo de dados

Principais entidades:

- `RedeCinema`: rede principal de cinemas.
- `CinemaUnidade`: unidade fisica vinculada a uma rede.
- `CinemaEmail`: e-mails de contato da unidade.
- `CinemaTelefone`: telefones de contato da unidade.
- `Sala`: sala de exibicao vinculada a uma unidade.
- `Assento`: assento vinculado a uma sala.
- `Filme`: cadastro de filme.
- `Genero`: genero cinematografico.
- `Pessoa`: pessoa participante da equipe do filme.
- `Funcao`: funcao da pessoa no filme, como ator, diretor ou roteirista.
- `FilmePessoaFuncao`: vinculo entre filme, pessoa e funcao.
- `Sessao`: exibicao de um filme em uma sala e horario.
- `Ingresso`: compra de assento para uma sessao.
- `Usuario`: cliente do sistema.
- `Funcionario`: usuario interno da area de funcionario.

Relacionamentos principais:

- uma rede possui varias unidades;
- uma unidade possui varias salas;
- uma sala possui varios assentos;
- um filme possui varias sessoes;
- uma sessao pertence a uma sala e a um filme;
- um ingresso pertence a uma sessao, a um assento e a um usuario;
- um filme pode ter pessoas vinculadas a funcoes por meio de `FilmePessoaFuncao`.

## Arquivos principais

### API

- `RedeCinemaApiApplication.java`: classe principal da aplicacao Spring Boot.
- `DataInitializer.java`: cria dados iniciais e atualiza a agenda das sessoes para a data atual.
- `application.properties`: configuracao de banco, JPA e porta.
- `schema-mysql.sql`: script SQL de referencia para criacao das tabelas.
- `controller/`: rotas REST.
- `dto/`: objetos de entrada e saida da API.
- `model/`: entidades JPA.
- `repository/`: interfaces de acesso ao banco.

### Front-end

- `index.html`: pagina inicial, vitrine, filmes e unidades.
- `programacao.html`: detalhes do filme, sessoes, assentos e compra.
- `login.html`: login de cliente.
- `cadastro.html`: cadastro de cliente.
- `meus-ingressos.html`: listagem de ingressos do cliente logado.
- `funcionario-login.html`: login ou cadastro de funcionario.
- `funcionario.html`: painel de atendimento do funcionario.
- `funcionario-filmes.html`: cadastro e exclusao de filmes.
- `funcionario-vitrine.html`: edicao local da vitrine.
- `css/main.css`: estilos globais.
- `js/app.js`: logica da pagina inicial.
- `js/programacao.js`: logica da programacao, sessoes, assentos e compra.
- `js/login.js`: login de cliente.
- `js/cadastro.js`: cadastro de cliente.
- `js/meus-ingressos.js`: ingressos comprados.
- `js/funcionario-login.js`: login/cadastro de funcionario.
- `js/funcionario.js`: painel do funcionario.
- `js/funcionario-filmes.js`: CRUD parcial de filmes.
- `js/funcionario-vitrine.js`: configuracao local da vitrine.
- `js/conta.js`: controle visual da conta logada.

## Solucoes para problemas comuns

### A API nao conecta no banco

Verifique:

- se o MySQL esta aberto;
- se a porta `3306` esta correta;
- se usuario e senha batem com `application.properties`;
- se o usuario MySQL tem permissao para criar banco.

### O front-end nao carrega filmes da API

Verifique:

- se a API esta rodando em `http://localhost:8080`;
- se `/filmes` abre no navegador;
- se o navegador nao bloqueou chamadas locais;
- se o arquivo JS continua com `API_URL = 'http://localhost:8080'`.

### Login de funcionario nao funciona

Use as credenciais iniciais:

```text
funcionario@vision.com
123456
```

ou:

```text
00000000000
123456
```

### Assento aparece indisponivel

O assento fica indisponivel quando ja existe ingresso vendido para a mesma sessao e assento.

### Porta 8080 ocupada

Altere a porta em:

```properties
server.port=8080
```

Depois ajuste tambem o `API_URL` nos arquivos JavaScript do front-end para apontar para a nova porta.

## Observacoes finais

- As senhas sao salvas como texto simples no projeto atual (`senhaHash` recebe a senha diretamente). Em ambiente real, use hash seguro, como BCrypt.
- O front-end usa `localStorage`; portanto, limpar dados do navegador remove login, unidade selecionada e ajustes locais da vitrine.
- A vitrine editada pelo funcionario e armazenada localmente no navegador e nao no banco.
- A API atual nao usa JWT ou sessao de servidor; o controle de login e feito pelo front-end com os dados retornados pela API.

</details>
