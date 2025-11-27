# Guia de Instalação - SennesScrapper Backend (Python)

Para que o software extraia **dados reais** da internet (Google Maps, LinkedIn, etc.) e envie e-mails de verdade, você precisa rodar o "motor" Python na sua máquina.

## Pré-requisitos
1. Instale o **Python** (versão 3.8 ou superior): [python.org](https://www.python.org/downloads/)
2. Durante a instalação, marque a opção **"Add Python to PATH"**.

## Passo a Passo

### 1. Preparar a Pasta
Abra a pasta `backend` que está dentro dos arquivos do projeto.

### 2. Instalar Dependências
Abra o terminal (CMD ou PowerShell) dentro da pasta `backend` e execute:

```bash
pip install -r requirements.txt
```

### 3. Instalar Navegadores do Robô
O Playwright precisa baixar os navegadores para funcionar. Execute:

```bash
playwright install chromium
```

### 4. Rodar o Servidor
Execute o comando:

```bash
python app.py
```

Você verá a mensagem: `Rodando em http://localhost:5000`.

## Como Usar
1. Mantenha essa janela preta (terminal) aberta. Ela é o motor do site.
2. Abra o site (Frontend) no seu navegador (`http://localhost:5173` se estiver desenvolvendo, ou a URL de produção).
3. O ícone "Python" no topo do site ficará **Verde (Online)**.
4. Agora todas as buscas em "Empresas", "Pessoas" e "WhatsApp" trarão dados reais do Google.

## Dicas para Extração em Massa (Brasil Todo)
- **Google Maps**: O Google limita a visualização a ~120 resultados por busca. Para pegar "Brasil Todo", você deve fazer buscas por cidade. Ex: "Dentistas em São Paulo", depois "Dentistas em Rio de Janeiro". O software acumula os dados na tabela.
- **WhatsApp**: Use termos criativos no filtro de Nicho. Ex: "Vendas", "Atendimento", "Comercial".
