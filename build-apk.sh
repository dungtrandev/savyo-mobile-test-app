#!/bin/bash

# Savyo App - Quick Build Script
# Tự động build APK Android cho Savyo App

set -e  # Exit on error

echo "🚀 Savyo App - Android APK Builder"
echo "====================================="
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check Java
echo -n "Checking Java... "
if ! command -v java &> /dev/null; then
    echo -e "${RED}❌ Java not found${NC}"
    echo "Please install Java 17+ from: https://adoptium.net/"
    exit 1
fi
JAVA_VERSION=$(java -version 2>&1 | awk -F '"' '/version/ {print $2}' | cut -d'.' -f1)
if [ "$JAVA_VERSION" -lt 17 ]; then
    echo -e "${RED}❌ Java version must be 17 or higher${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Java $JAVA_VERSION${NC}"

# Check Android SDK
echo -n "Checking Android SDK... "
if [ -z "$ANDROID_HOME" ]; then
    echo -e "${RED}❌ ANDROID_HOME not set${NC}"
    echo "Please set ANDROID_HOME environment variable"
    echo "Example: export ANDROID_HOME=/path/to/android-sdk"
    exit 1
fi
if [ ! -d "$ANDROID_HOME" ]; then
    echo -e "${RED}❌ ANDROID_HOME directory not found: $ANDROID_HOME${NC}"
    exit 1
fi
echo -e "${GREEN}✓ $ANDROID_HOME${NC}"

# Navigate to app directory
cd "$(dirname "$0")"
echo ""
echo "📦 Building Savyo App..."
echo ""

# Install dependencies
echo "📥 Installing dependencies..."
if ! command -v yarn &> /dev/null; then
    echo "   Using npm..."
    npm install
else
    echo "   Using yarn..."
    yarn install
fi

# Build React app
echo ""
echo "🔨 Building React app..."
yarn build

# Sync Capacitor
echo ""
echo "🔄 Syncing Capacitor..."
npx cap sync android

# Build Android APK
echo ""
echo "📱 Building Android APK..."
cd android

echo ""
echo "Choose build type:"
echo "1) Debug APK (faster, for testing)"
echo "2) Release APK (optimized, for distribution)"
read -p "Enter choice [1-2]: " choice

case $choice in
    1)
        echo "Building Debug APK..."
        ./gradlew assembleDebug
        APK_PATH="app/build/outputs/apk/debug/app-debug.apk"
        ;;
    2)
        echo "Building Release APK..."
        ./gradlew assembleRelease
        APK_PATH="app/build/outputs/apk/release/app-release.apk"
        ;;
    *)
        echo "Invalid choice. Building Debug APK..."
        ./gradlew assembleDebug
        APK_PATH="app/build/outputs/apk/debug/app-debug.apk"
        ;;
esac

echo ""
if [ -f "$APK_PATH" ]; then
    echo -e "${GREEN}✅ Build successful!${NC}"
    echo ""
    echo "📱 APK Location:"
    echo "   $(pwd)/$APK_PATH"
    echo ""
    APK_SIZE=$(du -h "$APK_PATH" | cut -f1)
    echo "📊 APK Size: $APK_SIZE"
    echo ""
    echo "🎉 Next steps:"
    echo "   1. Copy APK to your Android device"
    echo "   2. Enable 'Install from unknown sources' in Settings"
    echo "   3. Install and enjoy Savyo App!"
    echo ""
else
    echo -e "${RED}❌ Build failed${NC}"
    echo "Check the build logs above for errors"
    exit 1
fi
