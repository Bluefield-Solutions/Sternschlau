# Packt Platzhalterton für alle Sätze der genannten Klassen und baut die App: bash tools/test/leerpaket.sh 1,3
mkdir -p tmp/leer tmp/ui
node tools/stimme/sammle.mjs ${1:-1,3} 16 tmp/k13.json; node -e "
const fs=require('fs');let n=0,i=0,q;for(const x of JSON.parse(fs.readFileSync('tmp/k13.json'))){const f='tmp/leer/'+x.k+'.ogg';if(fs.existsSync(f))continue;if(n++%50000===0){q='tmp/leer-'+Date.now()+'.ogg';fs.copyFileSync('tools/test/leer.ogg',q)}fs.linkSync(q,f)}"
node tools/stimme/packe.mjs tmp/k13.json tmp/leer && node build.mjs --app | tail -1
