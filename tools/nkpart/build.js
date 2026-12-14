// node tools/nkpart/build.js → nkpart-data.js 생성 (단원 내용 + 단원별 기출 문제 id)
const path=require("path"),fs=require("fs");
const units=require("./units.js");
const ids=require("./classify.js");
const total=Object.values(ids).reduce((a,b)=>a+b.length,0);
const yearOf=id=>+id.slice(0,4);
for(const u of units){
  u.ids=(ids[u.id]||[]).slice().sort((a,b)=>yearOf(b)-yearOf(a)||(+a.split("-")[2])-(+b.split("-")[2]));
  if(!u.ids.length)throw new Error("기출 없는 단원 "+u.id);
}
const out="// 자동 생성: node tools/nkpart/build.js (내용은 tools/nkpart/units.js, 분류는 classify.js)\nwindow.NKP="+JSON.stringify(units)+";\n";
fs.writeFileSync(path.join(__dirname,"../../nkpart-data.js"),out);
console.log("units",units.length,"questions",total);
