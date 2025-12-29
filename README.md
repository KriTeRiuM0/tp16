# TP16 - Client React avec Apollo GraphQL

<div align="center">

```
     ⚛️ React + 🚀 Apollo Client + 📊 GraphQL
                    ═══════════
           Frontend Moderne pour API GraphQL
```

</div>

---

## 🎯 Concept

Application **React** utilisant **Apollo Client** pour consommer l'API GraphQL du TP15 avec gestion de cache et état réactif.

## 🧰 Stack

| Technologie | Rôle |
|-------------|------|
| React 18 | UI Components |
| Apollo Client | GraphQL Client |
| Tailwind CSS | Styling |
| Vite | Build Tool |

## 📁 Architecture

```
src/
├── components/
│   ├── CompteList.js          # Affichage liste (useQuery)
│   ├── AddCompte.js           # Formulaire (useMutation)
│   └── CompteStats.js         # Statistiques
│
├── graphql/
│   ├── queries.js             # GET_ALL_COMPTES, GET_BY_ID
│   └── mutations.js           # SAVE_COMPTE
│
├── apollo/
│   └── client.js              # Configuration Apollo
│
└── App.js                     # Routing + Context
```

## ⚙️ Configuration Apollo

```javascript
// apollo/client.js
import { ApolloClient, InMemoryCache } from '@apollo/client';

const client = new ApolloClient({
  uri: 'http://localhost:8080/graphql',  // Backend TP15
  cache: new InMemoryCache()
});
```

## 🎣 Hooks Apollo

### useQuery - Lecture
```javascript
const { loading, error, data } = useQuery(GET_ALL_COMPTES);
// Gestion automatique du loading/error/data
```

### useMutation - Écriture
```javascript
const [saveCompte, { loading }] = useMutation(SAVE_COMPTE);
saveCompte({ variables: { solde: 1000, type: "EPARGNE" } });
```

## 🚀 Lancement

```bash
# 1. Backend GraphQL (TP15)
cd ../TP15 && mvn spring-boot:run

# 2. Frontend React
npm install
npm run dev
```

**App**: http://localhost:5173

## 📸 Interface

### Liste des comptes
![Liste](img.png)

### Transaction créée
![Transaction](img_1.png)

### Historique
![Historique](img_2.png)

---
*TP16 - React + Apollo = ❤️ GraphQL*
