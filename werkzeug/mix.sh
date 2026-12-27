T=$(cat $1.T)
k=$1; n=$2; O=${3:-.}
ffmpeg -v error -y -i ${k}_vo.wav -af "highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120,loudnorm=I=-15:TP=-2:LRA=7,aresample=48000" ${k}_v.wav
ffmpeg -v error -y -i $k.mp4 -i ${k}_v.wav -i ${k}_mus.wav -filter_complex "[1:a]aformat=channel_layouts=stereo,apad=whole_dur=$T,asplit[v][s];[2:a]volume=${ML:--6}dB[m];[m][s]sidechaincompress=threshold=0.03:ratio=${DUCK:-4}:attack=20:release=400[d];[d][v]amix=inputs=2:normalize=0,alimiter=limit=0.84:level=0[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -t $T -movflags +faststart $O/$n.mp4
