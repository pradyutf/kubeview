```mermaid
---
title: KubeView Platform - System Architecture
---
graph TB
    subgraph "Client Layer"
        Browser[Web Browser<br/>Chrome/Firefox/Safari]
    end
    
    subgraph "Frontend - Next.js Application"
        UI[User Interface<br/>React Components]
        State[State Management<br/>React Hooks]
        APIClient[API Client<br/>Fetch/Axios]
    end
    
    subgraph "Backend - Node.js Server"
        Express[Express Server<br/>REST API]
        K8sClient[Kubernetes Client<br/>@kubernetes/client-node]
        Auth[Authentication<br/>Middleware]
        DataTransform[Data Transformation<br/>Format & Filter]
    end
    
    subgraph "External System"
        K8sAPI[Kubernetes API Server<br/>Docker Desktop / Cloud]
        K8sCluster[Kubernetes Cluster<br/>Namespaces, Pods, Services, etc.]
    end
    
    Browser -->|HTTP/HTTPS| UI
    UI --> State
    State --> APIClient
    
    APIClient -->|REST API<br/>GET /api/namespaces<br/>GET /api/pods| Express
    
    Express --> Auth
    Auth --> K8sClient
    K8sClient --> DataTransform
    
    K8sClient -->|Kubernetes API Calls<br/>kubectl equivalent| K8sAPI
    K8sAPI --> K8sCluster
    
    K8sCluster -.->|Response Data| K8sAPI
    K8sAPI -.->|JSON Response| K8sClient
    DataTransform -.->|Formatted Data| Express
    Express -.->|JSON Response| APIClient
    APIClient -.->|Update State| State
    State -.->|Re-render| UI
    
    style Browser fill:#e1f5ff
    style UI fill:#bbdefb
    style Express fill:#c8e6c9
    style K8sAPI fill:#fff9c4
    style K8sCluster fill:#ffecb3
    
    classDef frontend fill:#e3f2fd
    classDef backend fill:#e8f5e9
    classDef external fill:#fff8e1
```

## Architecture Components

### 1. Client Layer
- **Web Browser**: User interface accessed via modern browsers
- **Responsive Design**: Works on desktop and tablet devices

### 2. Frontend (Next.js)
- **UI Components**: React-based interface with Tailwind CSS
- **State Management**: React hooks for local and global state
- **API Client**: Handles HTTP requests to backend
- **Real-time Updates**: Polling mechanism for live data

### 3. Backend (Node.js)
- **Express Server**: RESTful API endpoints
- **Kubernetes Client**: Official library for K8s API interaction
- **Authentication**: Validates kubeconfig and manages sessions
- **Data Transformation**: Formats K8s data for frontend consumption

### 4. External System
- **Kubernetes API**: Standard K8s REST API
- **Cluster Resources**: Actual workloads (pods, deployments, services)

## Communication Flow

1. User interacts with web interface
2. Frontend sends HTTP request to backend
3. Backend authenticates and validates request
4. Backend calls Kubernetes API via official client
5. K8s API returns cluster data
6. Backend transforms and filters data
7. Frontend receives JSON response
8. UI updates to reflect current state

## Technology Choices

- **Frontend**: Next.js 15 (SSR, App Router, optimization)
- **Backend**: Node.js + Express (async I/O, simple API)
- **K8s Integration**: @kubernetes/client-node (official, full coverage)
- **Styling**: Tailwind CSS + Shadcn UI (utility-first, accessible)
- **Language**: TypeScript (type safety across the stack)
