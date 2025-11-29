#!/bin/bash
set -e
# This script runs inside the container with /workspace mounted to the project root
echo "Starting build in /workspace"
ls -la /workspace

# If it's an Expo managed project, create Android project via expo prebuild (requires expo-cli)
if [ -f /workspace/app.json ] || [ -f /workspace/app.config.js ]; then
  echo "Detected Expo project. Installing dependencies..."
  npm install --prefix /workspace || true
  # Install expo-cli locally and run prebuild
  npx expo prebuild --platform android --no-install || true
fi

# If android folder exists, build with gradlew
if [ -d /workspace/android ]; then
  echo "Found android folder. Running gradle assembleRelease..."
  cd /workspace/android
  ./gradlew assembleRelease --no-daemon
  echo "Build finished. Look for APKs in /workspace/android/app/build/outputs/apk/release/"
else
  echo "No android project found. Nothing to build."
fi
