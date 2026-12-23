# Setzt Screenshots zu einem Bogen zusammen: python3 tools/bogen.py ziel.png spalten breite bild1 bild2 …
import sys
from PIL import Image
z,sp,br,*l=sys.argv[1:]; sp=int(sp); br=int(br); ims=[Image.open(f).convert('RGB') for f in l]; ims=[m.resize((br,round(m.height*br/m.width))) for m in ims]; h=max(m.height for m in ims); r=(len(ims)+sp-1)//sp
W=Image.new('RGB',(sp*(br+6),r*(h+6)),'#888')
for i,m in enumerate(ims): W.paste(m,((i%sp)*(br+6),(i//sp)*(h+6)))
W.save(z)
