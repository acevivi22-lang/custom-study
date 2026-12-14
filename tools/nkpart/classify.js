global.window={};require(require("path").join(__dirname,"../../gichul-data.js"));
const Q=window.Q1.filter(x=>x.s=="nk");
const R=[
 ["j3",/주세.*(면세|담보|보증|신고|납부|징수|환급|환입|과태료|반출된 것으로)|환입 주류|면세 주류/],
 ["j2",/주세.*(과세표준|세율|세액)/],
 ["j1",/주세.*(용어|정의|총칙|주정|전통주|납세의무|면허)/],
 ["e4",/개별소비세.*(면세|외국인전용판매장)/],
 ["e3",/개별소비세.*(과세표준|가격 계산|가격에 관한|가격을|신고|장부|기준가격)/],
 ["e2",/개별소비세.*(반출|과세시기|제조|사용되는|위탁)/],
 ["e1",/개별소비세.*(과세대상|과세물품|세율|입장|승용자동차)/],
 ["v12",/간이과세/],
 ["v5",/영세율/],
 ["v8",/세금계산서|영수증|합계표/],
 ["v9",/매입세액|대손|신용카드|의제매입|공통매입|재계산/],
 ["v6",/면세|면제/],
 ["v11",/가산세|수시부과|결정|경정|납세관리인|과태료|벌칙|질문|조사|납세보전|보칙|추계|장부/],
 ["v10",/예정신고|확정신고|환급|대리납부|신고와 납부|현금매출명세서|세액 등에 관한 특례|납부세액/],
 ["v4",/공급시기|공급장소/],
 ["v2",/사업장|납세지|사업자등록|총괄|사업자 단위|휴업|폐업의 신고|등록사항/],
 ["v7",/과세표준|공급가액|과세되는 부수토지|일괄/],
 ["v3",/재화|용역|과세거래|과세대상|부수|수입|과세되는 거래/],
 ["v1",/용어|정의|납세의무|과세기간|부가가치세/],
];
const OV={"2025-nk-23":"v10","2025-nk-36":"e3","2021-nk-31":"e1","2021-nk-34":"e2","2021-nk-35":"e1","2021-nk-38":"j1","2020-nk-38":"j1","2021-nk-22":"v5","2021-nk-28":"v10","2020-nk-13":"v7","2026-nk-14":"v7","2022-nk-21":"v7","2023-nk-6":"v3","2022-nk-6":"v3","2023-nk-18":"v7","2026-nk-21":"v9","2020-nk-8":"v4","2020-nk-10":"v7","2021-nk-30":"v11","2023-nk-17":"v10","2021-nk-26":"v10","2025-nk-15":"v4"};
const out={};const miss=[];
for(const q of Q){
  const s=q.q.filter(a=>a[0]=="p").map(a=>a[1]).join(" ");
  const stem=s.slice(0,160);
  let u=OV[q.id]||null;
  // law-specific first by stem law name
  const law=/^주세|^\S*주세법/.test(stem)?"j":/개별소비세/.test(stem.slice(0,60))?"e":"v";
  if(!u)for(const [k,re] of R){ if(k[0]!==law) continue; if(re.test(stem)){u=k;break} }
  if(!u){miss.push(q.id+" "+stem);continue}
  (out[u]=out[u]||[]).push(q.id);
}
module.exports=out;
if(process.argv[2]=="list"){const m={};Q.forEach(q=>m[q.id]=q);for(const k of Object.keys(out).sort())for(const id of out[k])console.log(k,id,m[id].q.filter(a=>a[0]=="p").map(a=>a[1]).join(" ").slice(0,75))}
else if(require.main===module){for(const k of Object.keys(out).sort())console.log(k,out[k].length);console.log("MISS",miss.length);miss.forEach(m=>console.log(m))}
