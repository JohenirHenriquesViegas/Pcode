"""Run with the repository venv. Inputs: Natural Earth 1 and admin-0 50m."""
from pathlib import Path
import numpy as np,json,zipfile,sys
from PIL import Image,ImageDraw
from scipy.ndimage import map_coordinates
from pyproj import Transformer
from shapely.geometry import shape,box
from shapely.ops import transform
import urllib.request
out=Path(__file__).parent/'assets'
tmp=Path('/tmp/opencode')
for name,url in [('world.json','https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_0_countries.geojson'),('ne.zip','https://naturalearth.s3.amazonaws.com/50m_raster/NE1_50M_SR_W.zip')]:
 if not (tmp/name).exists(): urllib.request.urlretrieve(url,tmp/name)
im=Image.open(zipfile.ZipFile(tmp/'ne.zip').open('NE1_50M_SR_W/NE1_50M_SR_W.tif')).convert('L')
tex=np.array(im,dtype='f')
countries=[(f['properties']['ADM0_A3'],shape(f['geometry'])) for f in json.loads((tmp/'world.json').read_text())['features']]
red='#ed493d';blue='#439df4';gold='#ffbd36';green='#0cbd78'
plates=dict(pacific=(178,54,1.03,dict(RUS=red,USA=blue)),west=(-90,30,1.03,dict(USA=blue)),east=(98,42,1.03,dict(CHN=red,RUS='#e87658',TWN=gold)),south=(-58,-14,1.03,dict(BRA=green)),ua=(32,49,.193,dict(UKR=gold,RUS=red)),cu=(-79,22,.148,dict(CUB=red,USA=blue)),nome=(-165.406,64.501,.156,dict(USA=blue,RUS=red)),tw=(121,23.7,.067,dict(TWN=gold,CHN=red)),kr=(127.7,38,.116,dict(PRK=red,KOR=blue,JPN=gold)),ir=(45,32,.325,dict(IRN=red,ISR=blue)),oil=(56.5,26.5,.067,dict(IRN=red)),br=(-53,-14,.47,dict(BRA=green)))
N=1280
y,x=np.mgrid[0:N,0:N]/(N/2)-1
for key,(lon,lat,r,colors) in plates.items():
 R=6371000*r
 crs=f'+proj=ortho +lat_0={lat} +lon_0={lon} +R=6371000'
 inv=Transformer.from_crs(crs,4326,always_xy=True)
 fwd=Transformer.from_crs(4326,crs,always_xy=True)
 a,b=inv.transform(x*R,-y*R)
 valid=np.isfinite(a)
 a[~valid]=b[~valid]=0
 light=map_coordinates(tex,[(90-b)*30,(a+180)*30],order=1,mode='nearest')
 land=Image.new('RGB',(N,N),'#0c2843')
 pen=ImageDraw.Draw(land)
 # Clip at the limb before projecting polygons.
 from shapely.ops import unary_union
 import shapely
 for code,g in countries:
  for poly in getattr(g,'geoms',[g]):
   pts=np.asarray(poly.exterior.coords)
   u,v=fwd.transform(*pts.T)
   q=np.isfinite(u)
   if not q.any():continue
   if not q.all():
    A=np.radians(pts[:,0]-lon);B=np.radians(pts[:,1]);L=np.radians(lat)
    U=np.cos(B)*np.sin(A);V=np.cos(L)*np.sin(B)-np.sin(L)*np.cos(B)*np.cos(A)
    h=np.maximum(.001,np.hypot(U,V))
    u[~q]=R/r*(U/h)[~q];v[~q]=R/r*(V/h)[~q]
   if min(u)>R or max(u)<-R or min(v)>R or max(v)<-R:continue
   pen.polygon(list(zip((u/R+1)*N/2,(1-v/R)*N/2)),colors.get(code,'#738da1'),outline='#c3d6da',width=2 if code in colors else 1)
 arr=np.array(land,dtype='f')
 water=arr[:,:,0]==12
 z=np.sqrt(np.maximum(0,1-(x*x+y*y)*r*r))
 shade=np.clip((light-156)/85+.97,.43,1.44)
 shade[water]=.83+light[water]/750
 arr*=((.77+.37*z-.23*x-.17*y)*shade)[:,:,None]
 step=15 if r>1 else 5 if r>.2 else 2 if r>.08 else 1
 grid=np.minimum(abs((a+step/2)%step-step/2),abs((b+step/2)%step-step/2))
 arr+=np.maximum(0,1-grid/(step*.011))[:,:,None]*23
 arr+=(1-z[:,:,None])**5*np.array([38,126,190])
 arr[~valid]=[4,11,24]
 Image.fromarray(np.clip(arr,0,255).astype('uint8')).save(out/(key+'.jpg'),quality=94)
 print(key,flush=True)
