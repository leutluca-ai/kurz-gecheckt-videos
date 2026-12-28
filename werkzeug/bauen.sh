# bash bauen.sh NAME AUSGABENAME [ZIELORDNER]   (vorher: Texte in scripts.py, voice.py NAME, Szenen in NAME_s.js)
set -e
k=$1; T=$(cat $k.T); F=$((T*30)); D=$(((F+2)/3))
[ -f ${k}_karte.js ] || : > ${k}_karte.js
s=(); grep -q '^// STIL: rot' ${k}_s.js && s=(stil_rot.js)
f=(); [ -f ${k}_foto.js ] && f=(${k}_foto.js)
cat ${k}_karte.js ${f[@]} ${s[@]} ${k}_s.js > $k.js
[ -n "$VORSCHAU" ] && { node render.js $k shots; exit; }
python3 ${MUSIK:-music.py} $k
p=(); for i in 0 1 2; do e=$((i*D+D)); [ $e -gt $F ] && e=$F; node render.js $k vid $((i*D)) $e ${k}_$i.mp4 & p+=($!); done
for x in ${p[@]}; do wait $x; done
for i in 0 1 2; do echo "file ${k}_$i.mp4"; done > k_$k.txt
ffmpeg -v error -y -f concat -i k_$k.txt -c copy $k.mp4
bash mix.sh $k $2 ${3:-.}
