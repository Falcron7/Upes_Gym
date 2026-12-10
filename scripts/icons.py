from PIL import Image
import os
src=Image.open('www/icon-512.png').convert('RGB')
res='android/app/src/main/res'
for d,legacy,fg in [('mdpi',48,108),('hdpi',72,162),('xhdpi',96,216),('xxhdpi',144,324),('xxxhdpi',192,432)]:
    p=f'{res}/mipmap-{d}'
    os.makedirs(p,exist_ok=True)
    src.resize((legacy,legacy),Image.LANCZOS).save(f'{p}/ic_launcher.png')
    src.resize((legacy,legacy),Image.LANCZOS).save(f'{p}/ic_launcher_round.png')
    c=Image.new('RGB',(fg,fg),'white'); k=int(fg*0.62)
    c.paste(src.resize((k,k),Image.LANCZOS),((fg-k)//2,(fg-k)//2)); c.save(f'{p}/ic_launcher_foreground.png')
bg=f'{res}/values/ic_launcher_background.xml'
open(bg,'w').write('<?xml version="1.0" encoding="utf-8"?>\n<resources><color name="ic_launcher_background">#FFFFFF</color></resources>\n')
