#!/bin/bash
set -e

echo "🔄 Iniciando entrypoint do Laravel..."

# Função para aguardar o SQL Server ficar disponível
wait_for_sqlserver() {
    echo "⏳ Aguardando SQL Server em sqlserver:1433..."
    until /opt/mssql-tools18/bin/sqlcmd -S sqlserver -U sa -P 'YourStrong!Passw0rd' -C -Q "SELECT 1" > /dev/null 2>&1; do
        sleep 2
    done
    echo "✅ SQL Server está respondendo."
}

# Função para criar o banco de dados se não existir
create_database_if_not_exists() {
    local dbname="$1"
    echo "🔍 Verificando se o banco '$dbname' existe..."
    local exists=$(/opt/mssql-tools18/bin/sqlcmd -S sqlserver -U sa -P 'YourStrong!Passw0rd' -C -Q "
        IF EXISTS (SELECT name FROM sys.databases WHERE name = N'$dbname')
            SELECT 1 ELSE SELECT 0" -h -1 2>/dev/null | tr -d '[:space:]')
    
    if [ "$exists" = "1" ]; then
        echo "✅ Banco '$dbname' já existe."
    else
        echo "📦 Criando banco '$dbname'..."
        /opt/mssql-tools18/bin/sqlcmd -S sqlserver -U sa -P 'YourStrong!Passw0rd' -C -Q "
            CREATE DATABASE [$dbname];
            ALTER DATABASE [$dbname] SET READ_COMMITTED_SNAPSHOT ON;"
        echo "✅ Banco '$dbname' criado com sucesso."
    fi
}

# Aguarda SQL Server
wait_for_sqlserver

# Cria o banco clientes_db se necessário
create_database_if_not_exists "clientes_db"

# Agora o Laravel pode se conectar sem erro
echo "⏳ Aguardando banco ficar acessível via Laravel..."
until php artisan db:monitor > /dev/null 2>&1; do
    sleep 2
done
echo "✅ Banco de dados disponível para o Laravel!"

# Copia .env se não existir
if [ ! -f ".env" ]; then
    echo "📄 Criando .env a partir do .env.example"
    cp .env.example .env
fi

# Instala dependências PHP se vendor estiver vazio
if [ ! -d "vendor" ] || [ ! -f "vendor/autoload.php" ]; then
    echo "📦 Instalando dependências PHP..."
    composer install --no-interaction --optimize-autoloader
fi

# Gera chave da aplicação se não existir
if ! grep -q "^APP_KEY=" .env || [ -z "$(grep '^APP_KEY=' .env | cut -d'=' -f2)" ]; then
    echo "🔑 Gerando APP_KEY..."
    php artisan key:generate --force
fi

# Executa migrations
echo "🔄 Executando migrations..."
php artisan migrate --force

# Executa o comando final (php artisan serve)
echo "🚀 Iniciando servidor Laravel..."
exec "$@"