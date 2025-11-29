/**
 * Simple microservice that:
 * - Accepts POST /build with JSON { repo: 'git-url', branch: 'main', keystore: {...optional} }
 * - Clones the repo into /tmp/builds/<id>
 * - Runs a Docker-based build script (docker run --rm -v ...)
 *
 * NOTE: This demo does NOT run Docker commands itself (to keep permissions simple).
 * It outputs the commands you should run on the host. You can adapt it to exec Docker commands
 * if your environment allows the microservice container to control Docker (docker socket).
 */
const express = require('express');
const bodyParser = require('body-parser');
const simpleGit = require('simple-git');
const { v4: uuidv4 } = require('uuid');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(bodyParser.json());

const BUILDS_DIR = process.env.BUILDS_DIR || path.join(__dirname, "builds");

if (!fs.existsSync(BUILDS_DIR)) fs.mkdirSync(BUILDS_DIR, { recursive: true });

app.post('/build', async (req, res) => {
  try {
    const { repo, branch='main', androidPackage } = req.body;
    if (!repo) return res.status(400).json({ error: 'repo is required' });

    const id = uuidv4();
    const dest = path.join(BUILDS_DIR, id);
    fs.mkdirSync(dest, { recursive: true });

    const git = simpleGit();
    await git.clone(repo, dest, ['--branch', branch, '--single-branch']);
    // Provide build command for host to execute
    // The demo Docker image expects project mounted at /workspace
    const dockerCmd = [
      'docker run --rm -e ANDROID_PACKAGE=' + (androidPackage || '') + ' -v',
      dest + ':/workspace',
      'demo-android-builder:latest /workspace'
    ].join(' ');

    // Save a small manifest
    fs.writeFileSync(path.join(dest, 'build-manifest.json'), JSON.stringify({
      id, repo, branch, timestamp: new Date().toISOString()
    }, null, 2));

    res.json({
      id,
      build_dir: dest,
      docker_command: dockerCmd,
      note: 'Run the docker_command on a host that has Docker to perform the actual APK build. For CI we recommend using a self-hosted runner or adapt the command to your runner.'
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.get('/health', (req, res) => res.json({ status: 'ok' }));

const port = process.env.PORT || 3333;
app.listen(port, () => console.log('Build microservice listening on', port));
