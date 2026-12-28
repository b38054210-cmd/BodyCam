# ОБЪЕКТ-7 — Проект сборки Android APK

Готовый Capacitor-проект с вашей игрой **ОБЪЕКТ-7 v17** (WebGL2 FPS, 3 карты, 7 видов оружия, FPV-дроны, инвентарь, журнал и сенсорное управление).

## Параметры сборки
- **Название приложения:** ОБЪЕКТ-7
- **Package ID:** `com.object7.game`
- **Версия:** `2.2.2` (versionCode: `1`)
- **Ориентация:** `sensorLandscape`
- **Полный экран:** да
- **Не гасить экран:** да

## Способ 1: Сборка APK в облаке через GitHub Actions (без Android Studio)
1. Создайте новый репозиторий на GitHub и загрузите туда все файлы из этого архива (включая скрытую папку `.github/workflows/build-apk.yml`).
2. Откройте вкладку **Actions** → **Build Android APK** → нажмите **Run workflow** (или просто запушьте файлы в `main`).
3. Через 2–4 минуты скачайте готовый файл `app-debug.apk` из раздела **Artifacts** и установите его на Android-телефон.

## Способ 2: Локально на компьютере
Требования: **Node.js 18+**, **JDK 17/21**, **Android SDK** (или Android Studio).

- **Linux / macOS:**
  ```bash
  chmod +x build-apk.sh
  ./build-apk.sh
  ```
- **Windows:** запустите `build-apk.bat`.
- **Android Studio:** выполните `npm install && npx cap add android && node scripts/configure-android.mjs && npx cap sync android`, затем откройте папку `android/` в Android Studio и выберите **Build → Build Bundle(s) / APK(s) → Build APK(s)**.

Готовый файл появится по пути:
`android/app/build/outputs/apk/debug/app-debug.apk`
