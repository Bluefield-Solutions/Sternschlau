# Fasst die Funde von deckung.cjs zusammen (tmp/stumm-*.json)
node -e "
const fs=require('fs');const a={};for(const f of fs.readdirSync('tmp').filter(f=>/^stumm-.*json/.test(f)))for(const [k,v] of Object.entries(JSON.parse(fs.readFileSync('tmp/'+f))))a[k]=v;console.log(Object.keys(a).length);for(const [k,v] of Object.entries(a))console.log(k,' @',v)" | cut -c1-200 | head -${1:-90}
