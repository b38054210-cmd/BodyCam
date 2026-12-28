@echo off
setlocal
echo === Sborka APK: ОБЪЕКТ-7 (com.object7.game) ===

where node >nul 2>nul || (echo Error: Node.js 18+ is required & exit /b 1)
where java >nul 2>nul || (echo Error: JDK 17/21 is required & exit /b 1)

call npm install || exit /b 1
if not exist "android" call npx cap add android || exit /b 1
call node scripts/configure-android.mjs || exit /b 1
call npx cap sync android || exit /b 1

cd android
call gradlew.bat assembleDebug --no-daemon || exit /b 1

echo.
echo Gotovo! APK: android\app\build\outputs\apk\debug\app-debug.apk
pause
