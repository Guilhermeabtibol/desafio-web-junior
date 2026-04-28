


# 🚀 Desafio Web Júnior - Fametro
### Sistema de Gestão de Clientes com Integração BrasilAPI

Este projeto é uma aplicação **Full Stack** robusta desenvolvida como parte do processo seletivo da Fametro. A solução consiste em um ecossistema completo para cadastro e gestão de clientes, utilizando tecnologias de ponta e infraestrutura escalável.

## 🏗️ Arquitetura e Tecnologias

A aplicação utiliza uma arquitetura de microserviços dockerizada, garantindo isolamento e facilidade de deploy:

- **Frontend:** [Angular 18](https://angular.dev/) - Framework moderno com Standalone Components e Reactive Forms.
- **Backend:** [Laravel 11](https://laravel.com/) - API RESTful poderosa com Eloquent ORM.
- **Banco de Dados:** [Microsoft SQL Server 2022](https://www.microsoft.com/sql-server/) - Banco de dados relacional de padrão corporativo.
- **Infraestrutura:** [Docker](https://www.docker.com/) & Docker Compose para orquestração de containers.
- **Integração:** [BrasilAPI](https://brasilapi.com.br/) para busca automática de endereços via CEP.

## 🛠️ Funcionalidades

- [x] **CRUD Completo:** Listagem, Cadastro, Edição e Exclusão de clientes.
- [x] **Busca de CEP Inteligente:** Preenchimento automático de Logradouro, Bairro, Cidade e UF ao digitar o CEP.
- [x] **Interface Responsiva:** Desenvolvida com Bootstrap para garantir usabilidade em qualquer dispositivo.
- [x] **Feedback ao Usuário:** Spinners de carregamento e alertas de sucesso/erro.
- [x] **Segurança:** Validações de formulário tanto no Frontend quanto no Backend.

---

## 📦 Como Executar o Projeto

### Pré-requisitos
* Docker e Docker Compose instalados.
* Git para clonagem do repositório.

### 1. Clonar o Repositório
```bash
git clone [https://github.com/SEU_USUARIO/desafio-web-junior.git](https://github.com/SEU_USUARIO/desafio-web-junior.git)
cd desafio-web-junior
```

### 2. Subir a Infraestrutura (Docker)
Este comando iniciará os containers do Angular, Laravel e SQL Server simultaneamente:
```bash
docker-compose up -d --build
```

### 3. Configuração do Backend (API)
Com os containers rodando, execute os comandos de inicialização do Laravel:
```bash
# Instalar dependências do PHP
docker exec -it laravel_api composer install

# Gerar chave única da aplicação
docker exec -it laravel_api php artisan key:generate

# Rodar as migrações para criar as tabelas no SQL Server
docker exec -it laravel_api php artisan migrate
```

---

## 🔗 Endpoints e Acessos Localhost

| Serviço | URL | Descrição |
| :--- | :--- | :--- |
| **Frontend** | [http://localhost:4200](http://localhost:4200) | Interface principal do sistema |
| **Backend API** | [http://localhost:8000/api/clientes](http://localhost:8000/api/clientes) | Endpoint principal da API |
| **Banco de Dados** | `localhost, 1433` | SQL Server (Acesso via DBeaver/Azure Data Studio) |

---

## 🔍 Comandos Úteis para Validação

**Verificar logs do sistema:**
```bash
docker-compose logs -f
```

**Consultar o Banco de Dados via Terminal:**
```bash
docker exec -it sqlserver_clientes /opt/mssql-tools18/bin/sqlcmd \
-S localhost -U sa -P 'YourStrong!Passw0rd' -C -d clientes_db \
-Q "SELECT id, nome, documento, email, cidade FROM clientes;"
```

---

## 👤 Desenvolvedor

**Guilherme Abtibol** 🎓 Estudante de Engenharia de Software - 5º Período (Fametro)  
📧 [guiabtibol@gmail.com](mailto:guiabtibol@gmail.com)  
📍 Manaus, AM

---
*Projeto desenvolvido para fins avaliativos - Processo Seletivo Fametro.*
