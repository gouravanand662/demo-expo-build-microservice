#!/bin/bash
# Generates a debug keystore for signing
KEYSTORE=demo-debug.keystore
alias=demo-key
keytool -genkeypair -v -storetype PKCS12 -keystore ${KEYSTORE} -alias ${alias} -keyalg RSA -keysize 2048 -validity 10000 -storepass android -keypass android -dname "CN=Demo, OU=Dev, O=Demo, L=City, ST=State, C=IN"
echo "Generated ${KEYSTORE}"
