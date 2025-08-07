# Sumsub WebSDK Integration (Node.js + Express)

Questo progetto dimostra come integrare il WebSDK di Sumsub con una backend API Node.js/Express e un frontend HTML statico.

## 📦 Requisiti

- Node.js >= 18
- Sumsub account con `APP_TOKEN` e `SECRET_KEY`
- GitHub account

## 🚀 Avvio rapido

### 1. Clona o inizializza il progetto

```bash
git init
```

### 2. Installa le dipendenze

```bash
npm install
```

### 3. Crea il file .env

```env
SUMSUB_APP_TOKEN=your_app_token_here
SUMSUB_SECRET_KEY=your_secret_key_here
SUMSUB_LEVEL_NAME=basik-level-key #nome del livello di verifica KYC impostato in Sumsub
```

### 4. Avvia il server

```bash
npm start
```

Apri il browser su http://localhost:3000

### 📁 Struttura

```bash
sumsub-demo/
├── public/                  # HTML statici
│   └── index.html
├── server.js                # API Node.js per token
├── .env                     # Credenziali Sumsub
├── package.json
└── README.md
```

### 🔐 Sicurezza

Non esporre mai SECRET_KEY o APP_TOKEN nel frontend. Le richieste verso Sumsub devono sempre passare dal backend.

### 🛠️ API disponibili

POST /api/token → genera un access token da usare nel WebSDK
