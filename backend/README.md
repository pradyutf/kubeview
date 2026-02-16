# KubeView Backend

Backend API server for KubeView Platform - connects to Kubernetes clusters and provides REST API.

## Tech Stack

- **Node.js** - JavaScript runtime
- **TypeScript** - Type-safe development
- **Express** - Web framework
- **@kubernetes/client-node** - Official Kubernetes client

## Prerequisites

- Node.js 20+ LTS
- Docker Desktop with Kubernetes enabled
- kubectl configured (kubeconfig at `~/.kube/config`)

## Setup

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Start development server
npm run dev
```

## API Endpoints

### Health Check
```
GET /health
```

### Cluster Info
```
GET /api/cluster
```

### Namespaces
```
GET /api/namespaces
```

### Pods
```
GET /api/pods?namespace=default
GET /api/pods/:name?namespace=default
```

### Deployments
```
GET /api/deployments?namespace=default
```

### Services
```
GET /api/services?namespace=default
```

### Nodes
```
GET /api/nodes
```

## Development

```bash
# Run in development mode (with hot reload)
npm run dev

# Type check
npm run type-check

# Build for production
npm run build

# Run production build
npm start
```

## Environment Variables

See `.env.example` for configuration options.

## Testing

```bash
# Test health endpoint
curl http://localhost:3001/health

# Test cluster connection
curl http://localhost:3001/api/cluster

# Test namespaces
curl http://localhost:3001/api/namespaces
```
