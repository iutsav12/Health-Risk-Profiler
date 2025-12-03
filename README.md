# AI Health Risk Profiler

A production-ready DevOps project that analyzes health survey data (text or image) to generate risk profiles and recommendations.

## 🚀 Features

- **OCR Text Extraction**: Parse survey data from images using Tesseract.js
- **Risk Analysis**: Rule-based engine for health risk assessment
- **Guardrails**: Robust validation and error handling
- **DevOps Ready**: Docker, Kubernetes, CI/CD pipeline included
- **Observability**: Structured logging (Winston) + Prometheus metrics

## 📦 Tech Stack

- **Runtime**: Node.js 18+
- **Language**: TypeScript
- **Framework**: Express.js
- **OCR**: Tesseract.js
- **Validation**: Zod
- **Logging**: Winston
- **Metrics**: Prometheus (prom-client)
- **Container**: Docker (Multi-stage build)
- **Orchestration**: Kubernetes
- **CI/CD**: GitHub Actions

## 🏗️ Project Structure

```
pro/
├── src/
│   ├── controllers/       # API orchestration
│   ├── services/          # Core business logic
│   │   ├── ocr.service.ts
│   │   ├── factor.service.ts
│   │   ├── risk.service.ts
│   │   └── recommendation.service.ts
│   ├── routes/            # Express routes
│   ├── middleware/        # Metrics, error handling
│   ├── utils/             # Logger, helpers
│   └── types/             # TypeScript interfaces
├── k8s/                   # Kubernetes manifests
├── .github/workflows/     # CI/CD pipeline
├── Dockerfile             # Multi-stage production build
├── docker-compose.yml     # Local development
└── Makefile               # Automation commands
```

## 🛠️ Setup & Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Docker
- Kubernetes cluster

### Installation
```bash
# Install dependencies
npm install

# Build the project
npm run build

# Run in development mode
npm run dev

# Run in production mode
npm start
```

## 🧪 API Usage

### Health Check
```bash
curl http://localhost:3000/health
```

### Analyze Survey (JSON)
```bash
curl -X POST http://localhost:3000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "age": 42,
    "smoker": true,
    "exercise": "rarely",
    "diet": "high sugar"
  }'
```

**Response:**
```json
{
  "risk_level": "high",
  "factors": ["smoking", "poor diet", "low exercise"],
  "recommendations": [
    "Quit smoking immediately. Consult a doctor for cessation programs.",
    "Reduce sugar and processed food intake. Increase vegetables and fruits.",
    "Aim for at least 30 minutes of moderate activity daily, like walking."
  ],
  "status": "ok"
}
```

### Analyze Survey (Image)
```bash
curl -X POST http://localhost:3000/api/analyze \
  -F "file=@survey_form.png"
```

## 🐳 Docker

### Build Image
```bash
docker build -t health-risk-profiler .
```

### Run Container
```bash
docker run -p 3000:3000 health-risk-profiler
```

### Docker Compose (Development)
```bash
docker-compose up
```

## ☸️ Kubernetes Deployment

```bash
# Apply all manifests
kubectl apply -f k8s/

# Or use Makefile
make deploy
```

## 📊 Observability

### Prometheus Metrics
Access metrics at: `http://localhost:3000/metrics`

Exposed metrics:
- HTTP request duration histogram
- Process CPU/Memory usage
- Node.js event loop lag

### Logs
Structured JSON logs written to:
- `combined.log` - All logs
- `error.log` - Error logs only
- Console (development)

## 🔧 Available Commands (Makefile)

```bash
make build         # Build TypeScript
make test          # Run tests
make docker-build  # Build Docker image
make deploy        # Deploy to Kubernetes
```

## 🛡️ Guardrails & Error Handling

- **Incomplete Data**: Returns 422 status when >50% fields missing
- **Invalid Input**: Zod schema validation
- **OCR Failures**: Graceful error handling with logging
- **Type Safety**: Strict TypeScript configuration

## 📝 API Reference

### POST /api/analyze

**Input (JSON):**
```typescript
{
  age?: number;
  smoker?: boolean;
  exercise?: string;
  diet?: string;
}
```

**Input (Image):**
- Form field name: `file`
- Supported formats: PNG, JPG
- Max size: 5MB

**Success Response (200):**
```typescript
{
  risk_level: 'low' | 'medium' | 'high';
  factors: string[];
  recommendations: string[];
  status: 'ok';
  parsed_data: ParsedData;
}
```

**Incomplete Profile (422):**
```typescript
{
  status: 'incomplete_profile';
  reason: string;
  missing_fields: string[];
  confidence: number;
}
```

## 🚦 CI/CD Pipeline

GitHub Actions workflow (`.github/workflows/ci.yml`):
1. Install dependencies
2. Lint code
3. Build TypeScript
4. Run tests
5. Build Docker image

## 🏆 Production Best Practices

✅ Multi-stage Docker build for smaller images  
✅ Non-root user in containers  
✅ Resource limits in Kubernetes  
✅ Health checks & readiness probes  
✅ Structured logging for log aggregation  
✅ Prometheus metrics for monitoring  
✅ Type-safe codebase with strict TypeScript  
✅ Input validation with Zod schemas  

## 📄 License

MIT

## 👨‍💻 Developer Notes

This project demonstrates enterprise-grade DevOps practices:
- Clean architecture with separation of concerns
- Dependency injection ready
- Easy to extend with new risk factors
- Can swap rule-based engine with LLM calls
- Infrastructure as Code (IaC) included
