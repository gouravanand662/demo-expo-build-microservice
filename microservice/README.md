# Microservice: Trigger Dockerized APK Builds

This microservice accepts a POST `/build` request with JSON:

```json
{
  "repo": "https://github.com/your/repo.git",
  "branch": "main",
  "androidPackage": "com.example.app"
}
```

It will clone the repo to `/tmp/builds/<id>` and return a `docker_command` you should run on the host:

```
docker run --rm -v /tmp/builds/<id>:/workspace demo-android-builder:latest /workspace
```

The included `docker/demo-android-builder` image is a reproducible Linux image that contains:
- Android SDK command-line tools
- Node.js + npm
- Gradle
- Build script that runs `./gradlew assembleRelease` (after generating a produced Android project or using prebuilt android folder)

**Security note:** For production, secure the endpoint with authentication, attach the docker socket securely (if you want the microservice to run Docker itself), and store keystores in a secrets manager.

