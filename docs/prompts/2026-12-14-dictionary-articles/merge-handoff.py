# Adds one term's handoff to the shared files. English strings only; Hebrew is written by hand.
# Usage, from the repo root: python3 -I docs/prompts/2026-12-14-dictionary-articles/merge-handoff.py <handoff.json>
import json,re,sys
R='./'
h=json.load(open(sys.argv[1])); slug=sys.argv[1]
p=R+'lib/content/simulation-registry.ts'; s=open(p).read()
add=''
for r in h['registry']:
    if not re.search(rf'^  {r["name"]}:',s,re.M):
        add+=f'  {r["name"]}: lazyScene(() =>\n    import("{r["path"]}").then((m) => ({{ default: m.{r["name"]} }})),\n  ),\n'
if add:
    i=s.index('};\n\nexport type SimulationName'); s=s[:i]+add+s[i:]; open(p,'w').write(s)
def ts(v,ind):
    sp=' '*ind
    if isinstance(v,dict):
        one='{ '+', '.join(f'{k}: {ts(x,0)}' for k,x in v.items())+' }'
        if len(one)<90 and not any(isinstance(x,(dict,list)) for x in v.values()): return one
        return '{\n'+''.join(f'{sp}  {k}: {ts(x,ind+2)},\n' for k,x in v.items())+sp+'}'
    if isinstance(v,list):
        one='['+', '.join(ts(x,0) for x in v)+']'
        if '\n' not in one and len(one)<90: return one
        return '[\n'+''.join(f'{sp}  {ts(x,ind+2)},\n' for x in v)+sp+']'
    return json.dumps(v,ensure_ascii=False)
p=R+'lib/content/figure-guides.ts'; s=open(p).read()
for name,g in h['guides'].items():
    if re.search(rf'^  {name}: \{{',s,re.M): print('guide exists',name); continue
    i=s.index('};\n\n/** The guide for a scene'); s=s[:i]+f'  {name}: {ts(g,2)},\n'+s[i:]
open(p,'w').write(s)
p=R+'messages/en/scenes.json'; s=open(p).read(); m=json.loads(s)
for ns,v in h['scenes'].items():
    if ns in m: print('namespace exists',ns); continue
    body=json.dumps(v,ensure_ascii=False,indent=2).replace('\n','\n  ')
    i=s.rstrip().rindex('}'); s=s[:i].rstrip()+f',\n  "{ns}": {body}\n}}\n'
json.loads(s); open(p,'w').write(s); print('merged',slug,list(h['scenes']))
