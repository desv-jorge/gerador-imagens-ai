# Usa a imagem oficial do Python 3.10 como base leve (slim)
FROM python:3.10-slim

# Define o diretório de trabalho dentro do contêiner
WORKDIR /app

# Copia os arquivos de dependência
COPY requirements.txt .

# Instala as dependências listadas no requirements.txt
RUN pip install --no-cache-dir -r requirements.txt

# Copia todo o código para o contêiner
COPY . .

# Comando obrigatório para rodar a aplicação em produção com o Gunicorn
# Escuta as requisições em $PORT, que o Cloud Run define
CMD exec gunicorn --bind :$PORT --workers 1 --threads 8 --timeout 0 app:app
