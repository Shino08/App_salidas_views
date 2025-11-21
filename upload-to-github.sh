#!/bin/bash

# Script para subir Salidas v2 a GitHub
# Ejecuta este script después de crear el repositorio en GitHub

echo "🚀 Script de Subida a GitHub - Salidas v2"
echo "=========================================="
echo ""

# Colores
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Verificar que estamos en el directorio correcto
if [ ! -f "app.js" ]; then
    echo "❌ Error: Este script debe ejecutarse desde el directorio v2"
    exit 1
fi

echo -e "${BLUE}📋 Estado actual del repositorio:${NC}"
git status
echo ""

# Solicitar nombre de usuario de GitHub
echo -e "${YELLOW}Por favor, ingresa tu nombre de usuario de GitHub:${NC}"
read -p "Usuario: " GITHUB_USER

if [ -z "$GITHUB_USER" ]; then
    echo "❌ Error: Debes ingresar un nombre de usuario"
    exit 1
fi

# Nombre del repositorio
REPO_NAME="salidas-app-v2"

echo ""
echo -e "${BLUE}📦 Configuración:${NC}"
echo "Usuario: $GITHUB_USER"
echo "Repositorio: $REPO_NAME"
echo "URL: https://github.com/$GITHUB_USER/$REPO_NAME"
echo ""

# Confirmar
echo -e "${YELLOW}¿Has creado el repositorio en GitHub? (s/n)${NC}"
read -p "Respuesta: " CONFIRM

if [ "$CONFIRM" != "s" ] && [ "$CONFIRM" != "S" ]; then
    echo ""
    echo "⚠️  Por favor, crea el repositorio primero:"
    echo "   1. Ve a https://github.com/new"
    echo "   2. Nombre: $REPO_NAME"
    echo "   3. Descripción: App móvil para compartir gastos equitativamente"
    echo "   4. Público"
    echo "   5. NO inicialices con README"
    echo "   6. Crea el repositorio"
    echo ""
    echo "Luego ejecuta este script nuevamente."
    exit 0
fi

# Verificar si ya existe un remote
if git remote | grep -q "origin"; then
    echo -e "${YELLOW}⚠️  Ya existe un remote 'origin'. ¿Deseas reemplazarlo? (s/n)${NC}"
    read -p "Respuesta: " REPLACE
    
    if [ "$REPLACE" = "s" ] || [ "$REPLACE" = "S" ]; then
        git remote remove origin
        echo "✅ Remote anterior eliminado"
    else
        echo "❌ Operación cancelada"
        exit 0
    fi
fi

# Agregar remote
echo ""
echo -e "${BLUE}🔗 Agregando repositorio remoto...${NC}"
git remote add origin "https://github.com/$GITHUB_USER/$REPO_NAME.git"

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Remote agregado exitosamente${NC}"
else
    echo "❌ Error al agregar remote"
    exit 1
fi

# Subir código
echo ""
echo -e "${BLUE}📤 Subiendo código a GitHub...${NC}"
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo -e "${GREEN}🎉 ¡Código subido exitosamente!${NC}"
    echo ""
    echo "📍 Tu repositorio está en:"
    echo "   https://github.com/$GITHUB_USER/$REPO_NAME"
    echo ""
    echo "🌐 Para habilitar GitHub Pages:"
    echo "   1. Ve a https://github.com/$GITHUB_USER/$REPO_NAME/settings/pages"
    echo "   2. Source: Deploy from branch 'main'"
    echo "   3. Folder: / (root)"
    echo "   4. Guarda"
    echo ""
    echo "   Tu app estará en:"
    echo "   https://$GITHUB_USER.github.io/$REPO_NAME/"
    echo ""
else
    echo ""
    echo "❌ Error al subir el código"
    echo ""
    echo "Posibles soluciones:"
    echo "1. Verifica que el repositorio exista en GitHub"
    echo "2. Verifica tu autenticación con GitHub"
    echo "3. Intenta: git push -u origin main --force"
    exit 1
fi
