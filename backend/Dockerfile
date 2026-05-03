FROM php:8.4-apache

# Instalar dependências do sistema e extensões PHP
# 1. Instalar dependências básicas (Note a troca para libodbc2)
RUN apt-get update && apt-get install -y \
    gnupg \
    curl \
    unzip \
    libxml2-dev \
    libssl-dev \
    libodbc2 \
    odbcinst \
    unixodbc \
    unixodbc-dev \
    && rm -rf /var/lib/apt/lists/*

# 2. Instalar drivers da Microsoft sem usar apt-key
RUN curl -fsSL https://packages.microsoft.com/keys/microsoft.asc | gpg --dearmor -o /usr/share/keyrings/microsoft-prod.gpg \
    && curl https://packages.microsoft.com/config/debian/12/prod.list > /etc/apt/sources.list.d/mssql-release.list \
    && apt-get update \
    && ACCEPT_EULA=Y apt-get install -y msodbcsql18 mssql-tools18 \
    && echo 'export PATH="$PATH:/opt/mssql-tools18/bin"' >> ~/.bashrc \
    && rm -rf /var/lib/apt/lists/*

RUN docker-php-ext-install pdo pdo_mysql xml
# Se precisar do SQL Server especificamente:
RUN pecl install sqlsrv pdo_sqlsrv \
    && docker-php-ext-enable sqlsrv pdo_sqlsrv

# Instalar extensões básicas (Removido o pdo_xml que não existe)
RUN docker-php-ext-install pdo_mysql dom xml simplexml

# Instalar drivers para SQL Server
RUN curl -sSLo /tmp/sqlsrv.deb https://packages.microsoft.com/debian/11/prod/pool/main/m/msodbcsql17/msodbcsql17_17.10.5.1-1_amd64.deb \
    && ACCEPT_EULA=Y dpkg -i /tmp/sqlsrv.deb \
    && apt-get update \
    && apt-get install -y unixodbc-dev \
    && pecl install sqlsrv pdo_sqlsrv \
    && docker-php-ext-enable sqlsrv pdo_sqlsrv

# Instalar Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html

# Copiar código
COPY . .

# Instalar dependências PHP
RUN composer install --no-interaction --optimize-autoloader

# Configurar permissões
RUN chown -R www-data:www-data storage bootstrap/cache
RUN chmod -R 775 storage bootstrap/cache

EXPOSE 8000

# --- NOVAS LINHAS ---
# Copiar script de entrypoint
COPY docker-entrypoint.sh /usr/local/bin/
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

ENTRYPOINT ["docker-entrypoint.sh"]
CMD ["php", "artisan", "serve", "--host=0.0.0.0", "--port=8000"]