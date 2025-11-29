# Demo: Expo React Native APK Build Microservice

This repository contains a **complete demo** for an automated APK build microservice for an Expo React Native app. It includes:

- `sample-app/` — a minimal Expo managed app (template)
- `microservice/` — Node.js Express microservice that clones the app repo and runs a Dockerized Android build
- `docker/` — Dockerfile for a reproducible Android build environment (includes Android SDK + build scripts)
- `ci/` — example GitHub Actions workflow to run builds on push
- `keystore/` — helper scripts to generate a debug keystore
- `docs/` — step-by-step deployment and usage instructions

> **Note:** This is a demo project. The actual APK build (invoking Android SDK/EAS) must run in an environment with the Android SDK and sufficient resources. The provided Dockerfile and scripts are designed to run on a Linux host or CI runner that supports Docker (or in a self-hosted runner).

## Quick structure

```
demo-expo-build-microservice/
├─ sample-app/
├─ microservice/
├─ docker/
├─ ci/
├─ keystore/
└─ README.md
```

Open `microservice/README.md` for detailed run instructions and a sample run outline.

