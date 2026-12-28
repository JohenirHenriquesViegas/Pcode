"""Run in this directory with the project venv. Production data only, never at playback."""
import json, shapefile, requests, pyproj, rasterio, numpy as np
from pathlib import Path
from shapely.geometry import shape,box
from shapely.ops import transform
from PIL import Image
from scipy.ndimage import gaussian_filter
D=Path('/tmp/opencode')
D.mkdir(exist_ok=True)
def src(file,url):
 p=D/file
 if not p.exists():
  r=requests.get(url);r.raise_for_status();p.write_bytes(r.content)
 return p
ib='https://servicodados.ibge.gov.br/api/v3/malhas/'
obi=shape(json.loads(src('obi.json',ib+'municipios/1505106?formato=application/vnd.geo+json&qualidade=maxima').read_text())['features'][0]['geometry'])
br=json.loads(src('br.json',ib+'paises/BR?intrarregiao=UF&formato=application%2Fvnd.geo%2Bjson&qualidade=intermediaria').read_text())
def ne(category,name):
 return shapefile.Reader(str(src(name+'.zip',f'https://naturalearth.s3.amazonaws.com/10m_{category}/{name}.zip')))
def paths(g):
 if g.is_empty:return []
 if hasattr(g,'geoms'):return sum([paths(x) for x in g.geoms],[])
 if g.geom_type=='Polygon':return paths(g.exterior)+sum([paths(x) for x in g.interiors],[])
 return [[[round(x,4),round(y,4)] for x,y in g.coords]]
def compare(g,area):
 x,y=g.centroid.coords[0]
 proj=pyproj.Transformer.from_crs(4326,f'+proj=laea +lon_0={x} +lat_0={y} +ellps=WGS84',always_xy=True)
 m=transform(proj.transform,g)
 a,b,c,d=m.bounds
 print(round(m.area/1e6),area,round((c-a)/1000),round((d-b)/1000))
 k=(area/m.area)**.5
 return [[[(x-(a+c)/2)*k,((b+d)/2-y)*k] for x,y in ring] for ring in paths(m.simplify(370))]
geo={'images':compare(obi,28009.656),'obi':paths(obi.simplify(.004)),'states':{i['properties']['codarea']:paths(shape(i['geometry']).simplify(.034)) for i in br['features']},'land':[],'rivers':[]}
area={'il':22072,'qa':11627,'jm':10990,'si':20273}
region=box(-71,-15,-37,16)
for s in ne('cultural','ne_10m_admin_0_countries').iterShapeRecords():
 code=s.record.ISO_A2.lower()
 if code in area:geo[code]=compare(shape(s.shape.__geo_interface__),area[code])
 if s.record.ADM0_A3 in 'BRA GUY SUR FRA VEN COL PER BOL ECU'.split():
  g=shape(s.shape.__geo_interface__).intersection(region).simplify(.009)
  geo['land'].append(paths(g))
  if code=='sr':geo['sur']=paths(g)
for s in ne('physical','ne_10m_rivers_lake_centerlines').iterShapeRecords():
 if not box(*s.shape.bbox).intersects(region):continue
 g=shape(s.shape.__geo_interface__).intersection(region).simplify(.006)
 geo['rivers']+=paths(g)
 if s.record.name=='Amazonas' and g.length>4:
  route=max(paths(g),key=len)
  geo['route']=sorted([p for p in route if p[0]>-55.52],key=lambda p:route.index(p),reverse=route[0][0]>route[-1][0])
print(obi.bounds,geo['route'][::12],geo['route'][-1])
with rasterio.open(src('map.tif','https://esa-worldcover.s3.eu-central-1.amazonaws.com/v200/2021/map/ESA_WorldCover_10m_2021_v200_S03W057_Map.tif')) as f:
 a=f.read(1,window=f.window(-55.61,-2.01,-55.41,-1.81))
rng=np.random.default_rng(1697)
h=rng.normal(size=a.shape)
v=sum(gaussian_filter(h,s)*s for s in [1,3,9,22,45])
light=(np.roll(v,3,0)+np.roll(v,3,1)-2*v)
for old in [0,1]:
 water=a==80
 col=np.where(water[:,:,None],[90,131,126] if old else [14,129,151],[217,190,134] if old else [39,103,68])
 if not old:
  col[a==50]=[196,138,87]
  col[(a==30)|(a==40)]=[92,140,70]
 coast=gaussian_filter(water*1.,10)
 tex=v*15+light*12+h*6
 tex[water]=tex[water]*.18+110*(1-coast[water])
 tex[~water]+=coast[~water]*124
 Image.fromarray(np.clip(col+tex[:,:,None],0,255).astype('uint8')).save('assets/'+('old' if old else 'strait')+'.jpg',quality=91)
Image.fromarray(np.clip(126+v[:640,:640]*47+light[:640,:640]*24+h[:640,:640]*18,0,255).astype('uint8')).save('assets/relief.jpg',quality=88)
Path('assets/geo.js').write_text('const geo='+json.dumps(geo,separators=(',',':'))+';')
w=json.load(open('assets/voz.json'))['words']
for i in [334,274,257,164,146,131,105]:
 w[i]['end']=w[i+1]['end'];del w[i+1]
text=Path('roteiro.md').read_text().split('## Narração definitiva de produção')[1].split('## Notas')[0].split()
assert len(text)==len(w),(len(text),len(w))
for i,x in enumerate(w):
 if x['word'].strip().lower()!=text[i].lower():print(x['word'],text[i])
Path('assets/cues.js').write_text('const words='+json.dumps([[x['start'],x['end'],s] for x,s in zip(w,text)],ensure_ascii=False)+';')
