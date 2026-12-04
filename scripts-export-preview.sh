#!/bin/sh
# Turns the static export in out/ into out-rel/, which the artifact host will
# serve. Two things have to change: the host reserves names starting with "_",
# and the export's pages sit one level deep (/ar/, /en/), so the build is made
# with assetPrefix ".." and the asset folder is renamed from _next to n.
# Run it after: NEXT_EXPORT=1 NEXT_PUBLIC_ASSET_BASE=.. npx next build
set -e
cd "$(dirname "$0")"
rm -rf out-rel
cp -r out out-rel
cd out-rel

rm -rf _not-found 404
find . -name '__next*' -delete
mv _next n
for f in _buildManifest _ssgManifest _clientMiddlewareManifest; do
  for p in n/static/*/"$f".js; do [ -e "$p" ] && mv "$p" "$(dirname "$p")/m$f.js"; done
done

find . -type f \( -name '*.html' -o -name '*.js' -o -name '*.css' -o -name '*.txt' \) \
  -exec sed -i \
    -e 's|/_next/|/n/|g' \
    -e 's|/_buildManifest\.js|/m_buildManifest.js|g' \
    -e 's|/_ssgManifest\.js|/m_ssgManifest.js|g' \
    -e 's|/_clientMiddlewareManifest\.js|/m_clientMiddlewareManifest.js|g' {} +

# The export has no server, so the locale redirect the proxy normally does
# happens here instead.
cat > index.html <<'HTML'
<!DOCTYPE html>
<meta charset="utf-8">
<title>Portsway</title>
<script>
  location.replace((navigator.language || "ar").toLowerCase().startsWith("en") ? "./en/" : "./ar/")
</script>
<noscript><a href="./ar/">طريق الموانئ</a> · <a href="./en/">Portsway</a></noscript>
HTML

echo "out-rel ready: $(find . -type f | wc -l) files"
