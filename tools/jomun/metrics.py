import re,json,collections
D=json.load(open('/home/claude/build/raw.json'))
L,R,K=D['L'],D['R'],D['K']
idx={k:{a['no']:a for a in D[k]} for k in 'LRK'}
REF=re.compile(r'(「[^」]*」\s*(?:\(이하 "?법"?이라 한다\)\s*)?|(?:같은\s*)?(?:법|영|시행령|규칙|시행규칙)\s+)?제(\d+)조(?:의(\d+))?')
def refs(text,home):
    out=[]
    for m in REF.finditer(text):
        pre=(m.group(1) or '').strip()
        no=m.group(2)+('의'+m.group(3) if m.group(3) else '')
        if pre.startswith('「'):
            if '관세법」' in pre and '시행' not in pre: tgt='L'
            else: continue
        elif pre.startswith('같은'): continue
        elif pre in('법',): tgt='L' if home!='X' else 'L'
        elif pre in('영','시행령'): tgt='R'
        elif pre in('규칙','시행규칙'): tgt='K'
        else: tgt=home
        if home=='X' and tgt=='X': tgt='L'
        out.append((tgt,no))
    return out
# 1) 조문 사이 인용
inbound=collections.Counter(); deleg=collections.defaultdict(set); kids=collections.defaultdict(set)
for k in 'LRK':
    for a in D[k]:
        if a['del']: continue
        txt=' '.join(a['lines'])
        seen=set()
        for t,no in refs(txt,k):
            if no not in idx[t] or (t==k and no==a['no']): continue
            seen.add((t,no))
        for t,no in seen:
            inbound[(t,no)]+=1
            if k=='R' and t=='L': kids[('L',no)].add(('R',a['no']))
            if k=='K' and t=='R': kids[('R',no)].add(('K',a['no']))
            if k=='K' and t=='L': kids[('L',no)].add(('K',a['no']))
# 2) 1차 기출 (관세법 280문제)
src=open('/home/claude/custom-study/gichul-data.js').read()
Q=json.loads(src[src.index('['):src.rindex(']')+1])
QL=[q for q in Q if q['s']=='law']
def flat(x):
    if isinstance(x,str): return x
    if isinstance(x,list): return ' '.join(flat(y) for y in x)
    return ''
STOP={'관세의','관세법','물품의','신고의','수입신고','경우의','물품','관세','신고','적용','관한','특례','절차','기준','방법','결정','통관의'}
titles=sorted([(a['ti'],a['no']) for a in L if a['ti'] and not a['del'] and len(a['ti'])>=4],key=lambda x:-len(x[0]))
qmap={};cover=0;fb=0
for q in QL:
    txt=flat(q['q'])+' '+flat(q['o'])+' '+q.get('x','')
    hits=set((t,no) for t,no in refs(txt,'X') if no in idx[t])
    guess=False
    stem0=flat(q['q'])
    for ti,no in titles:
        if len(ti)>=5 and ti in stem0: hits.add(('L',no))
    if hits: cover+=1
    else:
        stem=flat(q['q'])
        best=[]
        for ti,no in titles:
            if ti in stem: best=[(99,no)];break
        if not best:
            sc=[]
            for a in L:
                if a['del'] or not a['ti']: continue
                toks=[t for t in re.split(r'[\s,ㆍ·()\[\]「」및등의에대한]+',a['ti']) if len(t)>=3 and t not in STOP]
                v=sum(len(t) for t in toks if t in stem)
                if v>=4: sc.append((v,a['no']))
            sc.sort(key=lambda x:-x[0])
            if sc: best=[x for x in sc if x[0]==sc[0][0]][:2]
        for v,no in best: hits.add(('L',no))
        guess=bool(best)
        if hits: fb+=1
    qmap[q['id']]=[[t,no,'g' if guess else 'e'] for t,no in sorted(hits)]
print('law Qs',len(QL),'explicit',cover,'title-fallback',fb,'none',len(QL)-cover-fb)
exam=collections.defaultdict(list)
for qid,hs in qmap.items():
    for t,no,_ in hs: exam[(t,no)].append(qid)
# 영·규칙 출제는 부모 법 조문에도 반영
parent={}
for (t,no),ks in kids.items():
    for c in ks: parent.setdefault(c,set()).add((t,no))
def lawparents(c,depth=0):
    out=set()
    for p in parent.get(c,()):
        if p[0]=='L': out.add(p)
        elif depth<2: out|=lawparents(p,depth+1)
    return out
TRAP=re.compile(r'\d+\s*(?:일|개월|월|년|퍼센트|%|원|배|분의|시간|회)|세관장|관세청장|재정경제부장관|기획재정부장관|다만|그러하지 아니하다|제외한다|아니한다')
def grade_pool(arts,k):
    cnt=collections.Counter(d for a in arts for d in set(a['dates']))
    mass={d for d,c in cnt.items() if c>len(arts)*0.15}
    MASS[k]=sorted(mass)
    rows=[]
    for a in arts:
        if a['del']: continue
        key=(k,a['no']);txt=' '.join(a['lines'])
        ex=set(exam.get(key,[]))
        if k=='L':
            for c,qs in exam.items():
                if c[0]!='L' and key in lawparents(c): ex|=set(qs)
        r={'ex':len(set(exam.get(key,[]))),'exAll':sorted(ex),'in':inbound[key],'kids':len(kids.get(key,())),
           'trap':len(TRAP.findall(txt)),'last':a['dates'][-1] if a['dates'] else '','new':any(d>='2024-01-01' and d not in mass for d in a['dates']),'lastReal':max([d for d in a['dates'] if d not in mass],default='')}
        r['ex2']=len(ex)
        rows.append((a,r))
    def pr(vals):
        s=sorted(vals);n=len(s)
        return [ (sum(1 for x in s if x<v)+0.5*sum(1 for x in s if x==v))/n for v in vals]
    exv=pr([r['ex2'] for a,r in rows]);inv=pr([r['in']+r['kids'] for a,r in rows]);trv=pr([r['trap'] for a,r in rows])
    for i,(a,r) in enumerate(rows):
        import math
        f=lambda v,c:min(1,math.log1p(v)/math.log1p(c))
        sc=0.5*f(r['ex2'],8)+0.2*f(r['in']+r['kids'],30)+0.17*f(r['trap'],20)+0.13*(1 if r['new'] else 0)
        r['score']=round(sc,4)
    order=sorted(rows,key=lambda x:-x[1]['score'])
    n=len(order)
    for i,(a,r) in enumerate(order):
        r['g']='A' if i<n*0.2 else 'B' if i<n*0.55 else 'C'
        r['rank']=i+1
    return {a['no']:r for a,r in rows}
MASS={}
G={'L':grade_pool(L,'L'),'R':grade_pool(R,'R'),'K':grade_pool(K,'K')}
for k in 'LRK':
    print(k,collections.Counter(r['g'] for r in G[k].values()),'with exam',sum(1 for r in G[k].values() if r['ex2']))
top=sorted(G['L'].items(),key=lambda x:x[1]['rank'])[:25]
for no,r in top: print(no,idx['L'][no]['ti'],r['g'],'ex',r['ex2'],'in',r['in'],'kids',r['kids'],'trap',r['trap'],r['last'])
print('mass',MASS)
json.dump({'MASS':MASS,'G':{k:G[k] for k in G},'kids':{f'{t}|{no}':sorted(f'{a}|{b}' for a,b in v) for (t,no),v in kids.items()},'qmap':qmap},open('/home/claude/build/metrics.json','w'),ensure_ascii=False)
