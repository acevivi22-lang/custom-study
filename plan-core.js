// 관세사 공부방 · 계획 데이터와 계산 (홈과 plan.html이 함께 씁니다)
// 계획 기준: 2026-12-03 재수립, 월~토 약 5.5시간 · 일요일 2시간 버퍼
// 12/3 기준 상태: 재무회계 완강, 원가회계 3/33강, 관세평가 25/42강(남은 17강), 무역실무 73강 남음
// 큰 흐름: 12월 원가·관세평가 완강 → 1/1~2/7 1차 기출 + 무역실무 하루 2강 → 2/8~1차 올인 → 1차 후 2차 답안
(function(){
const pad=n=>String(n).padStart(2,"0");
const key=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const parse=k=>{const[a,b,c]=k.split("-").map(Number);return new Date(a,b-1,c)};
const add=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const diffDays=(a,b)=>Math.round((parse(key(b))-parse(key(a)))/864e5);
const WD="일월화수목금토";
const fmt=d=>`${d.getMonth()+1}월 ${d.getDate()}일 (${WD[d.getDay()]})`;
const isStudy=d=>d.getDay()!==0&&key(d)!=="2026-12-25";
const cnt=(s,e)=>{let n=0;for(let d=parse(s);key(d)<=e;d=add(d,1))if(isStudy(d))n++;return n};

const PLAN_START="2026-11-20"; // 수련 기록(점·연속일)이 시작된 날
const REPLAN="2026-12-03";     // 이 계획을 다시 짠 날. 진도 비교는 이날의 진도에서 출발
const PLAN_VER=2;
const WILD_START_DEFAULT="2026-10-06"; // 광야 프로젝트 시작일
const EXAM1_DEFAULT="2027-03-13", EXAM2_DEFAULT="2027-06-12"; // 2026년 일정(3/14, 6/13) 기준 추정
const JAN_S="2027-01-01", FEB_S="2027-02-08"; // 1월 단계 시작, 1차 올인 시작

// 구간별 목표량 (12/3 이후 더해지는 양)
const SEG=[
{s:"2026-12-03",e:"2026-12-06",jm:0,wg:6, mu:0, pg:3,ry:6, law:75, eng:1.5,nae:20,acc:0, topic:"Incoterms 2020"},
{s:"2026-12-07",e:"2026-12-13",jm:0,wg:12,mu:0, pg:6,ry:12,law:150,eng:3,  nae:20,acc:0, topic:"신용장·UCP600"},
{s:"2026-12-14",e:"2026-12-20",jm:0,wg:12,mu:0, pg:6,ry:12,law:150,eng:3,  nae:20,acc:0, topic:"신용장·UCP600"},
{s:"2026-12-21",e:"2026-12-27",jm:0,wg:0, mu:4, pg:2,ry:10,law:125,eng:2.5,nae:20,acc:40,topic:"운송·보험·클레임"},
{s:"2026-12-28",e:"2026-12-31",jm:0,wg:0, mu:4, pg:0,ry:8, law:100,eng:2,  nae:0, acc:40,topic:"운송·보험·클레임"},
{s:"2027-01-01",e:"2027-01-31",jm:0,wg:0, mu:52,pg:0,ry:52,law:520,eng:13, nae:520,acc:780,topic:"CISG·무역계약"},
{s:"2027-02-01",e:"2027-02-07",jm:0,wg:0, mu:12,pg:0,ry:12,law:120,eng:3,  nae:120,acc:180,topic:"운송·보험·클레임"},
{s:"2027-02-08",e:"2027-03-12",jm:0,wg:0, mu:0, pg:0,ry:0, law:700,eng:28, nae:560,acc:840,topic:"약한 주제"}];
SEG.forEach(g=>g.n=cnt(g.s,g.e));

const ITEMS=[
{k:"jm",n:"회계 · 재무회계",u:"강",max:36,st:1},
{k:"wg",n:"회계 · 원가회계",u:"강",max:33,st:1},
{k:"mu",n:"무역실무",u:"강",max:73,st:1},
{k:"pg",n:"관세평가 (남은 17강)",u:"강",max:17,st:1},
{k:"ry",n:"관세율표",u:"류",max:97,st:1,base:24},
{k:"law",n:"관세법 회독",u:"p",st:25},
{k:"eng",n:"무역영어 기출",u:"회분",st:.5},
{k:"nae",n:"내국소비세법 기출",u:"문항",st:10},
{k:"acc",n:"회계 기출",u:"문항",st:10}];

const CPS=[
{id:"d1",d:"2026-12-13",t:"원가·관세평가 중간",g:["원가회계 15강 이상 (15/33)","관세평가 34강 이상 (42강 기준)","관세법 +225p (12/3 이후)","원가 예제 재풀이 정답률 70% 이상","무역영어 기출 60점 이상"],a:"원가가 2강 이상 밀렸으면 관세평가를 하루 걸러 듣고 그 시간을 원가에 쓴다."},
{id:"d2",d:"2026-12-31",t:"강의 단계 종료",g:["원가회계 33강 완강 (12/19 목표)","관세평가 42강 완강 (12/22 목표)","무역실무 8강","회계 기출 1회분 시간 재고 50점 이상","무역영어 65점 이상","관세율표 97류 1회전"],a:"원가가 안 끝났으면 1월 첫 주 회계를 하루 2시간으로. 무역실무는 1월 하루 2강 그대로."},
{id:"d3",d:"2027-02-07",t:"1차 기출 1회전 · 무역실무 완강",g:["무역실무 73강 완강","1차 4과목 최근 5개년 기출 1회전","내국소비세법 강의 복습·기출 1회전","실전 1회: 회계 55 · 관세법 65 · 무역영어 70 · 내소세 55","4과목 평균 60 이상"],a:"평균 60 미만이면 2차 공부는 관세율표 10분만 남기고 전부 1차로. 무역실무가 남았으면 1차 후로 미룬다."},
{id:"d4",d:"2027-02-28",t:"1차 약 2주 전",g:["실전 모의고사 4회 이상","오답 노트 최종 정리 완료","최근 3회 평균 65 이상","과락(40 미만) 0회","회계 최근 3회 평균 55 이상"],a:"남은 2주는 가장 낮은 과목에 하루 절반. 새 자료는 보지 않는다."},
{id:"d5",d:"2027-04-30",t:"2차 약 6주 전",g:["4과목 실전 답안 과목당 4회 이상","관세율표 호·주 3회전","관세평가 최근 5년 기출 목차 완성","무역실무 비교표(인코텀즈·운송조약·신용장·보험) 백지 복원","자체 채점 과목별 50 이상"],a:"가장 약한 과목을 주 3회 실전으로. 문항을 비우는 습관부터 고친다."}];

const raw=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const setRaw=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const okDate=v=>/^\d{4}-\d{2}-\d{2}$/.test(v||"");
const exam1=()=>okDate(raw("hub-exam"))?raw("hub-exam"):EXAM1_DEFAULT;
const exam2=()=>okDate(raw("hub-exam2"))?raw("hub-exam2"):EXAM2_DEFAULT;
const wildStart=()=>okDate(raw("hub-wild"))?raw("hub-wild"):WILD_START_DEFAULT;

function load(){
  let S={};try{S=JSON.parse(raw("cbplan1"))||{}}catch(e){S={}}
  S.done=S.done||{};S.mode=S.mode||{};S.cp=S.cp||{};S.prog=S.prog||{};
  ITEMS.forEach(i=>{if(typeof S.prog[i.k]!=="number")S.prog[i.k]=i.base||0});
  delete S.e1;delete S.e2;
  // 12/3 재계획: 알려준 진도로 맞추고, 그날의 진도를 계획 출발점(anchor)으로 저장
  if(S.plan!==PLAN_VER){
    S.prog.jm=36;
    S.prog.wg=Math.max(S.prog.wg,3);
    S.prog.pg=0; // 관세평가 42강 중 25강 → 남은 17강 중 0강
    S.anchor={};ITEMS.forEach(i=>S.anchor[i.k]=S.prog[i.k]);
    S.plan=PLAN_VER;
    try{localStorage.setItem("cbplan1",JSON.stringify(S))}catch(e){}
  }
  S.anchor=S.anchor||{};
  ITEMS.forEach(i=>{if(typeof S.anchor[i.k]!=="number")S.anchor[i.k]=S.prog[i.k]});
  return S;
}
const save=S=>setRaw("cbplan1",JSON.stringify(S));

function expected(k,d){
  const dk=key(d),it=ITEMS.find(i=>i.k===k),A=load().anchor;let v=A[k]??(it.base||0);
  for(const g of SEG){if(dk>=g.e)v+=g[k];else if(dk>=g.s){v+=g[k]*(g.n?cnt(g.s,dk)/g.n:0)}}
  return it.max?Math.min(it.max,v):v;
}
const segOf=d=>SEG.find(g=>key(d)>=g.s&&key(d)<=g.e);
const end=(t,m)=>{if(!t)return"";const[h,mi]=t.split(":").map(Number);const x=h*60+mi+m;return`${pad(Math.floor(x/60))}:${pad(x%60)}`};

function sched(d,S){
  const k=key(d),dow=d.getDay(),seg=segOf(d);
  const topic=seg?seg.topic:"약한 주제";
  const n=Math.min(97,S.prog.ry+1),n2=Math.min(97,n+1);
  const wgLeft=S.prog.wg<33,pgLeft=S.prog.pg<17,ryDone=S.prog.ry>=97;
  const e1=exam1(),last2=key(add(parse(e1),-14));
  const B=(id,t,m,title,det)=>({id,t,m,title,det});

  // 최소 2시간 버전 (12/25 포함)
  if(S.mode[k]||k==="2026-12-25"){
    return{label:k==="2026-12-25"?"12/25 · 최소 2시간 버전":"최소 2시간 버전 · 순서대로",min:true,b:[
      B("m1","",20,"관세율표 복습","신규 없이 어제·3일 전 류를 소리 내어"),
      B("m2","",60,"회계",k<JAN_S&&wgLeft?"원가회계 1강 + 예제 다시 풀기":"회계 기출 10문항, 틀린 건 오답 노트"),
      B("m3","",25,k>=JAN_S&&k<FEB_S?"무역실무":"관세법",k>=JAN_S&&k<FEB_S?"1강 2배속, 정리 생략":"형광펜 10p"),
      B("m4","",15,"마감 점검","밀린 것을 적고 회수할 날짜 정하기")]};
  }

  // 일요일 버퍼
  if(dow===0)return{label:"일요일 · 버퍼 2시간 · 진도 없음",b:[
    B("s1","10:00",30,"관세율표 주간 복습","이번 주 류 백지 복원, 틀린 류는 다음 주 아침 복습 목록으로"),
    B("s2","10:30",45,"회계 오답","이번 주 오답 노트를 해설 없이 다시 풀기"),
    B("s3","11:15",30,"밀린 것 회수","이번 주 밀린 강의·회독부터. 없으면 2차 개념 백지"),
    B("s4","11:45",15,"주간 점검","진도 숫자 입력, 다음 주 목표 확인")]};

  // 1차 후 ~ 2차
  if(k>e1)return{label:"1차 후 · 2차 답안 단계 (임시 시간표)",b:[
    B("p1","08:30",30,"관세율표","호·주 회전, 백지 복원"),
    B("p2","09:05",90,"관세법 서술","조문 목차 외우기 + 답안 1문항"),
    B("p3","10:40",60,"관세평가 사례","기출 사례 1문항 목차 → 답안"),
    B("p4","13:00",80,"2차 기출 답안","4과목 돌아가며 80분 실전 1문항 이상"),
    B("p5","14:25",60,"무역실무 답안","비교표 백지 복원 + 사례형 1문항"),
    B("p6","15:30",15,"마감 점검","")]};

  // 2/8 ~ 1차: 1차 올인
  if(k>=FEB_S){
    const fin=k>=last2;
    if(dow===6)return{label:fin?"마지막 2주 · 토요일 실전":"1차 올인 · 토요일 실전 모의고사",b:[
      B("f1","08:30",10,"관세율표 유지","백지 복원 10분"),
      B("f2","09:00",200,"실전 모의고사","4과목 시험 시간 그대로, 시간 재고"),
      B("f3","13:30",100,"채점·오답","틀린 문제만 기본서·해설로 확인, 오답 노트"),
      B("f4","15:15",15,"마감 점검","과목별 점수 기록, 과락 과목 확인")]};
    return{label:fin?"마지막 2주 · 틀린 문제와 회계 계산 유형만":"1차 올인 · 평일 5.5시간",b:[
      B("f1","08:30",10,"관세율표 유지","백지 복원 10분"),
      B("f2","08:45",120,"회계 기출",fin?"틀렸던 계산 유형만 다시":"기출 30문항, 틀린 건 오답 노트"),
      B("f3","13:00",60,"관세법 기출",fin?"오답 지문만":"기출 + 틀린 지문 기본서 표시"),
      B("f4","14:05",60,"내국소비세법 기출",fin?"오답 지문만":"기출 20문항"),
      B("f5","15:10",50,"무역영어 기출",`주제: ${topic}`),
      B("f6","16:05",20,"오늘 오답 정리","오늘 틀린 문제 다시 풀기"),
      B("f7","16:25",10,"마감 점검","체크, 진도 숫자 입력")]};
  }

  // 1/1 ~ 2/7: 1차 문제풀이 전환 + 무역실무 하루 2강
  if(k>=JAN_S){
    const sat=dow===6;
    return{label:"1월~2/7 · 1차 기출 + 무역실무 · 5.5시간",b:[
      B("j1","08:30",15,"관세율표 복습",ryDone?"2회전, 호 단위":"어제·3일 전·7일 전 류를 소리 내어"),
      B("j2","08:50",90,"회계 기출","재무·원가 번갈아 25문항, 틀린 건 오답 노트"),
      B("j3","10:25",60,"무역실무","2강 2배속 + 개념 3개 적기"),
      B("j4","13:00",60,"내국소비세법","강의 복습 + 기출 20문항"),
      B("j5","14:05",50,"관세법","형광펜 회독 20p + 1차 기출, 틀린 지문은 기본서에 표시"),
      B("j6","15:00",40,"무역영어 기출",`20문항 · 주제: ${topic}`),
      B("j7","15:45",15,"관세율표",ryDone?"2회전 호 단위 2류":`${n}~${n2}류 앞글자 소리 내어 5회`),
      B("j8","16:00",10,"마감 점검",sat?"이번 주 체크, 진도 숫자 입력":"체크, 밀린 것 적기, 진도 숫자 입력")]};
  }

  // 12/3 ~ 12/31: 원가회계·관세평가 강의 끝내기 (끝나면 그 자리에 회계 기출·무역실무)
  const accB=wgLeft
    ?[B("a1","08:50",120,"원가회계","2강 + 직후 예제 손으로 다시 풀기, 마지막 5분 오답 노트")]
    :[B("a1","08:50",60,"회계 기출","원가 완강 · 단원별 10문항, 틀린 건 오답 노트"),B("a1b","09:55",60,"무역실무","1강 1.75배속 + 개념 3개 적기")];
  const pgB=pgLeft
    ?B("a2","11:00",60,"관세평가",`1강 + 핵심 3줄 (남은 ${17-S.prog.pg}강)`)
    :B("a2","11:00",60,"무역실무","관세평가 완강 · 1강 1.75배속 + 개념 3개 적기");
  const sat=dow===6;
  return{label:"12월 · 원가·관세평가 완강 · 5.5시간",b:[
    B("w1","08:30",15,"관세율표 복습","어제·3일 전·7일 전 류를 소리 내어"),
    ...accB,
    pgB,
    B("w3","13:00",60,"관세법 회독","형광펜 25p + 답안 목차 4줄"),
    B("w4","14:05",40,"무역영어 기출",`20문항 · 주제: ${topic}`),
    B("w2","14:50",15,"관세율표 신규",ryDone?"1회전 완료, 약한 류 복습":`${n}~${n2}류 앞글자 소리 내어 5회`),
    ...(sat?[B("w6","15:10",60,"내국소비세법","주말 기출 20문항, 틀린 지문 기본서 표시")]:[]),
    B("w8",sat?"16:15":"15:10",10,"마감 점검","체크, 밀린 것 적기, 진도 숫자 입력")]};
}
// 그날 계획 중 끝낸 비율(분 기준, 0~1)
function dayRatio(d,S){
  const k=key(d),done=S.done[k];if(!done)return 0;
  const sc=sched(d,S);let t=0,m=0;sc.b.forEach(b=>{t+=b.m;if(done[b.id])m+=b.m});
  return t?Math.min(1,m/t):0;
}
// 연속 수련일: 계획의 60% 이상 끝낸 날이 끊기지 않고 이어진 수 (오늘은 채웠을 때만 셈)
function streak(S,today){
  let n=0,d=new Date(today);
  if(dayRatio(d,S)<.6)d=add(d,-1);
  while(key(d)>=PLAN_START&&dayRatio(d,S)>=.6){n++;d=add(d,-1)}
  return n;
}
const today=()=>{const t=new Date();t.setHours(0,0,0,0);return t};

window.PLAN={pad,key,parse,add,diffDays,fmt,WD,isStudy,SEG,ITEMS,CPS,load,save,expected,segOf,sched,end,dayRatio,streak,today,
  exam1,exam2,wildStart,setRaw,raw,PLAN_START,REPLAN,EXAM1_DEFAULT,EXAM2_DEFAULT,WILD_START_DEFAULT};
})();
