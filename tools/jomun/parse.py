import re,json
BASE='/tmp/lk/kr/관세법/'
def parse(fname,kind):
    t=open(BASE+fname).read()
    t=t[t.index('\n# ')+1:]
    if '\n## 부칙' in t: t=t[:t.index('\n## 부칙')]
    arts=[];ch=sec='';cur=None
    for line in t.split('\n'):
        m=re.match(r'^## (.+)$',line)
        if m: ch=re.sub(r'\s*<[^>]*>','',m.group(1)).strip();sec='';continue
        m=re.match(r'^### (.+)$',line)
        if m: sec=re.sub(r'\s*<[^>]*>','',m.group(1)).strip();continue
        m=re.match(r'^##### 제(\d+)조(?:의(\d+))?\s*(?:\((.*)\))?\s*(.*)$',line)
        if m:
            no=m.group(1)+('의'+m.group(2) if m.group(2) else '')
            cur={'k':kind,'no':no,'n':int(m.group(1)),'s':int(m.group(2) or 0),'ti':(m.group(3) or '').strip(),'ch':ch,'sec':sec,'lines':[],'tail':m.group(4).strip()}
            arts.append(cur);continue
        if cur is not None:
            s=line.rstrip()
            if not s.strip(): continue
            s=s.replace('**','').replace('\\.','.').strip()
            cur['lines'].append(s)
    for a in arts:
        body=' '.join(a['lines'])
        a['del']=(not a['ti'] and (a['tail'].startswith('삭제') or body.startswith('삭제') or not a['lines']))
        dates=re.findall(r'(\d{4})\.\s?(\d{1,2})\.\s?(\d{1,2})',' '.join(re.findall(r'<[^>]*>',body+' '+a['tail'])))
        a['dates']=sorted({f'{y}-{int(m):02d}-{int(d):02d}' for y,m,d in dates})
    return arts
L=parse('법률.md','L');R=parse('시행령.md','R');K=parse('시행규칙.md','K')
print(len(L),len(R),len(K),sum(a['del'] for a in L),sum(a['del'] for a in R),sum(a['del'] for a in K))
print([ (a['no'],a['ti'],a['ch']) for a in L[:3]], L[-1]['no'],L[-1]['ti'])
json.dump({'L':L,'R':R,'K':K},open('/home/claude/build/raw.json','w'),ensure_ascii=False)
