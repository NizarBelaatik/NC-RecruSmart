# PowerShell script to deploy RecruSmart to Kubernetes
# Run this script from the project root directory

Write-Host "Deploying RecruSmart to Kubernetes..." -ForegroundColor Green

# Check if kubectl is available
try {
    kubectl version --client | Out-Null
    Write-Host "✓ kubectl is available" -ForegroundColor Green
} catch {
    Write-Host "✗ kubectl is not available. Please install kubectl first." -ForegroundColor Red
    exit 1
}

# Check if Kubernetes cluster is running
try {
    kubectl cluster-info | Out-Null
    Write-Host "✓ Kubernetes cluster is running" -ForegroundColor Green
} catch {
    Write-Host "✗ Kubernetes cluster is not running. Please start Docker Desktop with Kubernetes enabled or use minikube." -ForegroundColor Red
    exit 1
}

# Create namespace if it doesn't exist
Write-Host "Creating namespace..." -ForegroundColor Yellow
kubectl create namespace recrusmart --dry-run=client -o yaml | kubectl apply -f -

# Apply the Kubernetes configuration
Write-Host "Applying Kubernetes configuration..." -ForegroundColor Yellow
kubectl apply -f k8s/recrusmart.yaml

# Wait for deployments to be ready
Write-Host "Waiting for deployments to be ready..." -ForegroundColor Yellow
kubectl wait --for=condition=available --timeout=300s deployment/mongodb -n recrusmart
kubectl wait --for=condition=available --timeout=300s deployment/mysql -n recrusmart
kubectl wait --for=condition=available --timeout=300s deployment/rabbitmq -n recrusmart
kubectl wait --for=condition=available --timeout=300s deployment/consul -n recrusmart

# Show status
Write-Host "Deployment completed! Checking status..." -ForegroundColor Green
kubectl get pods -n recrusmart
kubectl get services -n recrusmart

Write-Host "`nTo access the application:" -ForegroundColor Cyan
Write-Host "1. Frontend: kubectl port-forward service/frontend 3000:80 -n recrusmart" -ForegroundColor White
Write-Host "2. API Gateway: kubectl port-forward service/api-gateway 8080:80 -n recrusmart" -ForegroundColor White
Write-Host "3. Consul UI: kubectl port-forward service/consul 8500:8500 -n recrusmart" -ForegroundColor White 