# GraphQL

Learning projects built with Apollo Server 4.

| Folder | What it is |
| --- | --- |
| `basics/` | In-memory products API: queries, mutations, nested fields with arguments |
| `mongo-integration/` | Same API backed by MongoDB via Mongoose |

## basics

```bash
cd basics
npm install
npm start      # http://localhost:4000
npm test       # resolver tests (Node's built-in test runner, Node 20+)
```

## mongo-integration

Create `mongo-integration/.env`:

```
MONGODB_URI=mongodb://localhost:27017/graphql-demo
```

```bash
cd mongo-integration
npm install
npm start      # http://localhost:4000
```
