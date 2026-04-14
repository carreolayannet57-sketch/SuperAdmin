# Script de compilación para LigaMaster
# Este script instala dependencias y compila ambos proyectos

param(
    [string]$action = "build"
)

$backendPath = ".\ligamaster-backend"
$frontendPath = ".\ligamaster-fronted"

function Install-Dependencies {
    Write-Host "========================================" -ForegroundColor Green
    Write-Host "Instalando dependencias..." -ForegroundColor Yellow
    Write-Host "========================================" -ForegroundColor Green
    
    Write-Host "`n📦 Backend..." -ForegroundColor Cyan
    Set-Location $backendPath
    npm install
    Set-Location ..
    
    Write-Host "`n📦 Frontend..." -ForegroundColor Cyan
    Set-Location $frontendPath
    npm install
    Set-Location ..
}

function Build-Frontend {
    Write-Host "`n========================================" -ForegroundColor Green
    Write-Host "Compilando Frontend..." -ForegroundColor Yellow
    Write-Host "========================================" -ForegroundColor Green
    
    Set-Location $frontendPath
    npm run build
    Set-Location ..
    
    Write-Host "`n✅ Frontend compilado exitosamente" -ForegroundColor Green
}

function Start-Development {
    Write-Host "`n========================================" -ForegroundColor Green
    Write-Host "Iniciando modo desarrollo..." -ForegroundColor Yellow
    Write-Host "========================================" -ForegroundColor Green
    
    Write-Host "`n🚀 Frontend en: http://localhost:5173" -ForegroundColor Cyan
    Write-Host "Backend esperando en el puerto 5000" -ForegroundColor Cyan
    
    Set-Location $frontendPath
    npm run dev
}

# Ejecutar según el parámetro
switch ($action) {
    "install" { Install-Dependencies }
    "build" { Build-Frontend }
    "dev" { Start-Development }
    "full" {
        Install-Dependencies
        Build-Frontend
    }
    default {
        Write-Host "Uso: .\build.ps1 [install|build|dev|full]" -ForegroundColor Yellow
        Write-Host "  install - Instalar dependencias" -ForegroundColor Gray
        Write-Host "  build   - Compilar frontend" -ForegroundColor Gray
        Write-Host "  dev     - Iniciar desarrollo" -ForegroundColor Gray
        Write-Host "  full    - Instalar y compilar todo" -ForegroundColor Gray
    }
}
