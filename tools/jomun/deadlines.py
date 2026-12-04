import json,re,collections
D=json.load(open('raw.json'));M=json.load(open('metrics.json'));G=M['G']
TIME=re.compile(r'(\d+)\s*(일|개월|년|시간)(?:\s*(이내|이상|이하|전까지|전|후|간|이 지난|이 경과한|이 되는|을 넘지 아니하는|를 넘지 아니하는|을 초과하지|를 초과하지|까지))?')
def sents(line):
    line=re.sub(r'<[^>]*>','',line)
    line=re.sub(r'^[①-⑳]\s*|^\d+\.\s*|^[가-하]\.\s*','',line).strip()
    return [s.strip() for s in re.split(r'(?<=다)\.\s+',line) if s.strip()]
rows=[]
for k in 'LR':
    for a in D[k]:
        if a['del']:continue
        g=G[k][a['no']]
        for li,line in enumerate(a['lines']):
            hang=re.match(r'^([①-⑳])',line)
            for s in sents(line):
                ms=list(TIME.finditer(s))
                if not ms: continue
                # 원점: "…부터" 구
                org=re.findall(r'([^,]{2,40}?)(?:부터|로부터)\s',s)
                rows.append({'k':k,'no':a['no'],'ti':a['ti'],'ch':a['ch'],'g':g['g'],'hang':hang.group(1) if hang else '','s':s,
                             'times':[m.group(0) for m in ms],'org':[o.strip() for o in org]})
print(len(rows),collections.Counter((r['k'],r['g']) for r in rows))
json.dump(rows,open('deadline_rows.json','w'),ensure_ascii=False,indent=0)
for r in rows[:25]: print(r['k'],r['no'],r['hang'],r['ti'],'|',r['times'],'|',r['org'][:1],'|',r['s'][:110])
