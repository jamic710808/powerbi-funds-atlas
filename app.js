const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const svgText=(x,y,t,size=22,color='#123347',anchor='start')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="600">${t}</text>`;
const box=(x,y,w,h,title,sub,fill='#fff')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="13" fill="${fill}"/>${svgText(x+20,y+40,title,23)}${svgText(x+20,y+72,sub,15,'#59716f')}`;
const layers=[
 ['資料來源 / SOURCE','把不同來源，先放到同一張桌上。','18 份本地 CSV，涵蓋餘額、流水、預算、渠道與金融業務。','數據源_繁體/*.csv'],
 ['資料轉換 / POWER QUERY','清洗欄位，讓金額與日期能對得上。','各查詢共同引用資料夾參數；模型採匯入模式（Import）。','SemanticModel/definition/expressions.tmdl'],
 ['資料模型 / DATA MODEL','事實說故事，維度給角度。','8 張事實表連到 10 張共同維度表；另有 1 張量值表。','SemanticModel/definition/tables + relationships.tmdl'],
 ['計算層 / DAX','同一個問題，先用同一把尺。','168 個引擎量值，處理時點、匯率、備付、敞口與預測。','SemanticModel/definition/tables/度量值.tmdl'],
 ['呈現層 / REPORT','從全貌發現訊號，再追到明細。','8 個報表頁面與治理總控台，幫助定位；判斷後仍需人工核對。','Report/definition/pages + visuals']
];
function drawLayer(i){
 $$('.archbuttons button').forEach((b,j)=>b.setAttribute('aria-selected',j===i));
 ['#layerKicker','#layerTitle','#layerBody','#layerSource'].forEach((s,j)=>$(s).textContent=layers[i][j]);
 let g='';
 if(i===0){['帳戶餘額','資金流水','預算預測','渠道結算','金融快照','更多 CSV'].forEach((s,j)=>g+=box(25+j%3*255,35+Math.floor(j/3)*150,230,115,s,j<5?'原始業務資料':'共 18 份來源'));}
 if(i===1){g=`<path d="M90 190H700" stroke="#248b83" stroke-width="10"/>`;['讀取 CSV','欄位 / 型別','匯入模型'].forEach((s,j)=>g+=box(25+j*260,100,230,140,s,['共同資料夾參數','日期鍵與金額欄位','Import 匯入模式'][j]));g+=svgText(400,320,'可重複執行的資料整理流程',20,'#248b83','middle');}
 if(i===2){g='<path d="M145 100L400 200L655 100M145 300L400 200L655 300" stroke="#248b83" stroke-width="5"/>';g+=box(290,145,220,110,'共同維度','公司 / 日期 / 幣別','#bddfd2');[['流水',35,35],['結算',545,35],['餘額',35,245],['預算',545,245]].forEach(a=>g+=box(a[1],a[2],210,100,a[0],'事實表'));}
 if(i===3){g+=box(30,40,735,110,'可用資金','帳戶日餘額中的可用金額，依時點與匯率計算');g+=box(30,180,350,130,'絕對敞口變化','Σ 各幣種（|後| − |前|）','#bddfd2');g+=box(405,180,360,130,'逾期渠道款','截止日仍未到帳，逾期 ≥7 天','#f3d9ac');}
 if(i===4){g+='<path d="M160 180H650" stroke="#248b83" stroke-width="5"/>';['看見訊號','找到證據','人工決策'].forEach((s,j)=>g+=box(25+j*260,100,230,140,s,['總覽 / 治理','專題 / 明細','核對 / 審批'][j]));g+=svgText(400,325,'看板協助判斷，並不自動執行調撥',20,'#248b83','middle');}
 $('#layerSvg').innerHTML=g;
}
$$('[data-layer]').forEach(b=>b.onclick=()=>drawLayer(+b.dataset.layer));drawLayer(0);
const reports=[
 {key:'home',name:'首頁',desc:'先問可用、來得及、調得動。總額是起點。'},
 {key:'safety',name:'資金安全總覽',desc:'把集團總額拆回法人與幣別，找局部缺口及未來 13 週風險。'},
 {key:'budget',name:'收支與預算',desc:'只比較可比期間；低執行率要分辨節省、延期與尚未付款。'},
 {key:'settlement',name:'渠道結算與到期',desc:'回款速度與未到帳存量一起看；平均延遲只描述已到帳母體。'},
 {key:'finance',name:'融資與金融工具',desc:'對齊到期日、融資成本與現金流；降息不等於淨節省。'},
 {key:'pooling',name:'集團資金調配',desc:'同池、同幣種、同一峰值日匹配。模擬匹配結果仍需審批。'},
 {key:'fx',name:'跨境與匯率風險',desc:'固定公司、幣別與時點，逐幣種比較前後敞口的方向與絕對值。'},
 {key:'governance',name:'資金風險治理總控台',desc:'集中資金安全、匯率、渠道與預算訊號。截圖保留現有留白及未呈現明細狀態。'}
];
let reportIndex=1;
function selectReport(i){reportIndex=i;const r=reports[i];$('#reportImage').src=`assets/${r.key}.png`;$('#reportImage').alt=r.name+' · Power BI 實際畫面（模擬資料）';$('#reportTitle').textContent=r.name;$('#reportDesc').textContent=r.desc;$$('#reportNav button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));}
reports.forEach((r,i)=>{const b=document.createElement('button');b.textContent=r.name;b.onclick=()=>selectReport(i);$('#reportNav').append(b);});selectReport(1);
$('#zoomReport').onclick=()=>{$('#largeImage').src=$('#reportImage').src;$('#largeImage').alt=$('#reportImage').alt;$('#lightbox').showModal()};$('#closeLightbox').onclick=()=>$('#lightbox').close();$('#lightbox').onclick=e=>{if(e.target===$('#lightbox'))$('#lightbox').close()};
let activeCase=0;
const cases=[
 {angle:'黑金版 / 反直覺思考',title:'避險，可能讓風險變大。',question:'假設同一法人、美元、同一到期區間：原本缺 100，卻買進 240。',label:'遠期買入金額（教學單位）',min:0,max:300,step:10,value:240,report:6,scope:'正值＝淨外幣資產；負值＝淨外幣負債。先固定相同口徑再比較。',formula:'避險後 = −100 + 遠期買入\n風險變化 = |避險後| − |−100|',caveat:'本圖是一個幣別的教學示例。實際報表「遠期敞口變化」逐外幣取絕對值再加總，不能先跨幣抵銷。'},
 {angle:'VOX 版 / 沿證據追查',title:'平均變快，錢卻還沒來。',question:'假設 10 筆結算各 10 萬元，已到帳者都準時；剩下的尚未到帳且逾期 10 天。',label:'尚未到帳的結算筆數',min:0,max:10,step:1,value:4,report:3,scope:'完整母體共 10 筆；平均延遲僅含已到帳者；未到帳款另列追蹤。',formula:'未到帳款 = 未到帳筆數 × 10 萬元\n逾期天數 = 截止日 − 預計到帳日\n現行 DAX：預計到帳日 ≤ 截止日 − 7',caveat:'原報表部分標籤寫 >7，但現行公式包含第 7 天（≥7）。實務應先統一邊界，並使用分析截止日，避免直接用 TODAY() 改變歷史判斷。'},
 {angle:'暗金版 / 拆解管理直覺',title:'少花的錢，真的是省下嗎？',question:'假設當期可比預算 100 萬、已付款 60 萬；把未支出的 40 萬拆成真正取消與延後付款。',label:'延後到下期付款（萬元）',min:0,max:40,step:5,value:30,report:2,scope:'固定當期、法人、幣別、版本與專案；僅以現金支出口徑示範。',formula:'當期執行率 = 60 ÷ 100 = 60%\n真實取消 = 40 − 延後付款\n未支出差額 = 真實取消 + 延後付款',caveat:'未付款不等於費用沒有發生；不能直接當損益節省。實際報表需核對可比月份、預算版本、延期專案與應付承諾。'}
];
function drawCase(){const k=activeCase,c=cases[k],v=+$('#scenarioRange').value;$('#rangeValue').textContent=v+(k===1?' 筆':k===2?' 萬元':'');let g='';
 if(k===0){let after=-100+v,d=Math.abs(after)-100;g=`<line x1="360" y1="55" x2="360" y2="345" stroke="#789ba5" stroke-width="2"/>${svgText(360,385,'0',18,'#b7d1d5','middle')}`;[-100,after].forEach((n,i)=>{let x=360+n*1.5;g+=`<rect x="${Math.min(360,x)}" y="${100+i*145}" width="${Math.max(2,Math.abs(n)*1.5)}" height="60" rx="5" fill="${i?'#e5b56d':'#87cfbd'}"/>${svgText(35,90+i*145,i?'避險後':'避險前',22,'#fff')}${svgText(690,140+i*145,(n>0?'+':'')+n,34,'#fff','end')}`;});$('#caseResult').textContent=d>0?`方向反轉，絕對敞口增加 ${d}`:d<0?`絕對敞口減少 ${-d}`:'絕對敞口不變';}
 if(k===1){for(let i=0;i<10;i++){const pending=i>=10-v;let x=60+i%5*140,y=65+Math.floor(i/5)*150;g+=`<rect x="${x}" y="${y}" width="110" height="115" rx="10" fill="${pending?'#e5b56d':'#87cfbd'}"/>${svgText(x+55,y+48,'10 萬',23,'#123347','middle')}${svgText(x+55,y+85,pending?'未到帳':'已到帳',17,'#123347','middle')}`;}g+=svgText(400,400,'已到帳 ＋ 未到帳 ＝ 完整母體',23,'#d8eded','middle');$('#caseResult').textContent=`${v*10} 萬尚未到帳 · ${v===10?'平均延遲無樣本':'已到帳平均延遲仍是 0 天'}`;}
 if(k===2){g+=svgText(40,80,'可比預算 100 萬',25,'#fff');g+='<rect x="40" y="110" width="710" height="70" rx="7" fill="#557480"/>';g+=svgText(40,240,'60% 執行率，三種不同含義',24,'#fff');g+='<rect x="40" y="270" width="426" height="75" fill="#87cfbd"/>';g+=`<rect x="466" y="270" width="${v*7.1}" height="75" fill="#e5b56d"/><rect x="${466+v*7.1}" y="270" width="${(40-v)*7.1}" height="75" fill="#98b3c0"/>`;g+=svgText(40,400,`已付 60  /  延後 ${v}  /  取消 ${40-v}`,23,'#d8eded');$('#caseResult').textContent=`只可能取消 ${40-v} 萬；另 ${v} 萬移到下期`;}$('#caseSvg').innerHTML=g;}
function selectCase(k){activeCase=k;const c=cases[k];$$('[data-case]').forEach((b,j)=>b.setAttribute('aria-selected',j===k));$('#caseAngle').textContent=c.angle;$('#caseTitle').textContent=c.title;$('#caseQuestion').textContent=c.question;$('#sliderLabel').textContent=c.label;Object.assign($('#scenarioRange'),{min:c.min,max:c.max,step:c.step,value:c.value});$('#caseScope').textContent=c.scope;$('#caseFormula').textContent=c.formula;$('#caseCaveat').textContent=c.caveat;$('#caseReport').textContent='去「'+reports[c.report].name+'」找證據 →';$('#caseReport').onclick=()=>selectReport(c.report);drawCase();}
$$('[data-case]').forEach(b=>b.onclick=()=>selectCase(+b.dataset.case));$('#scenarioRange').oninput=drawCase;selectCase(0);
$$('[data-time]').forEach(b=>b.onclick=()=>{let v=$('#introVideo');v.currentTime=+b.dataset.time;v.play().catch(()=>{});});
fetch('assets/model.json').then(r=>r.json()).then(model=>{function show(q=''){let ts=model.tables.filter(t=>t.name.includes(q));$('#modelResults').replaceChildren(...ts.map(t=>{let e=document.createElement('span');e.className='modelchip '+t.kind;e.textContent=t.name;return e}));if(!ts.length)$('#modelResults').textContent='找不到符合的資料表。';}for(let [key,kind] of [['dimensions','dimension'],['facts','fact']]){model.tables.filter(t=>t.kind===kind).forEach(t=>{let e=document.createElement('span');e.className='modelchip '+kind;e.textContent=t.name.replace(/^(維度|事實)_/,'');$('#'+key).append(e)});}$('#modelSearch').oninput=e=>show(e.target.value.trim());show();}).catch(()=>{$('#modelResults').textContent='離線開啟時請用本機預覽服務載入模型盤點。';});
// Keyboard tab-list navigation, with click activation so each state has one source.
$$('[role=tablist]').forEach(list=>list.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;let bs=[...list.querySelectorAll('[role=tab]')],i=bs.indexOf(document.activeElement);if(i<0)return;e.preventDefault();let j=e.key==='Home'?0:e.key==='End'?bs.length-1:(i+(e.key==='ArrowRight'?1:-1)+bs.length)%bs.length;bs[j].focus();bs[j].click();}));

// Story chapters use their own timeline; only one player speaks at a time.
$$('[data-story-time]').forEach(b=>b.onclick=()=>{const v=$('#storyVideo');v.currentTime=+b.dataset.storyTime;v.play().catch(()=>{});});
$$('video').forEach(v=>v.addEventListener('play',()=>{$$('video').forEach(other=>{if(other!==v)other.pause();});}));
