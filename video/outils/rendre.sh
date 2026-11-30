#!/bin/bash
# Rendu complet de la visite : recompose index.html depuis les passages (sinon les retouches des
# scenes/*.html n'y entrent pas), refait la bande-son, rend la vidéo puis sa version pour le site.
#   outils/rendre.sh <nom>        → rendus/<nom>.mp4 et rendus/<nom>-web.mp4
#   LANGUE=de VIDEO=tuto-relire outils/rendre.sh tuto-relire-de   une autre langue (outils/langue.mjs) : sans studio,
#   voix de langues/voix.json, et un encodage plus léger pour le site (DEBIT=28), le texte y reste aussi net
# Le studio doit tourner (configuration « video-studio », port 4850) : le mixage y lit les temps.
set -euo pipefail
cd "$(dirname "$0")/.."
VOIX=${VOIX:-jUHQdLfy668sllNiNTSW}   # Clément, retenu par le porteur le 23 octobre 2026
export VIDEO=${VIDEO:-visite}         # le dossier de la vidéo dans V1/video
export LANGUE=${LANGUE:-fr}
if [ "$LANGUE" = fr ]; then DOSSIER=$VIDEO; AVEC_VOIX=(--voix "$VOIX" --vitesse 1); ENCODER=(-preset slow -crf "${DEBIT:-21}"); SON=160k
else DOSSIER=langues/$LANGUE/$VIDEO; AVEC_VOIX=(); ENCODER=(-preset slower -tune animation -crf "${DEBIT:-28}"); SON=96k; fi
RENDUS=$PWD/rendus
NOM=${1:?nom du rendu}
export PATH="$HOME/Projets/hyperframes-shorts/.tools/bin:$PATH"
node outils/preparer.mjs ${AVEC_VOIX[@]+"${AVEC_VOIX[@]}"}
node outils/mixer.mjs
node outils/preparer.mjs ${AVEC_VOIX[@]+"${AVEC_VOIX[@]}"}   # la bande-son a changé de nom : la composition la reprend
# Chrome sans GPU (SwiftShader), comme le studio : le rendu matériel a laissé une bande de la table
# sur le bas d'une feuille grossie par la caméra (tuto 2, 19 novembre 2026). GPU=1 pour l'essayer.
GPU_OPTION=$([ "${GPU:-0}" = 1 ] && echo "--browser-gpu" || echo "--no-browser-gpu")
# Un seul Chrome par défaut. Au tuto 8 (images lourdes, 6 processus ramenés à 4), deux images
# rendues avec la caméra à une autre place ; avec 2 processus (tutos 8 à 10), le premier coupait le
# bas de la feuille grossie (une bande de la table, environ 90 px), absente du studio et d'un rendu
# à un seul processus (20 novembre 2026). WORKERS=n pour en essayer d'autres.
(cd "$DOSSIER" && "$HOME/Projets/hyperframes-shorts/node_modules/.bin/hyperframes" render --quality high "$GPU_OPTION" --workers "${WORKERS:-1}" --output "$RENDUS/$NOM.mp4" | grep -E "completed|rror" || true)
ffmpeg -hide_banner -loglevel error -y -i "rendus/$NOM.mp4" -c:v libx264 "${ENCODER[@]}" -pix_fmt yuv420p -c:a aac -b:a "$SON" -movflags +faststart "rendus/$NOM-web.mp4"
cp "$DOSSIER/$(basename "$VIDEO")-$LANGUE.vtt" rendus/ 2>/dev/null || true
# l'affiche (image d'attente du lecteur et image du VideoObject) : le titre du passage 1 écrit, rien en mouvement
ffmpeg -hide_banner -loglevel error -y -ss "${AFFICHE:-8.45}" -i "rendus/$NOM.mp4" -frames:v 1 -c:v libwebp -quality 82 "rendus/$NOM.webp"
ls -la "rendus/$NOM-web.mp4" "rendus/$NOM.webp"
