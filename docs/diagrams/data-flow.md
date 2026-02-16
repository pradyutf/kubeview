```mermaid
---
title: Data Flow - User Views Pods in Namespace
---
sequenceDiagram
    actor User
    participant UI as Frontend UI
    participant API as Backend API
    participant K8s as Kubernetes API
    
    User->>UI: Navigate to "Pods" page
    UI->>UI: Show loading state
    
    UI->>API: GET /api/pods?namespace=default
    Note over UI,API: HTTP Request with namespace param
    
    API->>API: Validate session/auth
    
    API->>K8s: GET /api/v1/namespaces/default/pods
    Note over API,K8s: Official K8s API call
    
    K8s-->>API: Raw pod list (JSON)
    Note over K8s,API: Full K8s objects with metadata
    
    API->>API: Transform data<br/>(extract name, status, age)
    
    API-->>UI: Formatted pod list (JSON)
    Note over API,UI: Simplified response:<br/>[{name, status, containers, age}]
    
    UI->>UI: Update state with pod data
    UI->>UI: Render pod table/cards
    
    UI-->>User: Display pods with status badges
    
    Note over User,K8s: Real-time Updates (every 5 seconds)
    
    loop Every 5 seconds
        UI->>API: GET /api/pods?namespace=default
        API->>K8s: GET /api/v1/namespaces/default/pods
        K8s-->>API: Latest pod data
        API-->>UI: Updated pod list
        UI->>UI: Compare with previous state
        alt Changes detected
            UI->>UI: Update only changed pods
            UI-->>User: Show updated status
        else No changes
            UI->>UI: No re-render needed
        end
    end
```

## Data Flow Scenarios

### 1. Initial Cluster Connection

```mermaid
sequenceDiagram
    actor User
    participant UI as Frontend
    participant API as Backend
    participant K8s as Kubernetes API
    
    User->>UI: Upload kubeconfig file
    UI->>API: POST /api/cluster/connect<br/>{kubeconfig: "..."}
    API->>API: Parse & validate kubeconfig
    API->>K8s: Test connection<br/>GET /api/v1/namespaces
    
    alt Connection Success
        K8s-->>API: Namespace list
        API->>API: Store session/context
        API-->>UI: {success: true, cluster: "..."}
        UI-->>User: Show "Connected" status
    else Connection Failed
        K8s-->>API: Error (timeout/auth failed)
        API-->>UI: {success: false, error: "..."}
        UI-->>User: Show error message
    end
```

### 2. Viewing Namespaces

```mermaid
graph LR
    A[User clicks<br/>"Namespaces"] --> B[Frontend:<br/>GET /api/namespaces]
    B --> C[Backend:<br/>Fetch from session]
    C --> D[K8s API:<br/>GET /api/v1/namespaces]
    D --> E[Backend:<br/>Format data]
    E --> F[Frontend:<br/>Render namespace cards]
    F --> G[User sees<br/>namespace list]
    
    style A fill:#e3f2fd
    style G fill:#e3f2fd
    style B fill:#bbdefb
    style F fill:#bbdefb
    style C fill:#c8e6c9
    style E fill:#c8e6c9
    style D fill:#fff9c4
```

### 3. Error Handling Flow

```mermaid
graph TD
    A[User Action] --> B{API Request}
    B -->|Success| C[Process Response]
    B -->|Network Error| D[Show Connection Error]
    B -->|Auth Error| E[Show Permission Denied]
    B -->|K8s API Error| F[Show Cluster Error]
    
    C --> G{Valid Data?}
    G -->|Yes| H[Update UI]
    G -->|No| I[Show Data Error]
    
    D --> J[Retry Button]
    E --> K[Re-authenticate]
    F --> L[Check Cluster Status]
    I --> M[Log Error]
    
    style A fill:#e3f2fd
    style H fill:#c8e6c9
    style D fill:#ffcdd2
    style E fill:#ffcdd2
    style F fill:#ffcdd2
    style I fill:#ffcdd2
```

## Data Transformation Example

### Raw Kubernetes API Response
```json
{
  "metadata": {
    "name": "nginx-deployment-5d59d67564-abcde",
    "namespace": "default",
    "uid": "long-uuid-string",
    "resourceVersion": "12345",
    "creationTimestamp": "2026-02-16T10:30:00Z",
    ...
  },
  "spec": {
    "containers": [...],
    "volumes": [...],
    ...
  },
  "status": {
    "phase": "Running",
    "conditions": [...],
    ...
  }
}
```

### Transformed Frontend Response
```json
{
  "name": "nginx-deployment-5d59d67564-abcde",
  "namespace": "default",
  "status": "Running",
  "containers": 1,
  "age": "2h",
  "node": "docker-desktop"
}
```

## Performance Optimization

- **Backend caching**: Cache cluster data for 5 seconds
- **Frontend memoization**: React.memo() for pod cards
- **Efficient polling**: Only fetch changed resources
- **Data pagination**: Limit to 100 pods per request
