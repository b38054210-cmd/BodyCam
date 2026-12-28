#!/usr/bin/env bash
set -euo pipefail

echo "=== Сборка APK: ОБЪЕКТ-7 (com.object7.game) ==="

if ! command -v node >/dev/null 2>&1; then
  echo "Ошибка: нужен Node.js 18+ (https://nodejs.org)"
  exit 1
fi

if ! command -v java >/dev/null 2>&1; then
  echo "Ошибка: нужен JDK 17 или 21 (например Temurin)"
  exit 1
fi

if [ -z "${ANDROID_HOME:-}" ] && [ -z "${ANDROID_SDK_ROOT:-}" ]; then
  echo "Ошибка: установите переменную ANDROID_HOME или откройте папку android/ в Android Studio."
  exit 1
fi

npm install
if [ ! -d "android" ]; then
  npx cap add android
fi
node scripts/configure-android.mjs
npx cap sync android

cd android
chmod +x ./gradlew
./gradlew assembleDebug --no-daemon

echo ""
echo "Готово! Файл APK создан:"
echo "  android/app/build/outputs/apk/debug/app-debug.apk"
