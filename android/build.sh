#!/usr/bin/env bash
# Builds a signed APK from ../app without Gradle or the Android SDK.
# Needs: JDK 17-21 and (Ubuntu) apt install aapt apksigner zipalign dalvik-exchange
# Usage: KEYSTORE=key.jks KEYSTORE_PASS=... VERSION_CODE=1 VERSION_NAME=1.0 android/build.sh out.apk
# Every update must use the same keystore and a higher VERSION_CODE.
set -euo pipefail
OUT=$(realpath -m "${1:?output apk}"); KEYSTORE=$(realpath "$KEYSTORE"); export KEYSTORE_PASS
cd "$(dirname "$0")"
W=$(mktemp -d); trap 'rm -rf "$W"' EXIT
FRAMEWORK=${FRAMEWORK:-$HOME/.cache/android-all-14.jar}   # Android 14 classes and resources
[ -f "$FRAMEWORK" ] || { mkdir -p "$(dirname "$FRAMEWORK")"; curl -fL -o "$FRAMEWORK" https://repo1.maven.org/maven2/org/robolectric/android-all/14-robolectric-10818077/android-all-14-robolectric-10818077.jar; }

mkdir -p "$W/assets" "$W/gen" "$W/classes"
cp -r ../app "$W/assets/app"
rm "$W/assets/app/sw.js" "$W/assets/app/manifest.webmanifest" "$W/assets/app/icons/"{icon-512,maskable-512}.png
cp -r fonts "$W/assets/app/fonts"
# Use the bundled fonts in place of Google Fonts, and drop the web manifest.
sed -i -e '/fonts\.gstatic\.com\|rel="preconnect"\|rel="manifest"/d' -e 's#<link href="https://fonts.googleapis[^>]*>#<link rel="stylesheet" href="fonts/fonts.css">#' "$W/assets/app/index.html"
grep -q 'fonts/fonts.css' "$W/assets/app/index.html"; ! grep -q googleapis "$W/assets/app/index.html"

aapt2 compile --dir res -o "$W/res.zip"
aapt2 link -I "$FRAMEWORK" --manifest AndroidManifest.xml --java "$W/gen" -A "$W/assets" \
  --min-sdk-version 26 --target-sdk-version 35 --version-code "${VERSION_CODE:-1}" --version-name "${VERSION_NAME:-1.0}" \
  -o "$W/app.apk" "$W/res.zip"
javac -nowarn -Xlint:-options --release 8 -encoding UTF-8 -classpath "$FRAMEWORK" -d "$W/classes" $(find src "$W/gen" -name '*.java')
dalvik-exchange --dex --min-sdk-version=26 --output="$W/classes.dex" "$W/classes"
(cd "$W" && zip -q app.apk classes.dex)
zipalign -f -p 4 "$W/app.apk" "$W/aligned.apk"
apksigner sign --ks "$KEYSTORE" --ks-pass env:KEYSTORE_PASS --out "$OUT" "$W/aligned.apk"
rm -f "$OUT.idsig"
apksigner verify "$OUT"
echo "Built $OUT"
