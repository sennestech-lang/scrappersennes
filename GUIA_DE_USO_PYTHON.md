# Guia de Instalação - SennesScrapper Backend (Python)

Para que o SennesScrapper busque dados REAIS (Google Maps e LinkedIn), você precisa rodar o servidor Python localmente.

## Pré-requisitos
1. Python 3.8 ou superior instalado.
2. Google Chrome instalado.

## Passo a Passo

1. **Abra o terminal** na pasta `backend` deste projeto.

2. **Crie um ambiente virtual** (opcional, mas recomendado):
   ```bash
   python -m venv venv
   # Windows:
   venv\Scripts\activate
   # Mac/Linux:
   source venv/bin/activate
   ```

3. **Instale as dependências**:
   ```bash
   pip install flask flask-cors playwright
   ```

4. **Instale os navegadores do Playwright**:
   ```bash
   playwright install chromium
   ```

5. **Inicie o Servidor**:
   ```bash
   python app.py
   ```

   Você verá a mensagem: `SennesScrapper Backend Running on Port 5000...`

6. **Use o Site**:
   Agora, no navegador onde o site está rodando, faça uma busca. O frontend vai se conectar automaticamente ao seu Python local e trazer dados reais.

## Funcionalidades do Robô
- **Rota `/api/scrape`**: Abre o Google Maps, rola a página e extrai empresas.
- **Rota `/api/people`**: Faz buscas avançadas no Google (Dorks) para encontrar perfis do LinkedIn que batem com os filtros de Cargo e Empresa.
