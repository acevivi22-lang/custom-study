import json,re,collections
D=json.load(open('raw.json'));M=json.load(open('metrics.json'));G=M['G']
TIME=r'\d+\s*(?:일|개월|년|시간)(?:\s*(?:이내|이상|이하|전까지|전|후|간|이 지난|이 경과한|이 되는|을 넘지 아니하는|를 넘지 아니하는|까지|의 범위))?'
TRE=re.compile(TIME)
def sents(line):
    line=re.sub(r'<[^>]*>','',line)
    line=re.sub(r'^[①-⑳]\s*|^\d+(의\d+)?\.\s*|^[가-하]\.\s*','',line).strip()
    return [s.strip() for s in re.split(r'(?<=다)\.\s+',line) if s.strip()]
def origin(s,m):
    pre=s[:m.start()]
    while True:
        p2=re.sub(r'\([^()]*\)','',pre)
        if p2==pre: break
        pre=p2
    o=re.search(r'((?:[가-힣·ㆍ]+\s){0,2}[가-힣·ㆍ]+)\s*(?:부터|로부터)\s*(?:그 후\s*)?$',pre.rstrip())
    if o:
        w=o.group(1).split()
        if w[-1] not in('날','일','때','다음날','날의','시점'): w=w[-1:]
        return ' '.join(w)
    tail=s[m.end():m.end()+3]
    if re.match(r'\s*전',m.group(0)[-3:]) or '전' in m.group(0):
        o=re.search(r'([가-힣·ㆍ]+(?:\s[가-힣·ㆍ]+)?)\s*(?:의|으로부터|부터)?\s*$',pre.rstrip())
        if o: return o.group(1).split()[-1]+' · 그 전'
    return ''
def clip(s,m):
    # 기한 앞뒤로 읽을 만큼만 자르기
    st=max(0,m.start()-60);en=min(len(s),m.end()+40)
    seg=s[st:en]
    if st>0:
        i=seg.find(' ');seg='…'+seg[i+1:] if 0<=i<15 else '…'+seg
    if en<len(s):
        j=seg.rfind(' ');seg=(seg[:j] if j>len(seg)-15 else seg)+'…'
    return seg
def hide(seg):
    return TRE.sub(lambda m:'{{'+m.group(0)+'}}',seg)
KN={'L':'법','R':'영'}
groups=collections.OrderedDict();seen=set();n=0
for k in 'LR':
    for a in D[k]:
        if a['del']:continue
        g=G[k][a['no']]['g']
        if k=='R' and g=='C':continue
        for line in a['lines']:
            if any(c in line for c in '│┌└├┬┼'): continue
            hang=re.match(r'^([①-⑳])',line)
            for s in sents(line):
                ms=[m for m in TRE.finditer(s) if not re.match(r'\s*(?:의\s*)?(?:징역|금고)',s[m.end():m.end()+6]) and int(re.match(r'\d+',m.group(0)).group(0))<1900 and not re.search(r'\d+년\s*\d*\s*월?\s*$',s[:m.start()])]
                if not ms or (k,s) in seen: continue
                seen.add((k,s))
                m=ms[0];org=''
                for mm in ms:
                    org=origin(s,mm)
                    if org: break
                amts=[]
                for mm in ms:
                    t=mm.group(0)+(' … 말일' if '말일' in s[mm.end():mm.end()+25] else '')
                    if t not in amts: amts.append(t)
                head=f"{a['ti']} ({KN[k]} {a['no']}조{(' '+hang.group(1)) if hang else ''}) [{g}]"
                seg=s if len(s)<=150 else clip(s,m)
                hs=hide(seg)
                if org and '·' not in org: hs=hs.replace(org,'{{'+org+'}}',1)
                row=[head,('{{'+org+'}}') if org else '', ' · '.join('{{'+t+'}}' for t in amts), hs]
                gname=('법 · ' if k=='L' else '시행령 · ')+re.sub(r'^제\d+장\s*','',a['ch'] or '기타')
                groups.setdefault(gname,[]).append(row);n+=1
print(n,len(groups));[print(g,len(v)) for g,v in groups.items()]
json.dump(groups,open('note_groups.json','w'),ensure_ascii=False)
