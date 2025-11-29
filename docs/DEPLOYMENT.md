# Deployment & Usage Guide (Demo)

## Prerequisites
- A Linux host or CI runner with Docker installed (Docker Engine).
- Docker must have enough disk space (several GB).
- Node.js & npm for local testing (optional).

## Steps to run locally (demo flow)
1. Clone this repository.
2. Build the Docker image:
   ```
   docker build -t demo-android-builder:latest docker/
   ```
3. Start the microservice:
   ```
   cd microservice
   npm install
   node index.js
   ```
4. Trigger a build (we demonstrate with the sample-app included in this repo):
   ```
   curl -X POST http://localhost:3333/build -H "Content-Type: application/json" -d '{"repo":"file:///workspace/sample-app","branch":"main"}'
   ```
   Note: Passing a `file://` URL requires that the microservice can access the path. Alternatively push the sample-app to a remote Git repo and provide its URL.
5. The microservice will return a `docker_command`. Run that command on the host to perform the build:
   ```
   docker run --rm -v /tmp/builds/<id>:/workspace demo-android-builder:latest /workspace
   ```
6. After the build completes, the APK (if produced) will be at:
   ```
   /tmp/builds/<id>/android/app/build/outputs/apk/release/
   ```

## Notes and production considerations
- Use a secure keystore from a secrets manager (AWS Secrets Manager, GitHub Secrets).
- For Expo-managed apps consider using EAS Build (Expo Application Services) for a hosted solution; adjust the script to call `eas build`.
- For CI use a self-hosted runner or a cloud runner that allows building Android (macOS not required for Android builds).
- To allow the microservice to run Docker itself, mount the Docker socket at `/var/run/docker.sock` and adapt the service to `child_process.exec` the docker commands carefully.
