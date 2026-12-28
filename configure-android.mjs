import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const androidRoot = path.join(root, 'android');
const appMain = path.join(androidRoot, 'app', 'src', 'main');
const manifestPath = path.join(appMain, 'AndroidManifest.xml');
const stringsPath = path.join(appMain, 'res', 'values', 'strings.xml');
const gradlePath = path.join(androidRoot, 'app', 'build.gradle');
const activityPath = path.join(appMain, 'java', 'com/object7/game', 'MainActivity.java');

if (fs.existsSync(manifestPath)) {
  let manifest = fs.readFileSync(manifestPath, 'utf8');
  manifest = manifest.replace(
    /<application(?![^>]*android:hardwareAccelerated)/,
    '<application android:hardwareAccelerated="true"'
  );
  if (manifest.includes('android:screenOrientation=')) {
    manifest = manifest.replace(
      /android:screenOrientation="[^"]*"/,
      'android:screenOrientation="sensorLandscape"'
    );
  } else {
    manifest = manifest.replace(
      /<activity(?![^>]*android:screenOrientation)/,
      '<activity android:screenOrientation="sensorLandscape"'
    );
  }
  if (!manifest.includes('android.hardware.opengles.aep') && !manifest.includes('glEsVersion')) {
    manifest = manifest.replace(
      '</manifest>',
      '    <uses-feature android:glEsVersion="0x00030000" android:required="true" />\n</manifest>'
    );
  }
  fs.writeFileSync(manifestPath, manifest, 'utf8');
}

const stringsTemplate = path.join(root, 'android-templates', 'strings.xml');
if (fs.existsSync(stringsTemplate)) {
  fs.mkdirSync(path.dirname(stringsPath), { recursive: true });
  fs.copyFileSync(stringsTemplate, stringsPath);
}

const activityTemplate = path.join(root, 'android-templates', 'MainActivity.java');
if (fs.existsSync(activityTemplate)) {
  fs.mkdirSync(path.dirname(activityPath), { recursive: true });
  fs.copyFileSync(activityTemplate, activityPath);
}

if (fs.existsSync(gradlePath)) {
  let gradle = fs.readFileSync(gradlePath, 'utf8');
  gradle = gradle.replace(/versionCode\s+\d+/, 'versionCode 1');
  gradle = gradle.replace(/versionName\s+"[^"]*"/, 'versionName "2.2.2"');
  fs.writeFileSync(gradlePath, gradle, 'utf8');
}

const iconSrc = path.join(root, 'www', 'icon-512.png');
if (fs.existsSync(iconSrc)) {
  const mipmaps = ['mipmap-mdpi', 'mipmap-hdpi', 'mipmap-xhdpi', 'mipmap-xxhdpi', 'mipmap-xxxhdpi'];
  for (const dir of mipmaps) {
    const destDir = path.join(appMain, 'res', dir);
    fs.mkdirSync(destDir, { recursive: true });
    fs.copyFileSync(iconSrc, path.join(destDir, 'ic_launcher.png'));
    fs.copyFileSync(iconSrc, path.join(destDir, 'ic_launcher_round.png'));
  }
}

console.log('Android проект успешно настроен: ОБЪЕКТ-7 (com.object7.game)');
