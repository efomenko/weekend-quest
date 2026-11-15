"""Offline GTFS/OSM estimates. Run from an input directory; see ../README.md.

No network calls or third-party packages. Default output covers the frozen sample
order and Largo pairs. --missing-only covers the two unresolved non-sample legs.
"""
import argparse,json,csv,heapq,math,statistics
from collections import defaultdict
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--missing-only',action='store_true')
args=parser.parse_args()
def hv(a,b,c,d):
    R=6371000;p1,p2=math.radians(a),math.radians(c);dp=p2-p1;dl=math.radians(d-b)
    return 2*R*math.asin(math.sqrt(math.sin(dp/2)**2+math.cos(p1)*math.cos(p2)*math.sin(dl/2)**2))
o=json.load(open('osm.json'));N={};adj=defaultdict(list)
for e in o['elements']:
    if e['type']=='node':N[e['id']]=(e['lat'],e['lon'])
for e in o['elements']:
    if e['type']=='way':
        ns=e['nodes']
        for a,b in zip(ns,ns[1:]):
            if a in N and b in N:
                w=hv(*N[a],*N[b]);adj[a].append((b,w));adj[b].append((a,w))
nodes=list(adj)
_seen=set();_best=[]
for n0 in nodes:
    if n0 in _seen:continue
    comp=[n0];_seen.add(n0);i=0
    while i<len(comp):
        for v,_ in adj[comp[i]]:
            if v not in _seen:_seen.add(v);comp.append(v)
        i+=1
    if len(comp)>len(_best):_best=comp
nodes=_best
def snap(lat,lon): return min(nodes,key=lambda n:hv(lat,lon,*N[n]))
def dij(src,limit=1e9):
    d={src:0};h=[(0,src)]
    while h:
        x,u=heapq.heappop(h)
        if x>d[u] or x>limit:continue
        for v,w in adj[u]:
            if x+w<d.get(v,1e18):d[v]=x+w;heapq.heappush(h,(x+w,v))
    return d
SPEED=75.0 # m/min (4.5 km/h) assumption
P={'largo':(42.69745,23.321332),'alexander-nevsky-cathedral':(42.695806,23.332798),'earth-and-man-museum':(42.680157,23.3208446),'muzeiko':(42.659716,23.355057),'national-history-museum':(42.655156,23.27091),'boyana-church':(42.644744,23.266082),'borisova-gradina':(42.680164,23.342171)}
sn={k:snap(*v) for k,v in P.items()}
print({k:round(hv(*P[k],*N[n])) for k,n in sn.items()})
# GTFS
svc={r['service_id'] for r in csv.DictReader(open('calendar_dates.txt')) if r['date']=='20261121' and r['exception_type']=='1'}
trips={r['trip_id'] for r in csv.DictReader(open('trips.txt')) if r['service_id'] in svc}
stops={r['stop_id']:(float(r['stop_lat']),float(r['stop_lon'])) for r in csv.DictReader(open('stops.txt'))}
t2s=lambda t:(lambda h,m,s:h*3600+m*60+s)(*map(int,t.split(':')))
st=defaultdict(list)
for r in csv.DictReader(open('stop_times.txt')):
    if r['trip_id'] in trips and r['arrival_time']:
        st[r['trip_id']].append((int(r['stop_sequence']),r['stop_id'],t2s(r['arrival_time']),t2s(r['departure_time'])))
conns=[]
for t,l in st.items():
    l.sort()
    for a,b in zip(l,l[1:]):
        if 9*3600<=a[3]<=18*3600: conns.append((a[3],b[2],a[1],b[1],t))
conns.sort()
tr=defaultdict(list)
for r in csv.DictReader(open('transfers.txt')):
    tr[r['from_stop_id']].append((r['to_stop_id'],int(r['min_transfer_time'] or 0)))
# Only stops within 1 km of a place can contribute to its access/egress.
# The cheap geographic filter avoids snapping thousands of irrelevant stops.
stopnode={s:snap(*c) for s,c in stops.items() if 42.635<c[0]<42.705 and 23.255<c[1]<23.365 and any(hv(*c,*p)<1500 for p in P.values())}
def walkto(k,maxm=1000):
    d=dij(sn[k],maxm);return {s:d[n]/SPEED*60 for s,n in stopnode.items() if n in d and d[n]<=maxm}
acc={k:walkto(k) for k in P}
def csa(a,b,dep):
    arr=defaultdict(lambda:1e18);trip_ok={}
    for s,w in acc[a].items(): arr[s]=dep+w
    best=1e18
    for d,ar,fs,ts,t in conns:
        if d<dep:continue
        if d>=best:break
        if trip_ok.get(t) or arr[fs]<=d:
            trip_ok[t]=True
            if ar<arr[ts]:
                arr[ts]=ar
                for s2,m in tr.get(ts,[]):
                    if ar+m<arr[s2]:arr[s2]=ar+m
                if ts in acc[b]:best=min(best,ar+acc[b][ts])
    return (best-dep)/60 if best<1e18 else None
legs=[('largo','alexander-nevsky-cathedral'),('alexander-nevsky-cathedral','borisova-gradina'),('borisova-gradina','muzeiko'),('muzeiko','earth-and-man-museum'),('earth-and-man-museum','largo')]
for k in P:
    if k!='largo':legs+= [('largo',k),(k,'largo')]
if args.missing_only:
    legs=[('alexander-nevsky-cathedral','muzeiko'),('muzeiko','national-history-museum')]
seen=set();out=[]
for a,b in legs:
    if (a,b) in seen:continue
    seen.add((a,b))
    wd=dij(sn[a]).get(sn[b]);walk=round(wd/SPEED) if wd else None
    ts=[csa(a,b,h*3600+m*60) for h in range(10,16) for m in (0,15,30,45)]
    ts=[x for x in ts if x is not None]
    out.append(dict(o=a,d=b,walk_m=round(wd) if wd else None,walk_min=walk,pt_median=round(statistics.median(ts)) if ts else None,pt_min=round(min(ts)) if ts else None,pt_max=round(max(ts)) if ts else None,n=len(ts)))
json.dump(out,open('legs.json','w'),indent=1);print(json.dumps(out,indent=0))
