// 1차 기출 회차 분석 — 문제를 주제·유형으로 나누고, 틀린 곳에서 다음 공부를 고른다.
// 관세법은 jomun-data.js(문제 → 조문 → 장) 연결을 먼저 쓰고, 없으면 해설의 '법 제N조'로, 그래도 없으면 낱말로 나눈다.
// 다른 과목은 문제·선지·해설에 나오는 낱말로 나눈다. 낱말 분류라 몇 문제는 엉뚱한 칸에 들어갈 수 있다.
(function(){
const LAW_CH=[ // [끝 조문, 장 이름]
 [13,"제1장 총칙"],[48,"제2장 과세가격과 부과·징수"],[87,"제3장 세율과 품목분류"],[109,"제4장 감면·환급·분할납부"],
 [132,"제5장 납세자 권리·불복"],[153,"제6장 운송수단"],[212,"제7장 보세구역"],[225,"제8장 운송"],[261,"제9장 통관"],
 [268,"제10장 자료제출 등"],[282,"제11장 벌칙"],[319,"제12장 조사와 처분"],[999,"제13장 보칙"]];
const lawChOf=n=>LAW_CH.find(([e])=>n<=e)[1];
const R=(re,t)=>[re,t];
const KW={
 law:[
  R(/과세가격|거래가격|가산|공제|특수관계|관세평가|권리사용료|운임.*보험료/,"제2장 과세가격과 부과·징수"),
  R(/납세의무|제척기간|소멸시효|담보|가산세|부과고지|신고납부|보정|수정신고|경정|과세물건|적용법령|확정시기/,"제2장 과세가격과 부과·징수"),
  R(/덤핑|상계관세|보복관세|긴급관세|조정관세|할당관세|계절관세|편익관세|간이세율|합의세율|탄력관세|품목분류|세율/,"제3장 세율과 품목분류"),
  R(/감면|면세|환급|분할납부|재수입|재수출|외교관/,"제4장 감면·환급·분할납부"),
  R(/불복|심사청구|심판청구|이의신청|과세전적부심사|권리헌장|납세자/,"제5장 납세자 권리·불복"),
  R(/국제항|입항|출항|선박|항공기|하역|승무원|선용품|기용품|차량/,"제6장 운송수단"),
  R(/보세구역|보세창고|보세공장|보세전시장|보세건설장|보세판매장|종합보세|지정장치장|세관검사장|특허|장치기간|체화|매각/,"제7장 보세구역"),
  R(/보세운송|내국운송|조난물품/,"제8장 운송"),
  R(/수입신고|수출신고|통관|원산지|지식재산|검사|신고수리|즉시반출|수리전 반출|우편물|전자상거래/,"제9장 통관"),
  R(/벌칙|밀수|관세포탈|양벌|몰수|추징|과태료|징역|벌금/,"제11장 벌칙"),
  R(/통고처분|압수|조사|고발|관세범/,"제12장 조사와 처분"),
  R(/정의|기한|기간|서류의 송달|관세징수의 우선/,"제1장 총칙")],
 trade:[
  R(/Incoterms|인코텀즈|\b(EXW|FCA|FAS|FOB|CFR|CIF|CPT|CIP|DAP|DPU|DDP)\b/,"인코텀즈"),
  R(/UCP|ISBP|eUCP|URR|신용장|L\/C|letter of credit|documentary credit|issuing bank|confirming bank|nominated bank|beneficiary|negotiat|presentation|credit/i,"신용장 (UCP 600·ISBP)"),
  R(/URC|추심|collection|D\/P|D\/A|remittance|송금|factoring|팩토링|forfaiting|포페이팅|URDG|ISP98|stand-?by|보증신용장|demand guarantee/i,"추심·보증·대금결제"),
  R(/보험|insurance|insured|insurer|underwriter|MIA|Institute Cargo|ICC ?\(|general average|particular average|해손|위부|abandonment|subrogation/i,"해상보험"),
  R(/B\/L|bill of lading|선하증권|sea waybill|air waybill|운송|Hague|Hamburg|Rotterdam|charter|용선|demurrage|freight|carrier|container|컨테이너|multimodal|복합운송|shipping|vessel/i,"운송·선적서류"),
  R(/중재|arbitration|arbitral|New York Convention|뉴욕협약|mediation|조정|claim|클레임|dispute/i,"클레임·분쟁해결"),
  R(/CISG|비엔나|offer|acceptance|청약|승낙|breach|계약위반|avoid|damages|force majeure|불가항력|conformity|seller.*buyer|buyer.*seller|contract/i,"매매계약 (CISG)"),
  R(/./,"무역서신·용어")],
 nk:[
  R(/교통ㆍ에너지ㆍ환경세|교통·에너지·환경세|교통에너지환경세/,"교통·에너지·환경세"),
  R(/주세|주류|주정|발효주|증류주|탁주|약주|맥주|청주|과실주|소주|위스키|브랜디|일반증류주/,"주세"),
  R(/개별소비세|과세유흥장소|입장행위|보석|귀금속|승용자동차|유류|투전기|골프장|경마장|카지노|모피|가구/,"개별소비세"),
  R(/부가가치세|공급가액|매입세액|매출세액|세금계산서|영세율|면세|간이과세|사업자등록|공급시기|대손세액|의제매입|과세표준|재화|용역|사업자/,"부가가치세"),
  R(/./,"기타 (교육세·농특세·총칙)")],
 acc:[
  R(/제조간접원가|배부|공헌이익|손익분기|CVP|표준원가|변동원가계산|전부원가계산|활동기준|결합원가|부산물|종합원가|개별원가|완성품환산|재공품|기회원가|관련원가|대체가격|예산|차이분석|가격차이|능률차이|조업도차이|원가동인|직접노무|직접재료|제조원가|원가행태|고저점|분리점/,"원가·관리회계"),
  R(/현금흐름/,"현금흐름표"),
  R(/리스/,"리스"),
  R(/수익|고객과의 계약|수행의무|거래가격|진행률|건설계약|반품|보증|라이선스/,"수익 인식"),
  R(/재고자산|매출원가|저가법|순실현가능|선입선출|가중평균|매출총이익|소매재고/,"재고자산"),
  R(/유형자산|감가상각|재평가|손상|무형자산|차입원가|투자부동산|정부보조금|복구원가|개발비|영업권/,"유·무형자산"),
  R(/금융자산|금융부채|사채|유효이자|상각후원가|기타포괄손익-공정가치|당기손익-공정가치|지분상품|채무상품|전환사채|신주인수권|손실충당금|매출채권|대손|현재가치/,"금융자산·부채"),
  R(/충당부채|우발|자본금|자기주식|이익잉여금|배당|주식기준보상|주당이익|자본잉여금|감자|증자/,"부채·자본"),
  R(/법인세|이연법인세|확정급여|퇴직급여|종업원급여/,"법인세·종업원급여"),
  R(/개념체계|재무제표|질적 특성|측정기준|회계정책|오류수정|추정의 변경|중간재무|보고기간후/,"개념체계·재무제표"),
  R(/./,"기타 재무회계")]
};
let lawMap=null;
function buildLaw(){
  lawMap={};
  const J=window.JM;if(!J||!J.L)return;
  J.L.forEach(a=>(a.ex||[]).forEach(id=>{if(!lawMap[id])lawMap[id]={ch:a.ch.replace(/\s+/," "),no:a.no,ti:a.ti}}));
}
function text(q){return [q.q.map(x=>Array.isArray(x[1])?x[1].join(" "):x[1]).join(" "),q.o.join(" "),q.x||""].join(" ")}
function topic(q){
  if(q.s==="law"){
    if(!lawMap)buildLaw();
    const m=lawMap[q.id];
    if(m){const n=parseInt(m.no);return {t:lawChOf(n),art:`제${m.no}조 ${m.ti}`}}
    const a=(q.x||"").match(/법\s*제\s*(\d+)조/);
    if(a)return {t:lawChOf(+a[1]),art:`제${a[1]}조`};
  }
  const s=text(q);
  for(const [re,t] of KW[q.s]||[])if(re.test(s))return {t};
  return {t:"기타"};
}
// 문제 유형: 고르기·개수 / 계산 / 빈칸·조문 / 옳지 않은 것 / 옳은 것
function kind(q){
  const lead=(q.q[0]&&q.q[0][0]==="p"?q.q[0][1]:"")+" "+q.q.filter(x=>x[0]==="p").map(x=>x[1]).join(" ");
  if(/들어갈|\(\s*[ㄱㄴㄷ]\s*\)|빈칸/.test(lead))return "빈칸·숫자형";
  if(/모두 고른|개수|몇 개|짝지어진|연결/.test(lead))return "고르기·개수형";
  if(/금액|얼마|계산|구하|산출|증가액|감소액|\(단위/.test(lead)||q.o.length&&q.o.every(o=>/^\s*[₩￦$(]?\s*-?[\d,.]+/.test(o||"")))return "계산형";
  if(/옳지 않은|틀린 것|잘못된|아닌 것|아닌 경우|않는 것|않은 것|NOT|INCORRECT|incorrect|not correct|FALSE|least|LEAST/.test(lead))return "옳지 않은 것 찾기";
  if(/옳은 것|맞는 것|해당하는|있는 것은|있는 자는|correct|CORRECT|true|TRUE|best|BEST/.test(lead))return "옳은 것 찾기";
  return "기타 유형";
}
// 처방: 약한 주제마다 앱 안에서 갈 곳과 할 일
function rx(s,t){
  if(s==="law")return {go:"jomun",gl:"관세법 3단",tip:`${t} 조문을 법·시행령까지 한 번 읽고, 이 장 기출만 골라 다시 푼다`};
  if(s==="trade"){
    if(t==="인코텀즈")return {go:"trademap",gl:"무역영어 지도",tip:"11개 규칙의 위험·비용 이전 지점을 규칙 맞히기로 다시 잡는다"};
    if(/신용장|추심/.test(t))return {go:"trade",gl:"무역영어 문제",tip:"UCP 600 조항(서류심사 5은행영업일, 일치 제시 등) 숫자와 용어를 정리노트로 반복한다"};
    if(t==="해상보험")return {go:"trademap",gl:"무역영어 지도",tip:"ICC (A)(B)(C) 담보 범위 비교표를 가리고 채운다"};
    return {go:"trade",gl:"무역영어 문제",tip:"틀린 지문의 핵심 영어 표현을 선지 노트에 우리말로 고쳐 쓴다"};
  }
  if(s==="nk")return {go:"nkp",gl:"내국소비세 파트별",tip:`${t} 파트 요약과 함정을 보고 같은 파트 기출을 이어서 풀기`};
  if(t==="원가·관리회계")return {go:"jr",gl:"정리노트 회계 공식",tip:"공식을 가리고 쓴 뒤, 같은 유형 기출을 손으로 다시 계산한다"};
  return {go:"jr",gl:"정리노트 회계 공식",tip:`${t} 단원 강의 예제를 해설 없이 다시 풀고, 틀린 계산 단계를 적는다`};
}
window.GANA={topic,kind,rx};
})();
