import json,re
D=json.load(open('raw.json'));M=json.load(open('metrics.json'))
G=M['G'];kids=M['kids']
def clean(lines):
    out=[]
    for s in lines:
        s=re.sub(r'\s*<(?:개정|신설|본조신설|전문개정|제목개정|종전[^>]*|타법개정)[^>]*>','',s).strip()
        s=re.sub(r'\s+',' ',s)
        if s: out.append(s)
    return out
data={}
for k in 'LRK':
    arr=[]
    for a in D[k]:
        if a['del']: continue
        g=G[k][a['no']]
        o={'no':a['no'],'ti':a['ti'],'ch':a['ch'],'sec':a['sec'],'t':clean(a['lines']),'d':a['dates'],
           'g':g['g'],'rk':g['rank'],'ex':g['exAll'],'ex1':g['ex'],'in':g['in'],'tr':g['trap'],'nw':1 if g['new'] else 0,'lr':g['lastReal']}
        kk=kids.get(f'{k}|{a["no"]}')
        if kk: o['k']=kk
        arr.append(o)
    data[k]=arr
meta={'L':'2026-08-11','R':'2026-05-08','K':'2026-07-31','mass':M['MASS'],'qs':280,'qTagged':sum(1 for v in M['qmap'].values() if v),
      'qg':[k for k,v in M['qmap'].items() if v and v[0][2]=='g']}
data['meta']=meta
s='// 관세법·시행령·시행규칙 3단 + 조문 중요도. 원문: 국가법령정보센터(legalize-kr 미러). build/mkdata.py로 생성\nwindow.JM='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';\n'
open('/home/claude/custom-study/jomun-data.js','w').write(s)
print(len(s.encode())//1024,'KB',{k:len(data[k]) for k in 'LRK'})
