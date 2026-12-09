import sys, numpy as np
from PIL import Image, ImageFilter
def grade(src, dst):
    im=Image.open(src).convert('RGB'); a=np.asarray(im).astype(np.float32)/255
    # 1. white balance from bright near-neutral pixels (walls, sheets), 70% strength
    lum=a.mean(2); sat=a.max(2)-a.min(2)
    m=(lum>np.percentile(lum,60))&(lum<0.97)&(sat<0.18)
    ref=a[m].mean(0); g=ref.mean()/ref; g=1+0.7*(g-1)
    a=a*g
    # target slightly warm whites
    a=a*np.array([1.015,1.0,0.975])
    # 2. exposure: bring median luminance toward 0.70
    med=np.median(a.mean(2)); gamma=np.log(0.70)/np.log(max(med,1e-3)); gamma=np.clip(gamma,0.75,1.25)
    a=np.clip(a,0,1)**gamma
    # 3. levels: set black point / white point
    lo,hi=np.percentile(a,0.5),np.percentile(a,99.7); a=np.clip((a-lo)/(hi-lo),0,1)
    # 4. gentle S-curve contrast
    a=a+0.12*(a-a**2)*(2*a-1)*-1*-1  # placeholder no-op scale below
    s=0.18; a=a+s*np.sin(np.pi*(a-0.5))/np.pi*(1-np.abs(2*a-1))*2*0.5
    a=np.clip(a,0,1)
    # 5. vibrance: boost low-sat colors more
    l=a.mean(2,keepdims=True); sat=(a.max(2,keepdims=True)-a.min(2,keepdims=True))
    v=0.35*(1-np.clip(sat*2.5,0,1)); a=np.clip(l+(a-l)*(1+v),0,1)
    out=Image.fromarray((a*255+0.5).astype(np.uint8))
    out=out.filter(ImageFilter.UnsharpMask(radius=1.2,percent=40,threshold=3))
    out.save(dst,quality=92,optimize=True)
for s,d in zip(sys.argv[1::2],sys.argv[2::2]): grade(s,d)
