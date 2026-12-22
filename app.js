
{
"use strict";
const REGS = window.REGULATIONS||[], FAQS = window.FAQS||[], SCH = window.SCHEDULE||{meetings:[],events:[],plan:{}}, FILES = window.FILES||[], GUIDE = window.GUIDE||null;
const sv = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ICONS={
  search: sv('<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>'),
  home: sv('<path d="m3 10 9-7 9 7v10H4V10"/><path d="M9 20v-7h6v7"/>'),
  schedule: sv('<rect x="4" y="5" width="16" height="16" rx="3"/><path d="M8 3v5m8-5v5M4 11h16m-11 4h2m3 0h2m-7 3h2"/>'),
  gijiroku: sv('<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M10 11h5m-5 3h5m-5 3h3"/><path d="M4 7v14h11"/>'),
  keikaku: sv('<path d="M8 4h8v3H8z"/><path d="M16 5h2a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2"/><path d="m8.5 13 2.5 2.5 4.5-5"/>'),
  money: sv('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m9 8 3 4 3-4m-6 4h6m-6 3h6m-3-3v5"/>'),
  meeting: sv('<rect x="3" y="4" width="18" height="13" rx="3"/><path d="M8 21h8m-4-4v4M7 8h10m-10 4h6"/>'),
  committee: sv('<circle cx="9" cy="7" r="3"/><path d="M3 20v-3a6 6 0 0 1 12 0v3m1-16a3 3 0 0 1 0 6m2 4a5 5 0 0 1 3 5"/>'),
  member: sv('<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>'),
  shukko: sv('<rect x="3" y="7" width="18" height="14" rx="3"/><path d="M8 7V4h8v3M7 7v14m10-14v14"/>'),
  keicho: sv('<path d="M20 5c-3-3-7 0-8 2-2-3-6-5-9-1-4 6 6 12 9 14 4-3 12-9 8-15Z"/>'),
  sns: sv('<path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3Z"/><path d="m8 12 3 3 5-6"/>'),
  vision: sv('<path d="M4 20h17M6 16v-4m6 4V8m6 8V4"/>'),
  docs: sv('<path d="M6 3h9l5 5v13H6Z"/><path d="M14 3v6h6M9 12h8m-8 4h8"/>'),
  files: sv('<path d="M3 7a3 3 0 0 1 3-3h4l2 3h6a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Z"/>'),
  drive: sv('<path d="M8.5 4h7l5.5 9.5-3.5 6H6.5L3 13.5Z"/><path d="m8.5 4 5.5 9.5M3 13.5h11m-7.5 6 5.5-9.5"/>'),
  help: sv('<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 0 1 6 0c0 2-3 2-3 5m0 3h.01"/>'),
  clock: sv('<circle cx="12" cy="12" r="9"/><path d="M12 7v6l4 2"/>'),
  ext: sv('<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>'),
  pdf: sv('<path d="M6 3h9l5 5v13H6Z"/><path d="M14 3v6h6"/><path d="M9 16h6"/>'),
  arrow: sv('<path d="M5 12h14m-6-6 6 6-6 6"/>'),
  gian: sv('<rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9"/><path d="M10 13h4"/>'),
  nyukai: sv('<circle cx="10" cy="8" r="4"/><path d="M3 21v-1a7 7 0 0 1 11-5.7"/><path d="M19 14v6m-3-3h6"/>')
};
const GIAN = window.GIAN||{events:[],files:[]}, NYU = window.NYUKAI||{};
const regById = Object.fromEntries(REGS.map(r=>[r.id,r]));
const $main = document.getElementById("main"), $q = document.getElementById("q"), $tabs = document.getElementById("tabs");

const CATS = [
  {id:"schedule", name:"予定", desc:"会議日程・上程期限・事業・大会"},
  {id:"gijiroku", name:"議事録", desc:"会議ごとの決定事項・報告・次回までの対応"},
  {id:"keikaku", name:"計画書", desc:"事業計画書の使い方：つくる→上程→会議後→事業後"},
  {id:"gian", name:"過去議案", desc:"過去の事業・議案をキーワードで探す（令和4〜8年度）"},
  {id:"nyukai", name:"入会申込", desc:"オンライン申込フォームと、今月・累計の申込人数"},
  {id:"money", name:"お金", desc:"会費・入会金・交際費・予算・補助金"},
  {id:"meeting", name:"会議・上程", desc:"役員会・正副会長会議・議案の出し方"},
  {id:"drive", name:"Googleドライブ", desc:"フォルダの場所・提出・名前の付け方を画面つきで"},
  {id:"committee", name:"委員会運営", desc:"開催・役割分担・会議室・様式"},
  {id:"member", name:"入会・組織", desc:"入会・退会・役員・総会・同好会"},
  {id:"shukko", name:"出向・大会", desc:"出向の条件と補助・大会の登録費"},
  {id:"keicho", name:"慶弔", desc:"結婚・お見舞い・訃報・葬儀対応"},
  {id:"sns", name:"SNS・個人情報", desc:"公式SNSの投稿・名簿の扱い"},
  {id:"vision", name:"ビジョン・KPI", desc:"会長所信・中長期目標・2027年度KPI"},
  {id:"docs", name:"資料一覧", desc:"規則・内規・運営資料の要約と原文"},
  {id:"files", name:"ファイル", desc:"Googleドライブの全ファイルと更新状況"}
];
const catName = id => (CATS.find(c=>c.id===id)||{}).name||"";
const MINUTES = REGS.filter(r=>r.group==="議事録").map(r=>{ const m=r.id.match(/_(\d{4})(\d{2})(\d{2})/); const date=m?`${m[1]}-${m[2]}-${m[3]}`:""; const src=(window.SOURCES||[]).filter(s=>s.docId===r.id).map(s=>(s.modified||"").slice(0,10)).sort().pop()||date; const kind=/役員会/.test(r.title)?"役員会":/正副/.test(r.title)?"正副会長会議":/総会/.test(r.title)?"総会":"会議"; return {r,date,updated:src,kind}; }).sort((a,b)=>b.date.localeCompare(a.date));
const KFAQS = FAQS.filter(f=>(f.refs||[]).some(([r])=>r==="keikaku_iin"||r==="keikaku_exec"));

// ---------- 文字列 ----------
const norm = s => (s||"").normalize("NFKC").toLowerCase().replace(/\s+/g,"");
const esc = s => String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const stripTags = s => (s||"").replace(/<[^>]+>/g,"");
const bigrams = s => { const o=[]; for(let i=0;i<s.length-1;i++) o.push(s.slice(i,i+2)); if(s.length===1) o.push(s); return o; };
const W = "日月火水木金土";
const pd = s => { const [y,m,d]=s.split("-").map(Number); return d?new Date(y,m-1,d):new Date(y,m-1,1); };
const fd = s => { if(!s) return ""; const p=s.split("-"); if(p.length<3) return `${+p[1]}月`; const d=pd(s); return `${d.getMonth()+1}/${d.getDate()}<small>(${W[d.getDay()]})</small>`; };
const today = (()=>{ const p=new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Tokyo"}).format(new Date()).split("-").map(Number); return new Date(p[0],p[1]-1,p[2]); })();
const isPast = s => s && s.split("-").length===3 ? pd(s) < today : (s ? new Date(pd(s).getFullYear(), pd(s).getMonth()+1, 0) < today : false);

const SYN = {
  "履歴":["変更履歴","復元"],"戻した":["復元","変更履歴"],"戻す":["復元","変更履歴"],"復元":["変更履歴"],"バージョン":["変更履歴","版"],"招待":["共有","権限"],"権限":["共有","閲覧者","編集者"],"アカウント":["Googleアカウント","ログイン"],"ログイン":["アカウント","アクセス権"],"指摘":["コメント","赤字"],"コメント":["指摘"],"マニュアル":["説明書","使い方"],"使い方":["Googleドライブ","マニュアル"],"編集できない":["権限","閲覧者"],
  "やめ":["脱退","退会"],"辞め":["脱退","退会"],"退会":["脱退"],"年会費":["会費"],"お金":["会費","補助","円"],"払":["納入","徴収"],"返金":["返還"],"滞納":["催告"],"未納":["催告"],
  "香典":["死亡","弔慰"],"葬":["死亡","訃報","葬儀対応"],"亡くな":["死亡","訃報"],"通夜":["葬儀対応","訃報"],"親":["1親等"],"父":["1親等"],"母":["1親等"],"妻":["配偶者"],"夫":["配偶者"],
  "祝":["慶事"],"入院":["療養"],"病気":["疾病","療養"],"けが":["療養"],"怪我":["療養"],"旅費":["交通費"],"新幹線":["交通費"],"ホテル":["宿泊費"],
  "県連":["愛知県連"],"日本yeg":["日本商工会議所青年部"],"インスタ":["sns"],"facebook":["sns"],"部活":["同好会"],"サークル":["同好会"],"ゴルフ":["同好会"],"ソフトボール":["ソフトボール"],"サッカー":["サッカー"],
  "定足数":["2分の1"],"委任状":["書面","代理人"],"何歳":["50歳"],"入る":["入会"],"紹介":["推薦人"],"選挙":["選考委員会"],"接待":["交際費"],"手土産":["交際費"],"名簿":["個人情報"],
  "締切":["期限","上程"],"締め切":["期限","上程"],"いつまで":["期限"],"提出":["上程"],"何時":["開会","集合"],"携帯":["携帯電話"],"食事":["飲食"],"部屋":["会議室"],
  "幹事":["運営幹事","懇親会"],"仕事":["役割"],"目標":["kgi","kpi"],"満足度":["価値実感度"],"商談":["ビジネス効果"],"引継":["引継ぎ"],"精算":["領収書"],
  "予算":["予算額","収支予算","予算"],"いくら":["予算額"],"補助金":["補助金"],"予定":["スケジュール"],"日程":["スケジュール"],"いつ":["スケジュール"],"次の":["スケジュール"],"スケジュール":["スケジュール"],"懇親会":["懇親会"],
  "ドライブ":["googleドライブ","フォルダ"],"drive":["googleドライブ","フォルダ"],"フォルダ":["フォルダ","googleドライブ"],"アップ":["フォルダ","上程"],"格納":["フォルダ","上程"],"置く":["フォルダ"],"置き場":["フォルダ"],"url":["リンク","共有"],"リンク":["url","共有"],"アクセス":["アクセス権"],"開けない":["アクセス権"],"見られない":["アクセス権"],"スマホ":["スマホ","スター"],"消し":["削除"],"コピー":["コピーを作成"],"会議資料":["01_会議資料"],
  "計画書":["事業計画書","計画書"],"スプレッドシート":["事業計画書"],"セル":["計画書"],"入力":["入力","計画書"]
};
const STOP = /[はがをにでとのもかへやよねなどだ、。？?！!・「」（）()]/g;
function queryTerms(raw){
  const n = norm(raw);
  const parts = n.split(STOP).map(s=>s.replace(/(ですか|ますか|ください|教えて|について|とは|したい|したら|する|いくら|どう|なに|何|いつ|誰|どこ)$/,"")).filter(s=>s.length>=2);
  const extra = new Set();
  for(const k in SYN){ if(n.includes(norm(k))) SYN[k].forEach(w=>extra.add(norm(w))); }
  const terms=[...new Set(parts)];
  return {n, terms, extra:[...extra].filter(w=>!terms.includes(w))};
}

// ---------- 索引 ----------
const DOCS = [];
REGS.forEach(r=>r.articles.forEach(a=>{
  const tt = a.table ? [a.table.head.join(" "), ...a.table.rows.map(x=>x.join(" "))].join("\n") : "";
  const body = [a.text||"", tt].filter(Boolean).join("\n");
  DOCS.push({type:"art", reg:r, art:a, body, idx:norm(r.title+" "+a.no+" "+(a.title||"")+" "+body)});
}));
FAQS.forEach(f=>DOCS.push({type:"faq", faq:f, idx:norm(f.q+" "+f.k+" "+(f.s||"")+" "+stripTags(f.a))}));
const SCHITEMS = [
  ...SCH.meetings.map(m=>({kind:"meet", date:m.date, name:m.name, m})),
  ...SCH.events.map(e=>({kind:"ev", date:e.date||e.month, name:e.name, e}))
].sort((a,b)=>a.date.localeCompare(b.date));
FILES.forEach(f=>DOCS.push({type:"file", f, idx:norm("ファイル 原本 "+f.name+" "+f.folder)}));
SCHITEMS.forEach(it=>DOCS.push({type:"sch", it, idx:norm("スケジュール 予定 "+it.name+" "+(it.m?it.m.room+" 会議 懇親会 "+it.m.party:"")+" "+(it.e?(it.e.committee||"")+"委員会 "+it.e.targets.join(" "):"")+" "+(+it.date.split("-")[1])+"月")}));
const BUDGET=[]; (regById.yosan?regById.yosan.articles:[]).forEach(a=>{ if(!a.table) return; a.table.rows.forEach(r=>{ const label=r[0]; const keys=label.replace(/[()（）・、]/g," ").split(/\s+/).map(norm).filter(k=>k.length>=2); BUDGET.push({label,amount:r[1],memo:r[2]||"",art:a.no,keys}); }); });
(regById.yosan?regById.yosan.articles:[]).filter(a=>!a.table&&a.text).forEach(a=>a.text.split(/[／\n]/).forEach(seg=>{ const m=seg.match(/^(?:負担金：|通信費：)?([^0-9０-９(（]{2,})([0-9,]+円)(.*)$/); if(m){ const label=m[1].trim(); BUDGET.push({label,amount:m[2],memo:m[3].replace(/^[(（]|[)）]$/g,""),art:a.no,keys:[norm(label)]}); } }));
function budgetHits(raw){ if(/計画書/.test(raw)) return []; const n=norm(raw); if(!/予算|いくら|円|費|金|補助/.test(raw) && !BUDGET.some(b=>b.keys.some(k=>k.length>=3&&n.includes(k)))) return []; const core=n.replace(/の?予算(額)?|はいくら|いくら|\?|？/g,""); return BUDGET.filter(b=>b.keys.some(k=>n.includes(k)||(core.length>=2&&k.includes(core)))).slice(0,6); }
const COMS=["国際","共鳴","革新","承継","共創","ええじゃないか","渉外","総務"];
const comKey = c => c==="継承"?"承継":c;
function tableRows(rid,ano){ const r=regById[rid]; const a=r&&r.articles.find(x=>x.no===ano); return a&&a.table?a.table.rows:[]; }
function comProfile(c){
  const m = x => comKey(String(x).replace(/委員会.*$/,"").replace(/[()（）]/g,"").replace(/^承継継承$/,"承継"))===c || String(x).includes(c+"委員会") || (c==="承継"&&String(x).includes("継承委員会"));
  const out=[];
  const chair=(tableRows("soshiki","O-2").find(r=>m(r[0]))||[])[1]; if(chair) out.push(["委員長",chair]);
  const vp=tableRows("soshiki","O-1").find(r=>String(r[2]).includes(c)); if(vp) out.push(["担当副会長",vp[1]]);
  const k=tableRows("kpi2027","K-2").find(r=>m(r[0])); if(k){ out.push(["行動指針",k[1]]); out.push(["2027年度KPI",`会員増強 ${k[2]}名／価値実感度 ${k[3]}／ビジネス効果 ${k[4]}万円(10月末/年度末)`]); }
  const sh=tableRows("shishin","S-2").find(r=>m(r[0])); if(sh){ out.push(["主な役割",sh[1]]); out.push(["期待する成果",`増強：${sh[2]}／実感度：${sh[3]}／ビジネス：${sh[4]}`]); }
  const y=tableRows("yosan","Y-3").find(r=>m(r[0])); if(y) out.push(["予算(案)",`${y[1]}(${y[2]})`]);
  const ev=(SCH.events||[]).filter(e=>e.committee===c).map(e=>`${e.date?(+e.date.split("-")[1])+"/"+(+e.date.split("-")[2]):(+e.month.split("-")[1])+"月"} ${e.name}`); if(ev.length) out.push(["担当事業",ev.join("／")]);
  return out;
}
const DF = new Map();
DOCS.forEach(d=>{ d.bg=new Map(); bigrams(d.idx).forEach(b=>d.bg.set(b,(d.bg.get(b)||0)+1)); d.bg.forEach((_,b)=>DF.set(b,(DF.get(b)||0)+1)); });
const N = DOCS.length, idf = b => Math.log(1+N/(DF.get(b)||N*10));
function score(d,Q){
  let s=0; new Set(bigrams(Q.n)).forEach(b=>{ const tf=d.bg.get(b); if(tf) s+=idf(b)*(1+Math.log(tf)); });
  Q.terms.forEach(t=>{ if(d.idx.includes(t)) s+=3*t.length; });
  Q.extra.forEach(t=>{ if(d.idx.includes(t)) s+=2.5*Math.min(t.length,4); });
  s/=Math.sqrt(Math.max(40,d.idx.length)/120);
  if(d.type==="faq") s*=1.25;
  return s;
}
function search(raw){
  const Q=queryTerms(raw); if(!Q.n) return null;
  const sc=DOCS.map(d=>({d,s:score(d,Q)})).filter(x=>x.s>0).sort((a,b)=>b.s-a.s);
  const top=sc.length?sc[0].s:0;
  const pick=(t,r,min,max)=>{ const l=sc.filter(x=>x.d.type===t); const t0=l.length?l[0].s:0; return l.filter(x=>x.s>=Math.max(t0*r,min)).slice(0,max); };
  return {Q, faqs:sc.filter(x=>x.d.type==="faq"&&x.s>=Math.max(top*0.55,6)).slice(0,3), sch:pick("sch",0.6,8,8), arts:pick("art",0.3,2,20), files:pick("file",0.7,10,5)};
}
function highlight(text,Q){
  const w=[...Q.terms,...Q.extra].filter(x=>x.length>=2).sort((a,b)=>b.length-a.length);
  let h=esc(text); if(!w.length) return h;
  return h.replace(new RegExp("("+w.map(x=>esc(x).replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")+")","gi"),"<mark>$1</mark>");
}
function snippet(body,Q){
  const n=body.normalize("NFKC").toLowerCase(); let pos=-1;
  for(const w of [...Q.terms,...Q.extra].filter(x=>x.length>=2)){ pos=n.indexOf(w); if(pos>=0) break; }
  const st=Math.max(0,pos<0?0:pos-20); return (st>0?"…":"")+body.slice(st,st+90).replace(/\n/g," ");
}

// ---------- 部品 ----------
const refBtn = (rid,ano) => regById[rid] ? `<button class="ref" data-reg="${esc(rid)}" data-art="${esc(ano)}">${esc(regById[rid].title.replace(/\(.*\)$/,""))} ${esc(ano)}</button>` : "";
const faqRow = (f,open) => `<div class="row${open?" open":""}"><button data-toggle aria-expanded="false"><div class="q">${esc(f.q)}</div><div class="s">${esc(f.s||"")}</div></button>
  <div class="more">${f.a}<div class="refs">${f.refs.map(([r,a])=>refBtn(r,a)).join("")}</div></div></div>`;
function schRow(it, flags){
  const nx = flags&&flags.next, past = isPast(it.date);
  if(it.kind==="meet"){ const m=it.m;
    return `<div class="row${past?" past":""}${nx?" next":""}"><button data-toggle aria-expanded="false"><div class="ev"><div class="d">${fd(m.date)}</div><div><div class="n">${nx?'<span class="nextlabel">次回 </span>':""}${esc(m.name)}</div><span class="tag">${esc(m.kind)}</span><span class="tag m">${esc(m.room)}</span></div></div></button>
    <div class="more"><dl class="kv"><dt>上程期限</dt><dd>${m.deadlines.map(esc).join("<br>")}</dd><dt>会議室</dt><dd>${esc(m.room)}</dd><dt>懇親会幹事</dt><dd>${esc(m.party||"未定")}</dd><dt>時間</dt><dd>${m.kind==="役員"?"18:50集合・19:00開会(原則)":"開催案内で確認"}</dd></dl></div></div>`; }
  const e=it.e;
  return `<div class="row${past?" past":""}${nx?" next":""}"><div style="padding:16px 19px"><div class="ev"><div class="d">${fd(e.date||e.month)}</div><div><div class="n">${nx?'<span class="nextlabel">次回 </span>':""}${esc(e.name)}</div>${e.committee?`<span class="tag">${esc(e.committee)}委員会</span>`:""}${e.targets.map(t=>`<span class="tag m">${esc(t)}</span>`).join("")}</div></div></div></div>`;
}
const TYPEL={doc:"Word",gdoc:"ドキュメント",sheet:"Excel",gsheet:"スプレッドシート",pdf:"PDF",img:"画像",slide:"スライド"};
const daysAgo = d => d ? Math.floor((today - pd(d))/86400000) : 9999;
// 元ファイルは閲覧専用ビューアで開く（ダウンロード・編集ボタンを出さない）
const fileIdOf = u => (String(u||"").match(/\/d\/([\w-]{20,})/)||[])[1]||"";
function previewUrl(u,type){ const id=fileIdOf(u); if(!id) return ""; if(type==="gdoc"||/docs\.google\.com\/document/.test(u)) return `https://docs.google.com/document/d/${id}/preview`; if(type==="gsheet"||/docs\.google\.com\/spreadsheets/.test(u)) return `https://docs.google.com/spreadsheets/d/${id}/preview`; if(/docs\.google\.com\/presentation/.test(u)) return `https://docs.google.com/presentation/d/${id}/preview`; return `https://drive.google.com/file/d/${id}/preview`; }
const viewAttr = (u,type,name) => { const pv=previewUrl(u,type); return pv?`data-viewu="${esc(pv)}" data-viewn="${esc(name)}"`:""; };
const fileRow = f => `<div class="row">${previewUrl(f.url,f.type)?`<button class="frow" ${viewAttr(f.url,f.type,f.name)}>`:`<div class="frow">`}<div class="n">${daysAgo(f.modified)<=7?'<span class="nextlabel">新 </span>':""}${esc(f.name)}</div><div class="meta">${esc(TYPEL[f.type]||"")}${f.modified?"・"+esc(f.modified.replace(/-/g,"/"))+" 更新":""}</div>${previewUrl(f.url,f.type)?"</button>":"</div>"}${f.doc&&regById[f.doc]?`<button class="ref" style="margin:0 14px 10px" data-reg="${esc(f.doc)}">要約を見る</button>`:""}${newestOf(f)!==f&&previewUrl(newestOf(f).url,newestOf(f).type)?`<button class="ref newer" style="margin:0 14px 10px" ${viewAttr(newestOf(f).url,newestOf(f).type,newestOf(f).name)}>最新版を見る（${esc(ymd(newestOf(f).modified))}）</button>`:""}</div>`;
const verRow = g => fileRow(g.top)+(g.olds.length?`<div class="oldver-wrap">${oldVers(g.olds)}</div>`:"");
// 似た名前のファイルは同じ資料の別の版とみなし、更新日が新しいものを先に出す（旧版・修正前・削除済みは後ろ）
const verKey = f => String(f.name||"").normalize("NFKC").toLowerCase().replace(/\.(xlsx?|docx?|pptx?|pdf|png|jpe?g|mp4|mov|zip)_?(?=$|[\s(])/g,"").replace(/\([^()]*(版|案|済|修正前|コピー|リンク|\d)[^()]*\)/g,"").replace(/のコピー|_?修正(済み?|版|前)|最新版?|旧版/g,"").replace(/20\d{2}[-\/.年]?\d{1,2}[-\/.月]?\d{1,2}日?/g,"").replace(/^\d{1,2}[_\-. ]/,"").replace(/[\s_\-・.]+/g,"")+"|"+(f.type||"");
const isOldVer = f => /旧版|修正前|削除済み|原本と内容が異なる/.test(f.name||"");
const cmpVer = (a,b) => (isOldVer(a)-isOldVer(b)) || String(b.modified||"").localeCompare(String(a.modified||""));
const VERS = new Map(); FILES.forEach(f=>{ const k=verKey(f); VERS.has(k)?VERS.get(k).push(f):VERS.set(k,[f]); }); VERS.forEach(l=>l.sort(cmpVer));
const versOf = f => VERS.get(verKey(f))||[f];
const newestOf = f => versOf(f)[0];
// 一覧を版ごとにまとめる：[{top:一番新しい版, olds:それ以外}]
function groupVers(list){ const m=new Map(); list.forEach(f=>{ const k=verKey(f); if(!m.has(k)){ const l=versOf(f); m.set(k,{top:l[0],olds:l.slice(1)}); } }); return [...m.values()]; }
const ymd = d => String(d||"").replace(/-/g,"/");
const oldVers = olds => olds.length?`<details class="oldver"><summary>以前の版（${olds.length}件）</summary>${olds.map(f=>previewUrl(f.url,f.type)?`<button class="oldver-item" ${viewAttr(f.url,f.type,f.name)}><span>${esc(ymd(f.modified))}</span>${esc(f.name)}<small>${esc(f.folder)}</small></button>`:`<div class="oldver-item"><span>${esc(ymd(f.modified))}</span>${esc(f.name)}<small>${esc(f.folder)}</small></div>`).join("")}</details>`:"";
// 組織図・基本方針：専用フォルダと同じ名前の資料から、一番新しい版を最初に出す
const ORG_FOLDER="02_組織図・基本方針";
function orgPanel(home){
  const g=groupVers(FILES.filter(f=>String(f.folder||"").split("/").pop()===ORG_FOLDER||f.doc==="soshiki")).filter(x=>previewUrl(x.top.url,x.top.type)&&!/削除済み/.test(x.top.name));
  if(!g.length) return "";
  return `<section class="org-panel"><div class="section-head"><h2>${ICONS.member}組織図・基本方針</h2>${home?'<button class="text-button" data-cat="member">入会・組織を見る</button>':""}</div>
  ${g.map(({top,olds})=>`<div class="org-file"><div class="org-main"><div><span class="org-tag">最新版</span><b>${esc(ymd(top.modified))} 更新</b><p>${esc(top.name)}</p></div><div class="org-actions"><button class="primary-button" ${viewAttr(top.url,top.type,top.name)}>組織図を開く</button>${top.doc&&regById[top.doc]?`<button class="btn-line" data-reg="${esc(top.doc)}">役職・氏名の一覧</button>`:""}</div></div>${oldVers(olds)}</div>`).join("")}</section>`;
}
const nextItems = (list,k) => list.filter(it=>it.date.split("-").length===3 && !isPast(it.date)).slice(0,k);

// ---------- 画面 ----------
let view = {v:"home"}; const stack=[];
const metaCount = c => c.id==="gian"?GIAN.events.length:c.id==="nyukai"?(NYU.total||0):c.id==="schedule"?SCHITEMS.length:c.id==="docs"?REGS.length:c.id==="files"?FILES.length:c.id==="keikaku"?KFAQS.length:c.id==="gijiroku"?MINUTES.length:FAQS.filter(f=>f.cat===c.id).length;
function setTabs(active){
  $tabs.innerHTML=CATS.map(c=>`${c.id==="schedule"?'<div class="side-label">分類から探す</div>':c.id==="docs"?'<div class="side-label source-label">元資料を確認</div>':''}<button class="nav-item ${c.id===active?'active':''}" data-cat="${c.id}" aria-current="${c.id===active?'page':'false'}">${ICONS[c.id]}<span>${esc(c.name)}</span><span class="nav-count">${c.id==="nyukai"?navBubble():c.id==="gijiroku"&&MINUTES.some(x=>isNew(x.updated))?'<span class="badge-new sm">NEW</span>':metaCount(c)}</span></button>`).join("");
  document.body.dataset.view=view.v;
  document.getElementById("current-page").textContent=view.v==="home"?"ホーム":view.v==="search"?"検索結果":view.v==="doc"?"資料の詳細":catName(active);
  document.getElementById("nav-home").classList.toggle("active",view.v==="home");
  document.getElementById("nav-home").setAttribute("aria-current",view.v==="home"?"page":"false");
  document.body.classList.remove("menu-open");document.getElementById("menu-button").setAttribute("aria-expanded","false");
  syncSidebar();
}
function nextDeadline(){
  const out=[];
  SCH.meetings.forEach(m=>{const x=(m.deadlines[0]||"").match(/^(\d+)\/(\d+).*?(\d{1,2}):(\d{2})/);if(!x)return;let y=+m.date.slice(0,4);if(+x[1]>+m.date.slice(5,7))y--;const epoch=Date.UTC(y,+x[1]-1,+x[2],+x[3]-9,+x[4]);if(epoch>=Date.now())out.push({m,y,mo:+x[1],d:+x[2],h:x[3],mi:x[4],epoch});});
  return out.sort((a,b)=>a.epoch-b.epoch)[0];
}
function deadlinePanel(){
  const d=nextDeadline();if(!d)return `<aside class="deadline-card"><span class="deadline-kicker">会議・上程</span><p class="deadline-meeting">日程と必要な資料を確認できます。</p><button class="deadline-action" data-cat="meeting">上程ルールを見る</button></aside>`;
  const date=new Date(d.y,d.mo-1,d.d),days=Math.round((date-today)/86400000);
  return `<aside class="deadline-card"><div class="deadline-kicker">${ICONS.clock}<span>次の議案提出期限</span></div><div class="deadline-date">${d.mo}<span>月</span>${d.d}<span>日（${W[date.getDay()]}）</span></div><div class="deadline-time">${d.h}:${d.mi}<span>まで</span><span class="days-label">${days===0?'本日締切':'あと'+days+'日'}</span></div><p class="deadline-meeting">${esc(d.m.name)}</p><div class="deadline-note">提出前に、担当副会長の確認を。</div><button class="deadline-action" data-cat="keikaku">計画書の準備と上程の流れを確認</button></aside>`;
}
function renderHome(){
  setTabs("");document.title="豊橋YEG 会員ガイド";
  const nx=nextItems(SCHITEMS,3),topics=CATS.filter(c=>!["schedule","docs","files"].includes(c.id));
  $main.innerHTML=`<div class="home-top"><section class="agenda"><div class="section-head"><h2>${ICONS.schedule}直近の予定</h2><button class="text-button" data-cat="schedule">年間スケジュールを見る</button></div><div class="list agenda-list">${nx.map((it,i)=>schRow(it,{next:i===0})).join("")||'<div class="empty">予定の一覧をご確認ください。</div>'}</div></section>${deadlinePanel()}</div>
  ${orgPanel(true)}
  ${nyukaiBanner()}
  ${MINUTES.length?`<section class="home-minutes"><div class="section-head"><h2>${ICONS.gijiroku}最新の議事録</h2><button class="text-button" data-cat="gijiroku">議事録の一覧を見る</button></div>${minuteCard(MINUTES[0],{max:3})}</section>`:""}
  <section class="topics"><div class="section-head"><h2>分類から探す</h2><span class="section-caption">目的に合った項目を選んでください</span></div><div class="category-grid">${topics.map(c=>`<button class="category-card ${c.id}" data-cat="${c.id}"><div class="category-card-head"><span class="category-icon">${ICONS[c.id]}</span><span class="category-count">${c.id==="nyukai"?navBubble():c.id==="gian"?GIAN.events.length+"事業":c.id==="keikaku"?"手順・Q&A":c.id==="drive"?"画面つき":c.id==="gijiroku"&&MINUTES.some(x=>isNew(x.updated))?'<span class="badge-new">NEW</span>':metaCount(c)+"件"}</span></div><h3>${esc(c.name)}</h3><p>${esc(c.desc)}</p></button>`).join("")}</div></section>
  <section class="source-cards"><button class="source-card" data-cat="docs"><span class="source-icon">${ICONS.docs}</span><span><strong>規則・運営資料を読む</strong><small>全${REGS.length}件の資料を、見出しごとに確認</small></span></button><button class="source-card" data-cat="files"><span class="source-icon">${ICONS.files}</span><span><strong>元のファイルを探す</strong><small>資料を閲覧専用で確認・更新状況</small></span></button></section>`;
}
function renderCat(id){
  setTabs(id);
  if(id==="schedule") return renderSchedule();
  if(id==="keikaku") return renderKeikaku();
  if(id==="gijiroku") return renderMinutes();
  if(id==="docs") return renderDocs();
  if(id==="files") return renderFiles();
  if(id==="drive") return renderDrive();
  if(id==="gian") return renderGian();
  if(id==="nyukai") return renderNyukai();
  const c=CATS.find(x=>x.id===id); document.title=c.name+" - 豊橋YEG 会員ガイド";
  const fs=FAQS.filter(f=>f.cat===id), docs=REGS.filter(r=>r.cat===id);
  $main.innerHTML = `<h1 class="lead">${esc(c.name)}</h1><p class="sub">質問を開いて、説明と根拠を確認。</p>${id==="member"?orgPanel(false):""}
    <div class="list">${fs.map(f=>faqRow(f)).join("")}</div>
    ${docs.length?`<h2>関連する資料</h2><div class="chips">${docs.map(r=>`<button class="chip" data-reg="${esc(r.id)}">${esc(r.title)}</button>`).join("")}</div>`:""}`;
}


// ---------- 議事録 ----------
const isNew = d => daysAgo(d) <= 14;
const clip = (t,n) => { t=String(t||"").replace(/\s+/g," ").trim(); return t.length>n ? t.slice(0,n)+"…" : t; };
function minuteHighlights(r,max){
  const out=[];
  r.articles.forEach(a=>{
    if(a.no==="M-1"||a.no==="M-6") return;
    if(a.table) a.table.rows.forEach(row=>out.push([row[0], row.slice(1).filter(Boolean).join("／")]));
    else if(a.text) a.text.split("\n").filter(Boolean).forEach(l=>{ const m=l.match(/^([^：:]{2,20})[：:](.+)$/); out.push(m?[m[1],m[2]]:[a.title,l]); });
  });
  return out.slice(0,max);
}
function minuteCard(x,opts){
  const d=pd(x.date), fresh=isNew(x.updated);
  const hl=minuteHighlights(x.r, opts&&opts.max||4);
  return `<article class="mcard${fresh?" fresh":""}">
    <div class="mcard-date"><b>${d.getMonth()+1}/${d.getDate()}</b><small>${d.getFullYear()}年(${W[d.getDay()]})</small></div>
    <div class="mcard-body">
      <div class="mcard-tags">${fresh?'<span class="badge-new">NEW</span>':""}<span class="tag">${esc(x.kind)}</span>${x.updated&&x.updated!==x.date?`<span class="mcard-upd">${esc(x.updated.replace(/-/g,"/"))} 原本更新</span>`:""}</div>
      <h3>${esc(x.r.title.replace(/^令和\d+年度\s*/,"").replace(/\(\d{4}年\d+月\d+日\)$/,""))}</h3>
      ${hl.length?`<ul class="mcard-points">${hl.map(([k,v])=>`<li><b>${esc(clip(k,18))}</b>${esc(clip(v,70))}</li>`).join("")}</ul>`:""}
      <button class="btn-line" data-reg="${esc(x.r.id)}">議事録を読む${ICONS.arrow}</button>${SOKUHO[x.r.id]?`<a class="btn-line sokuho-link" href="${esc(SOKUHO[x.r.id])}" target="_blank" rel="noopener">速報画像を見る${ICONS.arrow}</a>`:""}
    </div></article>`;
}
// 速報画像(新聞風のまとめ画像)。議事録の資料id → 画像ファイル
const SOKUHO = {"gijiroku_20261208_seifuku":"img/sokuho/20261208.png"};
const sokuhoBlock = rid => SOKUHO[rid] ? `<figure class="sokuho"><a href="${esc(SOKUHO[rid])}" target="_blank" rel="noopener"><img src="${esc(SOKUHO[rid])}" alt="豊橋YEG速報(この会議の決まったこと・協議中のことのまとめ画像)" loading="lazy"></a><figcaption>豊橋YEG速報 ― 画像をタップすると大きく表示されます(長押しで保存・LINEで共有できます)</figcaption></figure>` : "";
let minKind="";
function renderMinutes(){
  document.title="議事録 - 豊橋YEG 会員ガイド";
  const kinds=[...new Set(MINUTES.map(x=>x.kind))];
  const list=MINUTES.filter(x=>!minKind||x.kind===minKind);
  const folder=FILES.find(f=>f.type==="folder"&&/議事録/.test(f.name));
  $main.innerHTML=`<h1 class="lead">議事録</h1><p class="sub">会議で決まったことを、新しい順に並べています。要点の要約です。正式な記録は原本をご確認ください。</p>
    ${kinds.length>1?`<div class="chips">${["",...kinds].map(k=>`<button class="chip" data-minkind="${esc(k)}" aria-pressed="${k===minKind}">${k?esc(k):"すべて"}</button>`).join("")}</div>`:""}
    <div class="mlist">${list.map((x,i)=>minuteCard(x,{max:i===0?6:4})).join("")||'<p class="empty">まだ議事録はありません。</p>'}</div>
    <div class="note">新しい議事録は、Googleドライブの議事録フォルダに入ると1日3回の確認で自動的に追加されます。掲載から2週間は「NEW」が付きます。</div>`;
}


// ---------- PDFビューア(サイト内で表示) ----------
let pdfLib=null;
function loadPdfLib(){
  if(pdfLib) return pdfLib;
  pdfLib=new Promise((ok,ng)=>{ const sc=document.createElement("script"); sc.src="pdfjs/pdf.min.js"; sc.onload=()=>{ try{ window.pdfjsLib.GlobalWorkerOptions.workerSrc="pdfjs/pdf.worker.min.js"; ok(window.pdfjsLib);}catch(e){ng(e);} }; sc.onerror=()=>{pdfLib=null;ng(new Error("load"));}; document.head.appendChild(sc); });
  return pdfLib;
}
let pdfToken=0;
async function renderPdf(file,label){
  setTabs("keikaku"); document.title=label+" - 豊橋YEG 会員ガイド";
  document.getElementById("current-page").textContent="マニュアル(PDF)";
  const tok=++pdfToken;
  $main.innerHTML=`<div class="doc"><button class="back" id="back">戻る</button>
    <h1 class="doc-title">${esc(label)}</h1><p class="rev" id="pdfstat">読み込み中…</p>
    <div class="pdf-tools"><button class="chip" id="pdfzoomout" aria-label="縮小">－</button><button class="chip" id="pdfzoomin" aria-label="拡大">＋</button><span class="pdf-hint">ピンチ操作やボタンで拡大できます</span></div>
    <div class="pdf-pages" id="pdfpages"></div></div>`;
  document.getElementById("back").onclick=goBack;
  window.scrollTo(0,0);
  let zoom=1;
  try{
    const lib=await loadPdfLib();
    const buf=await (await fetch(file)).arrayBuffer();
    if(tok!==pdfToken) return;
    const pdf=await lib.getDocument({data:buf}).promise;
    const stat=document.getElementById("pdfstat"); if(stat) stat.textContent=`全${pdf.numPages}ページ`;
    const box=document.getElementById("pdfpages");
    const draw=async()=>{
      const t=tok; box.innerHTML="";
      const width=Math.min(box.clientWidth||800,980)*zoom, dpr=Math.min(window.devicePixelRatio||1,2);
      for(let i=1;i<=pdf.numPages;i++){
        if(t!==pdfToken) return;
        const page=await pdf.getPage(i); const v1=page.getViewport({scale:1}); const sc=width/v1.width; const vp=page.getViewport({scale:sc*dpr});
        const wrap=document.createElement("div"); wrap.className="pdf-page"; wrap.style.width=width+"px";
        const cv=document.createElement("canvas"); cv.width=vp.width; cv.height=vp.height; cv.style.width=width+"px"; cv.style.height=(vp.height/dpr)+"px"; cv.setAttribute("aria-label",`${i}ページ`);
        const no=document.createElement("div"); no.className="pdf-no"; no.textContent=`${i} / ${pdf.numPages}`;
        wrap.appendChild(cv); wrap.appendChild(no); box.appendChild(wrap);
        await page.render({canvasContext:cv.getContext("2d"),viewport:vp}).promise;
      }
    };
    document.getElementById("pdfzoomin").onclick=()=>{ zoom=Math.min(zoom+0.25,2.5); draw(); };
    document.getElementById("pdfzoomout").onclick=()=>{ zoom=Math.max(zoom-0.25,0.5); draw(); };
    await draw();
  }catch(e){
    if(tok!==pdfToken) return;
    const stat=document.getElementById("pdfstat"); if(stat) stat.textContent="";
    document.getElementById("pdfpages").innerHTML=`<p class="empty">PDFを表示できませんでした。ページを再読み込みしてお試しください。内容は「マニュアル全文」から文字でも確認できます。</p><div class="chips"><button class="chip" data-reg="keikaku_iin">委員会向け 作成・修正(本文)</button><button class="chip" data-reg="keikaku_exec">執行部向け 資料確認(本文)</button></div>`;
  }
}


// ---------- 計画書マニュアル(読みやすい表示) ----------
const MANUALS={
  iin:{doc:"keikaku_iin",name:"委員会向け",full:"委員会向け 作成・修正マニュアル",who:"委員長・副委員長・運営幹事・担当メンバー",file:"manual_iinkai.pdf",page:n=>(+n)+3,
    groups:[["はじめに",["0","1","2"]],["計画書をつくる",["3","4","5","6","7","8","9"]],["上程・会議",["10","11","12","13","14","15"]],["事業のあと",["16","17"]],["行を増やす・困ったとき",["18","19","20","21","22","23","24"]]]},
  exec:{doc:"keikaku_exec",name:"執行部向け",full:"執行部向け 資料確認・会議運営マニュアル",who:"担当副会長・執行グループ・専務理事",file:"manual_shikkobu.pdf",page:n=>(+n)+2,
    groups:[["はじめに",["1","2"]],["協議・審議前の確認",["3","4","5","6","7"]],["指摘と修正",["8","9","10"]],["会議・事業のあと",["11","12","13","14"]]]}
};
const MAN_BY_DOC={keikaku_iin:"iin",keikaku_exec:"exec"};
let manQ="";
const manArts=m=>{ const r=regById[MANUALS[m].doc]; return r?r.articles:[]; };
const chapLabel=(m,no)=>m==="iin"&&no==="0"?"はじめに":`${no}章`;
function chapBody(a){
  let h="";
  const lines=(a.text||"").split("\n").map(x=>x.trim()).filter(Boolean);
  const steps=lines.filter(l=>/^\d+[.．]\s*/.test(l)), warn=lines.filter(l=>/^注意[：:]/.test(l)), rest=lines.filter(l=>!steps.includes(l)&&!warn.includes(l));
  if(steps.length) h+=`<ol class="mr-steps">${steps.map(l=>`<li>${esc(l.replace(/^\d+[.．]\s*/,""))}</li>`).join("")}</ol>`;
  if(rest.length) h+=`<ul class="mr-points">${rest.map(l=>`<li>${esc(l)}</li>`).join("")}</ul>`;
  if(a.table) h+=`<div class="mr-table">${a.table.rows.map(r=>`<div class="mr-trow"><div class="mr-tk">${esc(r[0])}</div><div class="mr-tv">${r.slice(1).map(esc).join("<br>")}</div></div>`).join("")}</div>`;
  if(warn.length) h+=warn.map(l=>`<div class="mr-warn"><b>注意</b>${esc(l.replace(/^注意[：:]\s*/,""))}</div>`).join("");
  if(a.note) h+=`<div class="note">${esc(a.note)}</div>`;
  return h;
}
const pdfDocs={};
async function getPdf(file){
  if(!pdfDocs[file]) pdfDocs[file]=(async()=>{ const lib=await loadPdfLib(); const buf=await (await fetch(file)).arrayBuffer(); return lib.getDocument({data:buf}).promise; })();
  try{ return await pdfDocs[file]; }catch(e){ delete pdfDocs[file]; throw e; }
}
async function drawPdfPage(file,num,box){
  box.innerHTML='<p class="pdf-hint">読み込み中…</p>';
  try{
    const pdf=await getPdf(file); const page=await pdf.getPage(num);
    const width=Math.min(box.clientWidth||700,900), dpr=Math.min(window.devicePixelRatio||1,2);
    const v1=page.getViewport({scale:1}), vp=page.getViewport({scale:width/v1.width*dpr});
    const cv=document.createElement("canvas"); cv.width=vp.width; cv.height=vp.height; cv.style.width=width+"px"; cv.style.height=(vp.height/dpr)+"px"; cv.setAttribute("aria-label",`マニュアル ${num}ページ`);
    box.innerHTML=""; const w=document.createElement("div"); w.className="pdf-page"; w.appendChild(cv); const no=document.createElement("div"); no.className="pdf-no"; no.textContent=`PDF ${num} / ${pdf.numPages}ページ`; w.appendChild(no); box.appendChild(w);
    await page.render({canvasContext:cv.getContext("2d"),viewport:vp}).promise;
  }catch(e){ box.innerHTML='<p class="empty">ページを表示できませんでした。ページを再読み込みしてお試しください。</p>'; }
}
function renderManual(m,c){
  const M=MANUALS[m]||MANUALS.iin; m=MANUALS[m]?m:"iin";
  setTabs("keikaku"); document.getElementById("current-page").textContent="計画書マニュアル";
  const arts=manArts(m), byNo=Object.fromEntries(arts.map(a=>[a.no,a]));
  const roleSw=`<div class="k-role" role="group" aria-label="マニュアルの種類">${Object.entries(MANUALS).map(([k,v])=>`<button data-mrole="${k}" aria-pressed="${k===m}">${v.name}</button>`).join("")}</div>`;
  if(!c){
    document.title="計画書マニュアル - 豊橋YEG 会員ガイド";
    const q=norm(manQ);
    const hit=a=>!q||norm(a.title+" "+(a.text||"")+" "+(a.table?a.table.rows.flat().join(" "):"")).includes(q);
    const groups=M.groups.map(([g,nos])=>[g,nos.map(n=>byNo[n]).filter(a=>a&&hit(a))]).filter(([,l])=>l.length);
    $main.innerHTML=`<button class="back" data-cat="keikaku">計画書に戻る</button>
      <h1 class="lead">事業計画書マニュアル</h1><p class="sub">知りたい章を選ぶと、手順と注意点が読みやすく表示されます。マニュアルの該当ページも一緒に確認できます。</p>
      ${roleSw}
      <div class="mr-head"><div><b>${esc(M.full)}</b><span>対象：${esc(M.who)}／全${arts.length}章</span></div><button class="btn-line" data-pdf="${esc(M.file)}" data-pdflabel="${esc(M.full)}">${ICONS.pdf}PDFを全ページ見る</button></div>
      <div class="mr-search">${ICONS.search}<input id="manq" type="search" placeholder="マニュアル内を絞り込み(例：予算、行を追加、スマホ)" value="${esc(manQ)}" aria-label="マニュアル内を絞り込み"></div>
      ${groups.length?groups.map(([g,l])=>`<h2>${esc(g)}</h2><div class="list">${l.map(a=>`<button class="mr-toc" data-mchap="${esc(a.no)}"><span class="mr-num">${m==="iin"&&a.no==="0"?"★":esc(a.no)}</span><span class="mr-tt"><b>${esc(a.title)}</b><small>${esc(clip((a.text||"").replace(/^\d+[.．]\s*/,"")||(a.table?a.table.rows.map(r=>r[0]).join("・"):""),56))}</small></span><span class="mr-go">${ICONS.arrow}</span></button>`).join("")}</div>`).join(""):`<p class="empty">「${esc(manQ)}」に当てはまる章はありません。</p>`}`;
    const mq=document.getElementById("manq"); mq.oninput=()=>{ manQ=mq.value; const pos=mq.selectionStart; renderManual(m,""); const n=document.getElementById("manq"); n.focus(); n.setSelectionRange(pos,pos); };
    return;
  }
  const order=M.groups.flatMap(([,n])=>n).filter(n=>byNo[n]); const i=order.indexOf(c); const a=byNo[c];
  if(!a) return renderManual(m,"");
  const g=(M.groups.find(([,n])=>n.includes(c))||[""])[0];
  const prev=order[i-1], next=order[i+1];
  document.title=a.title+" - 計画書マニュアル";
  $main.innerHTML=`<button class="back" data-mtoc="${m}">目次に戻る</button>
    <div class="mr-crumb">${esc(M.name)}マニュアル ／ ${esc(g)}</div>
    <h1 class="doc-title"><span class="mr-chap">${esc(chapLabel(m,c))}</span>${esc(a.title)}</h1>
    <div class="mr-body">${chapBody(a)}</div>
    <div class="mr-shot"><button class="btn-line" id="shotbtn" aria-expanded="false">${ICONS.pdf}マニュアルのページ(画面の例)を見る</button><div id="shotbox"></div></div>
    <nav class="mr-nav" aria-label="章の移動">${prev?`<button class="mr-pn" data-mchap="${esc(prev)}"><small>前の章</small><b>${esc(byNo[prev].title)}</b></button>`:"<span></span>"}${next?`<button class="mr-pn nx" data-mchap="${esc(next)}"><small>次の章</small><b>${esc(byNo[next].title)}</b></button>`:"<span></span>"}</nav>`;
  const sb=document.getElementById("shotbtn"), box=document.getElementById("shotbox");
  sb.onclick=()=>{ const open=sb.getAttribute("aria-expanded")!=="true"; sb.setAttribute("aria-expanded",String(open)); if(open){ sb.lastChild.textContent="マニュアルのページを閉じる"; drawPdfPage(M.file,M.page(c),box);} else { sb.lastChild.textContent="マニュアルのページ(画面の例)を見る"; box.innerHTML=""; } };
  window.scrollTo(0,0);
}

// ---------- 計画書ガイド ----------
let kRole="committee", kPhase="make";
const store={get(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
function renderKeikaku(){
  document.title="計画書 - 豊橋YEG 会員ガイド";
  if(!GUIDE){ $main.innerHTML='<p class="empty">計画書ガイドのデータがありません。</p>'; return; }
  const ph=GUIDE.phases.find(p=>p.id===kPhase)||GUIDE.phases[0], pi=GUIDE.phases.indexOf(ph);
  const ckKey="yeg-check-"+kRole, done=store.get(ckKey)||{};
  const checks=(GUIDE.checks[kRole]||[]);
  const nDone=checks.filter((_,i)=>done[i]).length;
  let body="";
  if(kRole==="committee"){
    body=`<div class="k-steps" id="ksteps" role="tablist" aria-label="計画書の段階">${GUIDE.phases.map((p,i)=>`<button class="k-step" role="tab" data-kphase="${esc(p.id)}" aria-selected="${p.id===ph.id}"><span class="k-num">STEP ${i+1}</span><b>${esc(p.title)}</b><small>${esc(p.who)}</small></button>`).join("")}</div>
      <ol class="k-list" aria-label="${esc(ph.title)}の手順">${ph.steps.map(st=>`<li class="k-item"><h3>${esc(st.t)}</h3><div class="k-where">${esc(st.w)}</div><p class="k-tip">${esc(st.tip)}</p><button class="text-button" data-reg="${esc(st.ref[0])}" data-art="${esc(st.ref[1])}">詳しい手順を読む</button></li>`).join("")}</ol>
      ${pi<GUIDE.phases.length-1?`<div class="k-next"><button class="btn-line" data-kphase="${esc(GUIDE.phases[pi+1].id)}">次：${esc(GUIDE.phases[pi+1].title)}${ICONS.arrow}</button></div>`:""}
      <h2>どのシートを、誰が、いつ使う?</h2>
      <div class="list tbl" style="margin:0"><table class="sheet-table"><thead><tr><th>シート</th><th>使う人</th><th>いつ</th><th>何をする</th></tr></thead><tbody>${GUIDE.sheets.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  } else {
    const ex=regById.keikaku_exec;
    body=`<p class="sub">今回判断することを確認し、計画・予算・添付資料・前回指摘の順に見ます。</p>
      <div class="list">${ex?ex.articles.map(a=>`<div class="row art"><button data-toggle aria-expanded="false"><div class="q">${esc(a.no)}　${esc(a.title)}</div></button><div class="more">${a.table?`<div class="tbl"><table><thead><tr>${a.table.head.map(x=>`<th>${esc(x)}</th>`).join("")}</tr></thead><tbody>${a.table.rows.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`:""}${a.text?`<div class="t">${esc(a.text)}</div>`:""}</div></div>`).join(""):""}</div>`;
  }
  $main.innerHTML=`<h1 class="lead">事業計画書の使い方</h1><p class="sub">令和9年度版(改善版v1)の操作と確認の手引きです。</p>
    <div class="k-actions"><a class="primary-button" href="${esc(GUIDE.sheetUrl)}" target="_blank" rel="noopener">${ICONS.ext}計画書(テンプレート)を開く</a>${`<button class="btn-line" data-mtoc="iin">${ICONS.docs}委員会向けマニュアルを読む</button><button class="btn-line" data-mtoc="exec">${ICONS.docs}執行部向けマニュアルを読む</button>`}</div>
    <div class="k-role" role="group" aria-label="立場">${[["committee","委員会の方"],["exec","執行部・副会長の方"]].map(([k,l])=>`<button data-krole="${k}" aria-pressed="${k===kRole}">${l}</button>`).join("")}</div>
    ${body}
    <h2>${kRole==="committee"?"提出・報告前の最終確認":"審議・配信前の最終確認票"}</h2>
    <div class="list ckl">${checks.map((c,i)=>`<label><input type="checkbox" data-ck="${i}" ${done[i]?"checked":""}><span>${esc(c)}</span></label>`).join("")}</div>
    <div class="ck-meta"><span>${nDone}／${checks.length} 確認済み(この端末にだけ保存)</span><button class="text-button" id="ckreset">チェックを消す</button></div>
    <h2>計画書のよくある質問</h2><div class="list">${KFAQS.map(f=>faqRow(f)).join("")}</div>
    <h2>マニュアルを章ごとに読む</h2><div class="chips"><button class="chip" data-reg="keikaku_iin">委員会向け(全25章)</button><button class="chip" data-reg="keikaku_exec">執行部向け(全14章)</button><button class="chip" data-reg="yoshiki" data-art="T-4">シート構成</button></div>`;
  $main.querySelectorAll("[data-ck]").forEach(cb=>cb.onchange=()=>{ const d=store.get(ckKey)||{}; d[cb.dataset.ck]=cb.checked; store.set(ckKey,d); const n=Object.values(d).filter(Boolean).length; const m=$main.querySelector(".ck-meta span"); if(m) m.textContent=`${n}／${checks.length} 確認済み(この端末にだけ保存)`; });
  document.getElementById("ckreset").onclick=()=>{ store.set(ckKey,{}); renderKeikaku(); };
}

let schMode="all", schCom="";
function renderSchedule(){
  document.title="予定 - 豊橋YEG 会員ガイド";
  const modes=[["all","すべて"],["会員","会員向け"],["役員","役員向け"],["meet","会議・上程"],["com","委員会別"]];
  let body="";
  if(schMode==="com"){
    const keys=Object.keys(SCH.plan); if(!schCom) schCom=keys[0];
    const ch=SCH.chairs&&SCH.chairs[schCom];
    body = `<p><select id="com" aria-label="委員会">${keys.map(k=>`<option ${k===schCom?"selected":""}>${esc(k)}</option>`).join("")}</select></p>
      ${ch?`<p class="sub">委員長：${esc(ch)}</p>`:""}
      <div class="list">${SCH.plan[schCom].map(p=>`<div class="row${isPast(p.date)?" past":""}"><div style="padding:14px 19px"><div class="ev"><div class="d">${fd(p.date)}</div><div><span class="tag${p.what==="実施"?" m":""}">${esc(p.what)}</span> ${esc(p.at)}</div></div></div></div>`).join("")}</div>
      <p class="sub" style="margin-top:8px">①③＝正副会長会議で協議、②④＝役員会で協議・審議。報告は事業報告書の上程。</p>`;
  } else {
    const list = SCHITEMS.filter(it=> schMode==="all" ? true : schMode==="meet" ? it.kind==="meet" : (it.kind==="meet" ? (schMode==="役員") : it.e.targets.includes(schMode)));
    const nxt = nextItems(list,1)[0];
    const groups={}; list.forEach(it=>{ const k=it.date.slice(0,7); (groups[k]=groups[k]||[]).push(it); });
    body = Object.keys(groups).map(k=>{ const [y,m]=k.split("-"); return `<h2 id="m-${k}">${y}年${+m}月</h2><div class="list">${groups[k].map(it=>schRow(it,{next:it===nxt})).join("")}</div>`; }).join("");
  }
  $main.innerHTML = `<h1 class="lead">令和9年度 年間スケジュール</h1><p class="sub">会議はタップで会議室・上程期限・懇親会幹事が開きます。</p>
    <div class="chips" id="schmode">${modes.map(([k,l])=>`<button class="chip" data-mode="${k}" aria-pressed="${k===schMode}">${l}</button>`).join("")}</div>
    ${body}<div class="note">${esc(SCH.note||"")}</div>`;
  const sel=document.getElementById("com"); if(sel) sel.onchange=()=>{ schCom=sel.value; renderSchedule(); };
}
let fileQ="";
function renderFiles(){
  document.title="ファイル - 豊橋YEG 会員ガイド";
  const q=norm(fileQ);
  const list=FILES.filter(f=>!q||norm(f.name+f.folder).includes(q));
  const recent=[...FILES].filter(f=>daysAgo(f.modified)<=14).sort((a,b)=>b.modified.localeCompare(a.modified));
  const folders=[...new Set(list.map(f=>f.folder))];
  $main.innerHTML=`<h1 class="lead">ファイル</h1><p class="sub">共有フォルダ内のファイルと、会議次第から参照されている資料です。タップするとこのサイトの中で閲覧専用で開きます。</p>
    <p><input id="fq" type="search" placeholder="ファイル名で絞り込み" value="${esc(fileQ)}" style="width:100%;font-size:16px;padding:12px 14px;border:1px solid #cdd9e8;border-radius:10px;background:var(--surface);color:var(--text)"></p>
    ${!q&&recent.length?`<h2>最近2週間の更新</h2><div class="list">${groupVers(recent).map(verRow).join("")}</div>`:""}
    ${folders.map(fd=>`<h2>${esc(fd)}</h2><div class="list">${list.filter(f=>f.folder===fd).sort((a,b)=>verKey(a)===verKey(b)?cmpVer(a,b):0).map(fileRow).join("")}</div>`).join("")}
    <p class="sub" style="margin-top:14px">ファイルは閲覧専用で表示します（ダウンロード・印刷・編集はできません）。　データ更新日：${esc(window.DATA_UPDATED||"")}</p>`;
  const fq=document.getElementById("fq"); fq.oninput=()=>{ fileQ=fq.value; const pos=fq.selectionStart; renderFiles(); const n=document.getElementById("fq"); n.focus(); n.setSelectionRange(pos,pos); };
}
function renderDocs(){
  document.title="資料一覧 - 豊橋YEG 会員ガイド";
  const groups=[...new Set(REGS.map(r=>r.group))];
  $main.innerHTML = `<h1 class="lead">資料一覧</h1><p class="sub">原文を見出しごとに確認できます。</p>`+groups.map(g=>`<h2>${esc(g)}</h2><div class="grid">${REGS.filter(r=>r.group===g).map(r=>`<button class="tile" data-reg="${esc(r.id)}"><b>${esc(r.title)}</b><span>${esc(r.revised)}</span></button>`).join("")}</div>`).join("")
    + `<p class="sub" style="margin-top:16px">データ更新日：${esc(window.DATA_UPDATED||"")}</p>`;
}
let catFilter="", lastQ="";
function renderResults(raw){
  const R=search(raw); if(!R){ renderHome(); return; }
  setTabs(""); document.title=raw+" - 豊橋YEG 会員ガイド";
  let h="";
  if(/次|今度|直近|これから/.test(raw)){
    const up=R.sch.length?R.sch.map(x=>x.d.it):[];
    const kw=/役員会/.test(raw)?(it=>it.kind==="meet"&&it.m.kind==="役員"):/正副/.test(raw)?(it=>it.kind==="meet"&&it.m.kind==="正副"):/会議/.test(raw)?(it=>it.kind==="meet"):/事業|大会|イベント/.test(raw)?(it=>it.kind==="ev"):null;
    const nx=nextItems(kw?SCHITEMS.filter(kw):(up.length?up.sort((a,b)=>a.date.localeCompare(b.date)):SCHITEMS),3);
    if(nx.length){ h+=`<h2>これからの予定</h2><div class="list">${nx.map((it,i)=>schRow(it,{next:i===0})).join("")}</div>`; R.sch=[]; }
  }
  if(/議事録|決まった|決定事項/.test(raw)&&MINUTES.length) h+=`<h2>議事録</h2><div class="mlist">${MINUTES.slice(0,3).map(x=>minuteCard(x,{max:3})).join("")}</div><p><button class="text-button" data-cat="gijiroku">議事録の一覧を見る</button></p>`;
  if(/計画書|事業計画/.test(raw)&&GUIDE) h+=`<h2>計画書の使い方</h2><div class="list"><button class="row" style="display:block;width:100%;text-align:left;padding:18px 22px" data-cat="keikaku"><div class="q" style="font-weight:650">つくる→上程する→会議のあと→事業のあと の手順を見る</div><div class="s" style="color:var(--muted)">どのシートのどのセルに入力するか、注意点と最終確認チェックつき</div></button></div>`;
  if(/ドライブ|drive|フォルダ|アップ|格納|置き場|共有|リンク|URL|url|アクセス権|スター|権限|招待|履歴|復元|元に戻|アカウント|ログイン|使い方|マニュアル|編集できない/.test(raw)&&regById.drive) h+=`<h2>Googleドライブの使い方</h2><div class="list"><button class="row" style="display:block;width:100%;text-align:left;padding:18px 22px" data-cat="drive"><div class="q" style="font-weight:650">フォルダの地図・提出の仕方・名前の付け方を画面つきで見る</div><div class="s" style="color:var(--muted)">議案フォルダの作り方、URLの連絡、指摘の直し方、共有と権限、変更履歴、スマホでの開き方。詳しいマニュアル(全9章)もここから</div></button></div>`;
  const nq=raw.replace(/継承/g,"承継");
  const coms=COMS.filter(c=>nq.includes(c+"委員会")||(nq.includes(c)&&c.length>=3)).slice(0,2);
  coms.forEach(c=>{ const pr=comProfile(c); if(pr.length) h+=`<h2>${esc(c)}委員会のまとめ</h2><div class="list"><div style="padding:16px 22px"><dl class="kv">${pr.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl><div class="refs">${refBtn("soshiki","O-2")}${refBtn("kpi2027","K-2")}${refBtn("shishin","S-2")}${refBtn("yosan","Y-3")}</div></div></div>`; });
  const bh=budgetHits(raw);
  const bhHtml=bh.length?`<h2>予算(案)の該当項目</h2><div class="list">${bh.map(b=>`<div class="row"><button data-reg="yosan" data-art="${esc(b.art)}"><div class="ev"><div class="d" style="white-space:normal;font-size:17px">${esc(b.amount)}</div><div><div class="n">${esc(b.label)}</div>${b.memo?`<div class="s" style="color:var(--muted)">${esc(b.memo)}</div>`:""}</div></div></button></div>`).join("")}</div>`:"";
  if(/予算/.test(raw)) h+=bhHtml;
  if(R.faqs.length) h+=`<h2>答え</h2><div class="list">${R.faqs.map((x,i)=>faqRow(x.d.faq,i===0)).join("")}</div>`;
  if(!/予算/.test(raw)) h+=bhHtml;
  if(R.sch.length) h+=`<h2>予定</h2><div class="list">${R.sch.map(x=>schRow(x.d.it)).join("")}</div>`;
  const cats=[...new Set(R.arts.map(x=>x.d.reg.cat))];
  const arts=catFilter?R.arts.filter(x=>x.d.reg.cat===catFilter):R.arts;
  if(R.arts.length){
    h+=`<h2>原文の該当箇所</h2>${cats.length>1?`<div class="chips" style="margin-bottom:8px">${["",...cats].map(c=>`<button class="chip" data-filter="${c}" aria-pressed="${c===catFilter}">${c?esc(catName(c)):"すべて"}</button>`).join("")}</div>`:""}
      <div class="count">${arts.length}件</div><div class="list">${arts.map(x=>{ const {reg,art,body}=x.d;
      return `<div class="row hit"><button data-reg="${esc(reg.id)}" data-art="${esc(art.no)}"><div class="meta">${esc(reg.title)}</div><div><b>${esc(art.no)}</b> ${esc(art.title||"")}</div><div class="snip">${highlight(snippet(body,R.Q),R.Q)}</div></button></div>`; }).join("")}</div>`;
  }
  h+=gianResults(raw);
  if(R.files.length) h+=`<h2>関連ファイル</h2><div class="list">${groupVers(R.files.map(x=>x.d.f)).map(verRow).join("")}</div>`;
  if(/入会|申込|申し込/.test(raw)) h=nyukaiBanner()+h;
  if(/組織図|組織|基本方針|体制/.test(raw)) h=orgPanel(false)+h;
  if(!h) h=`<p class="empty">見つかりませんでした。別の言葉で探すか、メニューの分類から選んでください。定めのない事項は事務局へご確認ください。</p>`;
  $main.innerHTML=`<div class="results-head"><p class="eyebrow">ガイド内を検索</p><h1 class="lead">「${esc(raw)}」の検索結果</h1><p class="sub">答えの要点と、根拠となる資料を確認できます。</p></div>`+h;
}
const artExtras = a => `${a.img?`<figure class="shot"><a href="img/drive/${esc(a.img)}.svg" target="_blank" rel="noopener"><img src="img/drive/${esc(a.img)}.svg" alt="${esc(a.title||"")}の画面イメージ" loading="lazy"></a><figcaption>画面イメージ（タップで拡大）</figcaption></figure>`:""}${a.links&&a.links.length?`<div class="d-links">${a.links.map(([l,u])=>`<a class="btn-line" href="${esc(u)}" target="_blank" rel="noopener">${ICONS.ext}${esc(l)}</a>`).join("")}</div>`:""}`;
const dTable = t => `<div class="tbl"><table class="d-table"><thead><tr>${t.head.map(x=>`<th>${esc(x)}</th>`).join("")}</tr></thead><tbody>${t.rows.map(r=>`<tr>${r.map((c,i)=>`<td data-label="${esc(t.head[i]||"")}">${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const dText = t => { const L=(t||"").split("\n").filter(Boolean); const st=L.filter(x=>/^\d+\.\s/.test(x)), other=L.filter(x=>!/^\d+\.\s/.test(x));
  return `${st.length?`<ol class="d-steps">${st.map(x=>`<li>${esc(x.replace(/^\d+\.\s*/,""))}</li>`).join("")}</ol>`:""}${other.map(x=>`<p class="d-p">${esc(x)}</p>`).join("")}`; };
const DRIVE_SCENES=[["D-3","議案を出す"],["D-4","フォルダを作る"],["D-5","URLを連絡"],["D-15","指摘を直す"],["D-6","計画書をコピー"],["D-2","フォルダの地図"],["D-8","名前の付け方"],["D-13","はじめて使う"],["D-14","共有と権限"],["D-16","変更履歴・元に戻す"],["D-11","スマホで見る"],["D-17","権限を付ける(運営幹事)"],["D-12","困ったとき"]];
function renderDrive(){
  const r=regById.drive; const c=CATS.find(x=>x.id==="drive"); document.title=c.name+" - 豊橋YEG 会員ガイド";
  if(!r){ $main.innerHTML=`<h1 class="lead">${esc(c.name)}</h1><p class="empty">準備中です。</p>`; return; }
  const A=Object.fromEntries(r.articles.map(a=>[a.no,a]));
  const first=A["D-1"]; const three=(first&&first.text||"").split("\n").map(x=>x.replace(/^\d+\.\s*/,"")).filter(Boolean);
  const one=(window.SOURCES||[]).find(x=>x.docId==="drive");
  const order=["D-13","D-3","D-4","D-5","D-15","D-6","D-2","D-14","D-7","D-8","D-9","D-16","D-10","D-11","D-17","D-12"].filter(n=>A[n]);
  const fs=FAQS.filter(f=>f.cat==="drive");
  $main.innerHTML=`<h1 class="lead">Googleドライブの使い方</h1><p class="sub">令和9年度のフォルダと運営規定に合わせた手順です。画面はイメージで、赤い番号の順に押します。</p>
    <div class="k-actions"><a class="primary-button" href="${esc(FILES_ROOT)}" target="_blank" rel="noopener">${ICONS.ext}Googleドライブを開く</a>${one?`<a class="btn-line" href="https://docs.google.com/document/d/${esc(one.driveId)}/edit" target="_blank" rel="noopener">${ICONS.docs}1枚版の説明書を開く</a>`:""}<a class="btn-line" href="https://docs.google.com/document/d/15Ob-hnZvTINZNI9AMZsRZwtTx5ZXpR9xVFCWj9yJfvM/edit" target="_blank" rel="noopener">${ICONS.docs}マニュアル（全9章）</a><a class="btn-line" href="docs/drive-manual-r9.pdf" target="_blank" rel="noopener">${ICONS.docs}マニュアルPDF</a><button class="btn-line" data-reg="drive">${ICONS.docs}全文を読む</button></div>
    ${three.length?`<section class="d-three">${three.map((t,i)=>`<div class="d-three-card"><span class="d-num">${i+1}</span><p>${esc(t)}</p></div>`).join("")}</section>`:""}
    <h2>やりたいことから選ぶ</h2><div class="d-scenes">${DRIVE_SCENES.filter(([n])=>A[n]).map(([n,l])=>`<button class="chip" data-dsec="${esc(n)}">${esc(l)}</button>`).join("")}</div>
    ${order.map(n=>{ const a=A[n]; return `<section class="d-card" id="d-${esc(n)}"><h2>${esc(a.title)}</h2>${a.img?`<div class="d-body has-img"><div>${dText(a.text)}${a.table?dTable(a.table):""}</div>${artExtras({img:a.img,title:a.title})}</div>`:`${dText(a.text)}${a.table?dTable(a.table):""}`}${artExtras({links:a.links})}</section>`; }).join("")}
    ${fs.length?`<h2>よくある質問</h2><div class="list">${fs.map(f=>faqRow(f)).join("")}</div>`:""}
    <p class="d-foot">出典：${esc(r.revised)}。${esc(r.notes||"")}</p>`;
  $main.querySelectorAll("[data-dsec]").forEach(b=>b.onclick=()=>{ const el=document.getElementById("d-"+b.dataset.dsec); if(el) el.scrollIntoView({block:"start",behavior:"smooth"}); });
}
function renderDoc(rid,ano){
  const r=regById[rid]; if(!r){ renderHome(); return; }
  const isMin=r.group==="議事録"; setTabs(isMin?"gijiroku":(r.cat||"docs")); document.title=r.title+" - 豊橋YEG 会員ガイド";
  const Q=lastQ?queryTerms(lastQ):null, hl=t=>Q?highlight(t,Q):esc(t);
  $main.innerHTML=`<div class="doc"><button class="back" id="back">${isMin?"議事録の一覧に戻る":"一覧に戻る"}</button>
    <h1 class="doc-title">${esc(r.title)}</h1><div class="rev">${esc(r.group)}　${esc(r.revised)}</div>
    ${isMin?sokuhoBlock(r.id):""}
    ${r.notes?`<div class="note">${esc(r.notes)}</div>`:""}
    ${r.id==="soshiki"?orgPanel(false):groupVers(FILES.filter(f=>f.doc===r.id&&previewUrl(f.url,f.type))).sort((a,b)=>isOldVer(a.top)-isOldVer(b.top)).map(({top,olds})=>`<div class="src-ver"><button class="ref" style="display:inline-block;margin:0 6px 6px 0" ${viewAttr(top.url,top.type,top.name)}>原本を見る：${esc(top.name)}${olds.length?`（最新・${esc(ymd(top.modified))}）`:""}</button>${oldVers(olds)}</div>`).join("")}
    <p><button class="chip" id="openall">${isMin?"すべて閉じる":"すべて開く"}</button></p>
    <div class="list">${r.articles.map(a=>`<div class="row art${a.no===ano||isMin?" open":""}" id="a-${esc(a.no)}"><button data-toggle aria-expanded="false"><div class="q">${esc(a.no)}　${esc(a.title||"")}</div></button>
      <div class="more">${a.table?`<div class="tbl"><table><thead><tr>${a.table.head.map(x=>`<th>${esc(x)}</th>`).join("")}</tr></thead><tbody>${a.table.rows.map(row=>`<tr>${row.map(c=>`<td>${hl(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`:""}
      ${a.text?`<div class="t">${hl(a.text)}</div>`:""}${artExtras(a)}${a.note?`<div class="note">注：${esc(a.note)}</div>`:""}</div></div>`).join("")}</div></div>`;
  document.getElementById("back").onclick=goBack;
  document.getElementById("openall").onclick=e=>{ const all=[...$main.querySelectorAll(".row.art")]; const open=!all.every(x=>x.classList.contains("open")); all.forEach(x=>x.classList.toggle("open",open)); e.target.textContent=open?"すべて閉じる":"すべて開く"; };
  if(ano){ const el=document.getElementById("a-"+ano); if(el) requestAnimationFrame(()=>el.scrollIntoView({block:"center"})); } else window.scrollTo(0,0);
}
// ---------- 過去議案 ----------
const jpDate = s => String(s||"").replace(/(\d{4})-(\d{2})-(\d{2})/g,(m,y,mo,d)=>{ const dt=new Date(+y,+mo-1,+d); return `${+y}年${+mo}月${+d}日(${W[dt.getDay()]})`; });
const gUrl = id => `https://drive.google.com/file/d/${id}/view`, gFolder = id => `https://drive.google.com/drive/folders/${id}`;
GIAN.events.forEach(e=>e.idx=norm([e.y,e.com,e.title,e.date,e.place,e.scale,e.sum,e.kw].join(" ")));
GIAN.files.forEach(f=>f.idx=norm([f.y,f.p,f.n].join(" ")));
const gComBase = c => String(c||"").replace(/[（(].*$/,"");
function gTerms(raw){ const Q=queryTerms(raw||""); const t=Q.terms.filter(x=>!/^(過去|議案|過去議案|事業|昔|去年|前年|以前|どんな|あった|やった|ある)$/.test(x)); return {t, extra:Q.extra}; }
function gMatch(list,raw){
  const {t,extra}=gTerms(raw); if(!t.length) return list.map(x=>({x,s:0}));
  return list.map(x=>{ let s=0,all=true; t.forEach(w=>{ if(x.idx.includes(w)) s+=w.length*3; else { const bg=bigrams(w).filter(b=>x.idx.includes(b)).length; if(bg/Math.max(1,w.length-1)>=0.8) s+=w.length; else all=false; } }); extra.forEach(w=>{ if(x.idx.includes(w)) s+=1; }); return {x,s:all?s:0}; }).filter(r=>r.s>0).sort((a,b)=>b.s-a.s);
}
const gKind = {pdf:"PDF",doc:"Word",sheet:"Excel",slide:"スライド",zip:"ZIP（中身は検索対象外）",img:"画像",other:"ファイル"};
function gCard(e,raw){
  const Q=raw?queryTerms(raw):null, hl=t=>Q?highlight(t,Q):esc(t);
  const kv=[["日時",jpDate(e.date)],["場所",e.place],["規模",e.scale]].filter(([,v])=>v);
  return `<article class="gcard"><div class="gcard-tags"><span class="tag">${esc(e.y)}</span><span class="tag m">${esc(e.com)}</span></div>
    <h3>${hl(e.title)}</h3>${kv.length?`<dl class="kv">${kv.map(([k,v])=>`<dt>${k}</dt><dd>${hl(v)}</dd>`).join("")}</dl>`:""}
    <p class="gsum">${hl(e.sum)}</p>
    <div class="d-links">${e.plan?`<button class="btn-line" ${viewAttr(gUrl(e.plan),"",e.title)}>${ICONS.docs}${/総会/.test(e.com)?"総会資料":"事業計画書"}を見る</button>`:""}${e.report?`<button class="btn-line" ${viewAttr(gUrl(e.report),"",e.title+"（"+(/総会/.test(e.com)?"議事録":"報告書")+"）")}>${ICONS.docs}${/総会/.test(e.com)?"議事録":"報告書"}を見る</button>`:""}</div></article>`;
}
const gFileRow = (f,raw) => `<div class="row"><button class="frow" ${viewAttr(gUrl(f.id),"",f.n)}><div class="n">${raw?highlight(f.n,queryTerms(raw)):esc(f.n)}</div><div class="meta">${esc(f.y)}・${esc(f.p)}・${esc(gKind[f.k]||"")}</div></button></div>`;
let gQ="", gYear="", gCom="", gMore=60;
function renderGian(){
  document.title="過去議案 - 豊橋YEG 会員ガイド";
  const years=[...new Set(GIAN.events.map(e=>e.y).concat(GIAN.files.map(f=>f.y)))].sort();
  const coms=[...new Set(GIAN.events.map(e=>gComBase(e.com)))];
  const ok=x=>(!gYear||x.y===gYear)&&(!gCom||gComBase(x.com||"")===gCom||(x.p||"").includes(gCom));
  const ev=gMatch(GIAN.events.filter(ok),gQ).map(r=>r.x);
  const evs=gQ?ev:ev.sort((a,b)=>String(b.date).localeCompare(String(a.date)));
  const fl=(gQ||gYear||gCom)?gMatch(GIAN.files.filter(ok),gQ).map(r=>r.x):[];
  $main.innerHTML=`<h1 class="lead">過去議案</h1><p class="sub">過去の事業計画書・報告書・総会資料から、どんな事業があったかを探せます。言葉を入れると、事業の要約とファイル名の両方から探します。</p>
    <div class="gsearch">${ICONS.search}<input id="gq" type="search" placeholder="例：豊橋まつり、お札撒き、新年会、国際、小学校、補助金" value="${esc(gQ)}" aria-label="過去議案を検索"></div>
    <div class="chips">${["",...years].map(y=>`<button class="chip" data-gyear="${esc(y)}" aria-pressed="${y===gYear}">${y?esc(y):"全年度"}</button>`).join("")}</div>
    <p><select id="gcom" aria-label="委員会で絞り込み"><option value="">すべての委員会・会議</option>${coms.map(c=>`<option ${c===gCom?"selected":""}>${esc(c)}</option>`).join("")}</select></p>
    <h2>事業（${evs.length}件）</h2>${evs.length?`<div class="glist">${evs.map(e=>gCard(e,gQ)).join("")}</div>`:`<p class="empty">要約のある事業には見つかりませんでした。下のファイル名の結果もご覧ください。</p>`}
    ${(gQ||gYear||gCom)?`<h2>ファイル名から（${fl.length}件）</h2>${fl.length?`<div class="list">${fl.slice(0,gMore).map(f=>gFileRow(f,gQ)).join("")}</div>${fl.length>gMore?`<p><button class="btn-line" id="gmore">もっと見る（残り${fl.length-gMore}件）</button></p>`:""}`:`<p class="empty">見つかりませんでした。</p>`}`:`<p class="sub" style="margin-top:20px">言葉を入れるか年度を選ぶと、過去議案フォルダのファイル（${GIAN.files.length}件）もファイル名で探せます。</p>`}
    <div class="note">${esc(GIAN.note||"")} ファイルは閲覧専用で表示します（ダウンロード・印刷・編集はできません）。（更新：${esc(GIAN.updated||"")}）</div>`;
  const gq=document.getElementById("gq");
  gq.oninput=()=>{ gQ=gq.value; gMore=60; const pos=gq.selectionStart; renderGian(); const n=document.getElementById("gq"); n.focus(); n.setSelectionRange(pos,pos); };
  document.getElementById("gcom").onchange=e=>{ gCom=e.target.value; gMore=60; renderGian(); };
  $main.querySelectorAll("[data-gyear]").forEach(b=>b.onclick=()=>{ gYear=b.dataset.gyear; gMore=60; renderGian(); });
  const mb=document.getElementById("gmore"); if(mb) mb.onclick=()=>{ gMore+=100; renderGian(); };
}
function gianResults(raw){
  const want=/過去|議案|去年|昨年|前年|以前|昔|これまで|令和[4-8]/.test(raw);
  const ev=gMatch(GIAN.events,raw).slice(0,want?5:3).map(r=>r.x);
  const fl=want?gMatch(GIAN.files,raw).slice(0,6).map(r=>r.x):[];
  if(!ev.length&&!fl.length) return "";
  return `<h2>過去の事業（過去議案）</h2>${ev.length?`<div class="glist">${ev.map(e=>gCard(e,raw)).join("")}</div>`:""}${fl.length?`<div class="list" style="margin-top:12px">${fl.map(f=>gFileRow(f,raw)).join("")}</div>`:""}<p><button class="text-button" data-gianq="${esc(raw)}">過去議案で「${esc(raw)}」をさらに探す</button></p>`;
}

// ---------- 入会申込 ----------
const nyuDate = () => String(NYU.updated||"").replace(/-/g,"/");
const navBubble = () => `<span class="nbubble${(NYU.thisMonth||0)>0?" on":""}" title="今月の入会申込 ${NYU.thisMonth||0}名／累計 ${NYU.total||0}名">${(NYU.thisMonth||0)>0?"+"+NYU.thisMonth:(NYU.total||0)}</span>`;
function nyukaiBanner(){
  const tm=NYU.thisMonth||0, tot=NYU.total||0, now=new Intl.DateTimeFormat("ja-JP",{timeZone:"Asia/Tokyo",month:"numeric"}).format(new Date());
  return `<section class="nyu-banner" aria-label="新規入会申込の人数">
    <div class="nyu-bubble"><span class="nyu-k">${esc(now)}の新規入会申込</span><span class="nyu-n"><b>${tm}</b>名</span>${tm>0?'<span class="nyu-wow">ありがとうございます！</span>':""}</div>
    <div class="nyu-side"><div class="nyu-total">${esc(NYU.fiscal||"")}の累計 <b>${tot}</b>名${NYU.joined?`<small>（うち入会済み ${NYU.joined}名）</small>`:""}</div><div class="nyu-upd">${nyuDate()?nyuDate()+" 時点・":""}1日3回自動で更新</div>
    <div class="nyu-actions">${NYU.formUrl?`<button class="primary-button" data-nyuform>${ICONS.nyukai}入会申込フォームに入力</button>`:`<span class="nyu-wait">申込フォームは準備中です</span>`}${view.v!=="cat"||view.c!=="nyukai"?`<button class="btn-line" data-cat="nyukai">入会の流れ</button>`:""}</div></div></section>`;
}
function renderNyukai(){
  document.title="入会申込 - 豊橋YEG 会員ガイド";
  const ms=(NYU.months||[]).slice(-12), max=Math.max(1,...ms.map(m=>m.n||0));
  const fs=FAQS.filter(f=>f.cat==="member"&&/入会|推薦|新入/.test(f.q+f.k));
  $main.innerHTML=`<h1 class="lead">入会申込</h1><p class="sub">入会を希望する方に、申込フォームのURLを送ってください。申込の人数は下の吹き出しに出ます（名前などの個人情報はこのサイトには出ません）。</p>
    ${nyukaiBanner()}
    ${NYU.formUrl?`<h2 id="nyu-form-head">入会申込フォーム</h2><p class="sub">このページでそのまま入力・送信できます。入力内容は関係者だけが見られるシートに入り、このサイトには表示されません。うまく表示されないときは <a href="${esc(NYU.formUrl)}" target="_blank" rel="noopener">別の画面で開く</a>。</p><div class="nyu-form"><iframe src="${esc(NYU.formUrl+(NYU.formUrl.includes("?")?"&":"?")+"embedded=true")}" title="入会申込フォーム" loading="lazy">読み込み中…</iframe></div>`:""}
    ${ms.length?`<h2>月ごとの申込数</h2><div class="list nyu-months">${ms.map(m=>`<div class="nyu-m"><span>${esc(m.ym.replace("-","年"))}月</span><span class="nyu-bar"><i style="width:${Math.round((m.n||0)/max*100)}%"></i></span><b>${m.n||0}名</b></div>`).join("")}</div>`:""}
    <h2>入会の流れ</h2><ol class="d-steps"><li>青年部の現会員2名に推薦人になってもらう</li><li>当年度の役員から本会の説明を受ける（説明実施日をフォームに入力）</li><li>入会申込フォームに入力して送信（空欄は「なし」と入力）</li><li>入会者と事業所の代表者が異なる場合は、代表者の承認（記名押印）を別途もらう</li><li>役員会で承認されると入会</li></ol>
    <div class="note">申込の内容は「新入会員予定者リスト（令和9年度）」に月ごとのシートで入ります。リストを見られるのは関係者だけです。人数は「状況」が「辞退」の人を除いて数えています。</div>
    ${fs.length?`<h2>入会についてのQ&A</h2><div class="list">${fs.map(f=>faqRow(f)).join("")}</div>`:""}`;
}
function refreshNyukaiLive(){
  if(!NYU.counterUrl||!window.fetch) return;
  const ctl=window.AbortController?new AbortController():null; const tm=setTimeout(()=>ctl&&ctl.abort(),6000);
  fetch(NYU.counterUrl,{signal:ctl?ctl.signal:undefined}).then(r=>r.json()).then(d=>{ clearTimeout(tm);
    if(typeof d.total!=="number") return;
    Object.assign(NYU,{thisMonth:d.thisMonth||0,total:d.total,joined:d.joined||0,months:Array.isArray(d.months)?d.months:NYU.months,updated:(d.updated||"").slice(0,10)||NYU.updated});
    if(view.v==="home"||(view.v==="cat"&&view.c==="nyukai")) show(view,false); else setTabs(view.v==="cat"?view.c:"");
  }).catch(()=>{});
}

// ---------- 閲覧専用ビューア ----------
function renderViewer(s){
  setTabs(s.from||""); document.title=s.n+" - 豊橋YEG 会員ガイド";
  document.getElementById("current-page").textContent="閲覧（ダウンロード不可）";
  $main.innerHTML=`<div class="doc"><button class="back" id="back">戻る</button>
    <h1 class="doc-title">${esc(s.n)}</h1>
    <div class="note">閲覧専用です。このサイトからはダウンロード・印刷・編集はできません。表示されない場合は、ファイルの共有設定で閲覧できない可能性があります。</div>
    <div class="viewer"><iframe src="${esc(s.u)}" title="${esc(s.n)}" sandbox="allow-scripts allow-same-origin" referrerpolicy="no-referrer"></iframe></div></div>`;
  document.getElementById("back").onclick=goBack; window.scrollTo(0,0);
}
function show(s,push){
  if(push) stack.push(s); view=s; pdfToken++;
  if(s.v==="doc"&&MAN_BY_DOC[s.r]){ view=s={v:"manual",m:MAN_BY_DOC[s.r],c:s.a||""}; if(push) stack[stack.length-1]=s; }
  if(s.v==="manual"){ lastQ=""; $q.value=""; return renderManual(s.m,s.c); }
  if(s.v==="doc") return renderDoc(s.r,s.a);
  if(s.v==="view") return renderViewer(s);
  if(s.v==="pdf"){ lastQ=""; $q.value=""; return renderPdf(s.f,s.l); }
  window.scrollTo(0,0);
  if(s.v==="search"){ $q.value=s.q; lastQ=s.q; return renderResults(s.q); }
  lastQ=""; $q.value="";
  if(s.v==="cat") return renderCat(s.c);
  renderHome();
}
function goBack(){ stack.pop(); show(stack[stack.length-1]||{v:"home"},false); }

const menu=document.getElementById("menu-button"),sidebar=document.getElementById("sidebar"),mobile=window.matchMedia("(max-width:780px)");
function syncSidebar(){const open=document.body.classList.contains("menu-open");sidebar.inert=mobile.matches&&!open;menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"メニューを閉じる":"メニューを開く");}
document.getElementById("form").addEventListener("submit",e=>{ e.preventDefault(); $q.blur(); catFilter=""; const q=$q.value.trim(); show(q?{v:"search",q}:{v:"home"},true); });
document.getElementById("home").onclick=()=>show({v:"home"},true);
$tabs.addEventListener("click",e=>{ const b=e.target.closest("[data-cat]"); if(b) show({v:"cat",c:b.dataset.cat},true); });
$main.addEventListener("click",e=>{
  const mb=e.target.closest("[data-mrole],[data-mchap],[data-mtoc]");
  if(mb){ const cur=view.v==="manual"?view.m:"iin"; if(mb.dataset.mrole){ manQ=""; return show({v:"manual",m:mb.dataset.mrole,c:""},true);} if(mb.dataset.mtoc) return show({v:"manual",m:mb.dataset.mtoc,c:""},true); return show({v:"manual",m:cur,c:mb.dataset.mchap},true); }
  const pb=e.target.closest("[data-pdf]");
  if(pb) return show({v:"pdf",f:pb.dataset.pdf,l:pb.dataset.pdflabel||"マニュアル"},true);
  const k=e.target.closest("[data-krole],[data-kphase]");
  if(k){ if(k.dataset.krole) kRole=k.dataset.krole; if(k.dataset.kphase) kPhase=k.dataset.kphase; renderKeikaku(); if(k.dataset.kphase){ const st=document.getElementById("ksteps"); if(st) st.scrollIntoView({block:"start"}); } return; }
  const t=e.target.closest("[data-toggle],[data-cat],[data-reg],[data-mode],[data-filter],[data-minkind]"); if(!t) return;
  if(t.dataset.toggle!==undefined){ const open=t.parentElement.classList.toggle("open");t.setAttribute("aria-expanded",String(open));return; }
  if(t.dataset.cat) return show({v:"cat",c:t.dataset.cat},true);
  if(t.dataset.minkind!==undefined){ minKind=t.dataset.minkind; return renderMinutes(); }
  if(t.dataset.mode){ schMode=t.dataset.mode; return renderSchedule(); }
  if(t.dataset.filter!==undefined){ catFilter=t.dataset.filter; return renderResults(lastQ); }
  if(t.dataset.reg) return show({v:"doc",r:t.dataset.reg,a:t.dataset.art||""},true);
});
document.getElementById("nav-home").onclick=()=>show({v:"home"},true);
document.addEventListener("click",e=>{const vw=e.target.closest("[data-viewu]");if(vw){e.preventDefault();return show({v:"view",u:vw.dataset.viewu,n:vw.dataset.viewn||"ファイル",from:view.v==="cat"?view.c:(view.from||"")},true);}const nf=e.target.closest("[data-nyuform]");if(nf){if(!(view.v==="cat"&&view.c==="nyukai"))show({v:"cat",c:"nyukai"},true);const h=document.getElementById("nyu-form-head");if(h)h.scrollIntoView({block:"start",behavior:"smooth"});return;}const g=e.target.closest("[data-gianq]");if(g){gQ=g.dataset.gianq;gYear="";gCom="";return show({v:"cat",c:"gian"},true);}const b=e.target.closest("[data-query]");if(b){catFilter="";show({v:"search",q:b.dataset.query},true);}});
menu.onclick=()=>{document.body.classList.toggle("menu-open");syncSidebar();if(!sidebar.inert)sidebar.querySelector("button").focus({preventScroll:true});};
document.getElementById("scrim").onclick=()=>{document.body.classList.remove("menu-open");syncSidebar();menu.focus({preventScroll:true});};
mobile.addEventListener("change",syncSidebar);document.addEventListener("keydown",e=>{if(e.key==="Escape"&&document.body.classList.contains("menu-open")){document.body.classList.remove("menu-open");syncSidebar();menu.focus({preventScroll:true});}});
const help=document.getElementById("help-dialog");document.querySelectorAll("[data-help]").forEach(b=>b.onclick=()=>{ try{help.showModal();}catch(e){help.setAttribute("open","");} });
document.getElementById("close-help").onclick=()=>help.close();document.getElementById("help-done").onclick=()=>help.close();
help.addEventListener("click",e=>{if(e.target===help)help.close();});
const clear=document.getElementById("clear-search");$q.addEventListener("input",()=>clear.hidden=!$q.value);clear.onclick=()=>{show({v:"home"},true);clear.hidden=true;$q.focus();};
const dateLabel=(window.DATA_UPDATED||"").replaceAll("-",".");document.getElementById("updated").textContent="収録データ更新 "+dateLabel;document.getElementById("footer-update").textContent="収録資料 "+REGS.length+"件 ／ Q&A "+FAQS.length+"件 ／ 更新 "+dateLabel;
new MutationObserver(()=>{document.querySelectorAll(".row.open>button[data-toggle]").forEach(b=>b.setAttribute("aria-expanded","true"));clear.hidden=!$q.value;}).observe($main,{childList:true});
show({v:"home"},true);
refreshNyukaiLive();
}
