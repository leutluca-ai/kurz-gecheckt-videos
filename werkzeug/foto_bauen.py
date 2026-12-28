# python3 foto_bauen.py NAME ORDNER kurzname=datei.jpg|Nachweis ...  -> hängt freie Fotos als Daten an NAME_karte.js an
import sys,base64,json,subprocess,os
n,o,*r=sys.argv[1:]; F={}
for x in r:
    k,v=x.split("=",1); d,q=v.split("|",1); p=os.path.join(o,"_"+k+".jpg")
    subprocess.run(["ffmpeg","-nostdin","-v","error","-y","-i",os.path.join(o,d),"-vf","scale=1300:1300:force_original_aspect_ratio=decrease","-q:v","4",p],check=True)
    F[k]=["data:image/jpeg;base64,"+base64.b64encode(open(p,"rb").read()).decode(),q]
open(n+"_foto.js","w").write("const FOTOS="+json.dumps(F,ensure_ascii=False)+";\n")
