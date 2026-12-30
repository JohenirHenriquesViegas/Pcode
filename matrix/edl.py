from lotes import *
# Entradas e saídas, em centésimos de segundo, revisadas nos masters dos lotes.
for group,ranges in {
193:{196:(159,336),207:(336,1393)},
266:{277:(729,2290),279:(2950,3060),285:(3260,4168)},
278:{280:(271,799),295:(799,1190)},
290:{290:(0,1690),293:(1690,2550),296:(2550,2870),299:(3600,4470),302:(4800,5480)},
439:{439:(0,987),442:(987,1197),444:(1197,1451),449:(1451,1609),451:(1609,1856)},
482:{482:(0,570)}
}.items():
 y=wavfile.read(next(cache.glob(f'{group}*.wav')))[1]
 for i,(a,b) in ranges.items():wavfile.write(f'takes/{i}.wav',24000,y[a*240:b*240])
