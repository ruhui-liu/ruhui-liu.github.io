'use strict';
(function academicSite(window){
const ICONS={
    arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
    launch:'<path d="M5 19 19 5M5 5h14v14"/>',
    down:'<path d="m5 9 7 7 7-7"/>',
    download:'<path d="M12 3v12M7 10l5 5 5-5M4 15v5h16v-5"/>',
    mail:'<rect x="2.5" y="4.5" width="19" height="15" rx="2.2"/><path d="m3 6 9 7 9-7"/>',
    globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.5" ry="9.5"/><path d="M3 12h18"/>',
    book:'<path d="M3 4c3-.8 6-.3 9 1.2C15 3.7 18 3 21 4v15c-3-.8-6-.3-9 1.2C9 18.7 6 18 3 19V4zm9 1v15"/>',
    github:'<path fill="currentColor" stroke="none" d="M12 .8A11.45 11.45 0 0 0 8.38 23.1c.57.1.78-.24.78-.55v-2.13c-3.2.69-3.87-1.36-3.87-1.36-.53-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.95.1-.74.4-1.25.73-1.54-2.55-.29-5.22-1.27-5.22-5.68 0-1.26.45-2.28 1.18-3.09-.13-.29-.52-1.46.11-3.04 0 0 .96-.31 3.16 1.17a10.89 10.89 0 0 1 5.75 0C17.12 5.2 18.08 5.5 18.08 5.5c.62 1.58.23 2.75.11 3.04.74.81 1.18 1.83 1.18 3.09 0 4.42-2.68 5.39-5.24 5.68.41.35.78 1.06.78 2.14v3.1c0 .31.21.66.79.55A11.45 11.45 0 0 0 12 .8"/>',
    search:'<circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 5 5"/>',
    close:'<path d="m5 5 14 14M19 5 5 19"/>',
    menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
    up:'<path d="M12 21V3M5 10l7-7 7 7"/>',
    copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V3H3v13h2"/>',
    plus:'<path d="M4 12h16M12 4v16"/>',
    minus:'<path d="M4 12h16"/>',
    pin:'<path d="M12 22s7-7 7-13A7 7 0 1 0 5 9c0 6 7 13 7 13z"/><circle cx="12" cy="9" r="2.5"/>'
  };
  

const {profile,projects,publications,education}=window.CV_DATA;
const {editorial:E,bibliography:B,figures:FIG,captions:CAP}=window.EDITION_DATA;
const theme='b';
let zh=typeof document!=='undefined'&&document.documentElement.lang==='zh-CN';
const T=(a,b)=>zh?b:a,L=o=>o[T('en','zh')];
const $=(s,d=document)=>d.querySelector(s), $$=(s,d=document)=>Array.from(d.querySelectorAll(s));
const safe=v=>String(v??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const Pr=id=>projects.find(p=>p.id===id), Pub=id=>publications.find(p=>p.id===id);
const name=()=>T('Ruhui Liu','刘汝晖'),altName=()=>T('刘汝晖','Ruhui Liu');
const I=(id,size=17)=>`<svg aria-hidden="true" class="icon i-${id}" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${ICONS[id]}</svg>`;
const out=(url,inside,cls='')=>`<a class="${cls}" href="${safe(url)}" target="_blank" rel="noopener noreferrer">${inside}</a>`;
const jump=(where,inside,cls='')=>`<a class="${cls}" href="${pathFor(where)}">${inside}</a>`;
const P=(id,name,cls)=>jump('project-'+id,name,cls);
const iconLink=(id,content='',n=15)=>`<span class="withicon">${content} ${I(id,n)}</span>`;
const portrait=()=>`<img class="portrait" alt="${name()}" src="assets/portrait.jpg" width="413" height="531">`;
const cvuri=zh=> (zh?profile.cvZh:profile.cvEn);
const cv=()=>out(cvuri(zh),iconLink('launch',T('CV','简历'),14),'cvlink');
const mail=label=>`<a href="mailto:${profile.email}">${label}</a>`;
const social=(icons=false)=>[
  mail((icons?I('mail',18):'')+T('Email','邮箱')),
  out(profile.github,(icons?I('github',17):'')+'GitHub'),
  out(profile.aminer,(icons?I('book',17):'')+'AMiner'),
  out(cvuri(zh),(icons?I('download',17):'')+T('English CV','中文简历')),
  out(cvuri(!zh),T('中文简历','English CV'))
].join('');
const news=()=>[
  ['ISCAS 2027','project-blin',T('BLIN-CiM was accepted for an oral presentation on learning inside SRAM.','BLIN-CiM 论文获口头报告录用，介绍如何在 SRAM 内更新突触权重。')],
  ['DAC 2027','project-anchor',T('We submitted ANCHOR, our work on low-bit inference for language models.','我们已提交 ANCHOR 论文，研究如何用窄位宽电路实现大模型推理。')],
  [T('Oct 2026','2026 年 10 月'),'experience',T('I joined CUHK-Shenzhen as a visiting scholar with Prof. Yunming Xiao.','到访香港中文大学（深圳），与肖蕴明教授开展合作研究。')]
];
const marks=()=>[
 {id:'anchor',tag:T('DAC 2027 · Submitted','DAC 2027 · 已投稿'),name:'ANCHOR',field:T('Low-bit inference','低比特推理'),
  q:T('Should a few outliers set the bit width for every value?','少数离群值，需要决定整组数据的位宽吗？'),
  desc:T('A shared 4-bit datapath handles the fine differences between activations. Shifts and additions handle their range.','用移位和加法处理激活值的动态范围，让一条 4 位数据通路承担细微差值的计算。'),
  label:T('Narrow arithmetic for language models','大语言模型的窄位宽计算')},
 {id:'blin',tag:T('ISCAS 2027 · Accepted, oral','ISCAS 2027 · 口头报告已录用'),name:'BLIN-CiM',field:T('On-chip learning','片上学习'),
  q:T('Can a neuron update all its weights at once?','一个神经元能同时更新所有权重吗？'),
  desc:T('A winning neuron triggers a column update in SRAM. Updating 512 four-bit weights takes eight array cycles.','获胜神经元触发 SRAM 整列更新，改写 512 个 4 位权重只需 8 个阵列周期。'),
  label:T('Learning along an SRAM bitline','沿 SRAM 位线实现片上学习')},
 {id:'hybrid',tag:T('SSDM 2025 · Published','SSDM 2025 · 已发表'),name:T('Hybrid SRAM','混合域 SRAM'),field:T('Mixed precision','混合精度'),
  q:T('Where should analog computation end?','模拟计算应该在哪一步结束？'),
  desc:T('A 180 nm SRAM prototype combines analog and digital arithmetic to support both floating-point and integer operations.','在 180 nm SRAM 原型中结合数字和模拟运算，让同一阵列兼容浮点和整数计算。'),
  label:T('One array for floating point and integers','在同一阵列中完成浮点与整数运算')}
];
const pages=()=>({home:T('Home','首页'),research:T('Research','研究'),publications:T('Publications','论文与专利'),experience:T('About','关于我'),contact:T('Contact','联系')});
const groupLabel=id=>({memarc:'MEMARC',utokyo:T('The University of Tokyo','东京大学'),nthu:T('National Tsing Hua University','国立清华大学')})[id];
const more=(route,label)=>jump(route,iconLink('arrow',label,17),'more');
const head=(text,link='')=>`<div class="s-head"><h2>${text}</h2>${link}</div>`;
const pad=i=>String(i).padStart(2,'0');
const fig=(id)=>`<img loading="lazy" width="800" height="500" alt="${safe(L(CAP[id]).alt)}" src="${FIG[id][T('en','zh')]}">`;
const emailIcons=()=>`<div class="personal">${social(theme==='a')}</div>`;


const emblem=()=>{
 return `<svg aria-hidden="true" class="emblem" width="37" height="37" viewBox="0 0 40 40"><path d="M2 2h36v36H2zM7 6v10m4-10v10m4-10v10m10-10v10m4-10v10m4-10v10M7 24v10m4-10v10m4-10v10m10-10v10m4-10v10m4-10v10M2 20h36M20 2v36" stroke="currentColor" stroke-width="2.1" fill="none"/><path d="M17 17h6v6h-6z" fill="currentColor"/></svg>`;
};
function nav(route){
 const brand=name();
 const mark=emblem()+`<span class="mast-name">${brand}</span><span lang="${T('zh-CN','en')}" class="other-name">${altName()}</span>`;
 const links=Object.entries(pages()).filter(([k])=>k!=='home'&&k!=='contact').map(([k,n])=>`<a href="${pathFor(k)}" ${route===k||(route.startsWith('project-')&&k==='research')?'aria-current="page"':''}>${n}</a>`).join('');
 return `<header class="mast"><div class="w bar">${jump('home',mark,'logotype')}<nav id="site-nav" aria-label="${T('Navigation','站点导航')}">${links}${cv()}</nav><div class="top-controls"><a href="${pathFor(route,!zh)}" data-lang lang="${T('zh-CN','en')}" aria-label="${T('切换为中文','Switch to English')}">${T('中文','EN')}</a><button id="menu-trigger" aria-expanded="false" aria-controls="site-nav" aria-label="${T('Navigation menu','导航菜单')}">${I('menu',23)}</button></div></div></header>`;
}
function footer(){
 return `<footer class="foot" id="contact"><div class="w">
  <div class="foot-top"><div><h2>${T('Get in touch','联系我')}</h2><p>${T('For questions about a paper, a circuit design or a potential collaboration, write to me at','欢迎来信讨论论文、电路设计或研究合作。我的邮箱是')} ${mail(profile.email)}${T('.','。')}</p></div>
  <div class="foot-links">${out(profile.github,iconLink('launch','GitHub'))}${out(profile.aminer,iconLink('launch','AMiner'))}${out(cvuri(false),iconLink('download','English CV'))}${out(cvuri(true),iconLink('download','中文简历'))}</div></div>
  <div class="sign"><div>${name()} <span aria-hidden="true">·</span> ${T('Tokyo, Japan','日本东京')}</div><button data-top>${iconLink('up',T('Back to top','回到顶部'))}</button></div>
 </div></footer>`;
}
const pairName=()=>`${name()} <span lang="${T('zh-CN','en')}" class="other-name">${altName()}</span>`;
const updates=()=>`<aside class="updates">${head(T('News','近况'))}${news().map(([when,url,what])=>jump(url,`<span>${when}</span><p>${what}</p>`,'news-item')).join('')}</aside>`;
const selected=()=>head(T('Selected research','精选研究'),more('research',T('All projects','全部项目')));
const titlePair=()=>`<div class="mast-position">${T('PhD student, The University of Tokyo','东京大学博士生')} <i>·</i> ${T('Founder &amp; PI, MEMARC','MEMARC 发起人兼负责人')}</div>`;

function homeB(){
 return `<div class="w">
 <section class="journal-intro">
  <div class="journal-copy">
   <div class="rubric">${T('Memory circuits & AI hardware','存储器电路与人工智能硬件')}</div>
   <h1>${T('What should<br><em>memory</em> compute?','哪些计算<br>适合放进<em>存储器</em>？')}</h1>
   <p>${T('I design circuits that let memory do part of the work of a neural network, from multiplying low-bit weights to updating a neuron’s state.','我设计能在存储阵列里直接运算的电路，研究如何让存储器承担神经网络中的部分计算，从低比特权重乘法到神经元状态更新。')}</p>
   ${jump('experience',`<div class="journal-byl">${portrait()}</div><div><strong>${T('PhD student at the University of Tokyo','东京大学博士生')}</strong><span>${T('Founder and principal investigator of MEMARC','MEMARC 独立研究团队发起人兼负责人')}</span></div>${I('arrow',19)}`,'byline')}
  </div>
  <figure class="plate-fig"><div class="etch" role="img" aria-label="${T('A conceptual top view of a planar chip. Memory banks and compute circuits share a die and connect through horizontal and vertical wiring. The circle at the right magnifies a small part of one bank.','平面芯片俯视示意。存储阵列与计算电路在同一芯片平面上，由横纵互连线相连。右侧圆框是局部放大图。')}">${Draw.plate()}</div>
   <figcaption><span>${T('Fig. 1','图一')}</span><div>${[T('Memory array','存储阵列'),T('Compute logic','计算逻辑'),T('Interconnect','互连')].map((n,i)=>`<button data-layer="${i+1}" aria-pressed="false"><em>${'i'.repeat(i+1)}</em> ${n}</button>`).join('')}</div></figcaption>
   <div class="plate-note" aria-live="polite"><span>${T("Conceptual floorplan","平面布局示意图")}</span></div>
  </figure>
 </section>
 <section class="journal-work">${selected()}<div class="columns">${marks().map((m,i)=>P(m.id,`
  <div class="rubric"><span>${pad(i+1)}</span>${m.field}</div><h3>${m.q}</h3><p>${m.desc}</p><div class="readtag">${m.name} ${I('arrow',17)}</div>`, 'essay')).join('')}</div></section>
 ${homePapers()}${updates()}</div>`;
}

const libraryState = { kind: 'all', topic: '', year: '', query: '' };

function libraryEntries() {
  // Keep editorial associations independent of citation data and the site's routing.
  const links = {};
  for (const [id, item] of Object.entries(E.projects)) {
    for (const paper of item.papers) links[paper] = id;
  }
  const entries = publications.map(p => {
    const project = p.project || links[p.id];
    const topic = E.projects[project]?.theme || (['C2','J6'].includes(p.id) ? 'circuits' : '');
    return { ...p, project, topic, ref: p.status === 'published' ? B[p.id] : null };
  });
  entries.push({
    id: 'US11392820B2', status: 'patent', year: 2022, short: T('US patent','美国专利'),
    title: 'Transpose memory unit for multi-bit convolutional neural network based computing-in-memory applications, transpose memory array structure for multi-bit convolutional neural network based computing-in-memory applications and computing method thereof',
    titleZh: '用于多比特卷积神经网络存内计算的转置存储单元、转置存储阵列结构及其计算方法',
    authors: 'Meng-Fan Chang, Jian-Wei Su, Yen-Chi Chou, Ru-Hui Liu',
    venue: 'National Tsing Hua University', url: 'https://patents.google.com/patent/US11392820B2/en'
  });
  return entries;
}

function libraryKinds() {
  return [
    ['all', T('All','全部')], ['published', T('Published','已发表')],
    ['conference', T('Conferences','会议论文')], ['journal', T('Journals','期刊论文')],
    ['accepted', T('Accepted','已录用')], ['submitted', T('Submitted','已投稿')],
    ['preparing', T('In preparation','撰写中')], ['poster', T('Poster','海报')],
    ['patent', T('Patent','专利')]
  ];
}

function libraryHasKind(p, kind) {
  if (kind === 'conference' || kind === 'journal') return p.status === 'published' && p.category === kind;
  return kind === 'all' || p.status === kind;
}

function libraryClean(text) {
  return String(text).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'');
}

function libraryTokens(value) {
  const s = String(value).normalize('NFKC').toLowerCase();
  return [libraryClean(s), ...s.split(/\s+/).map(libraryClean), ...(s.match(/[\p{L}\p{N}]+/gu) || [])];
}

function libraryHasWord(tokens, word) {
  // Match "Hung" separately from "Chung", while allowing Chinese phrases anywhere.
  return /\p{Script=Han}/u.test(word) ? tokens.some(t => t.includes(word)) : tokens.some(t => t.startsWith(word));
}

function librarySearchText(p) {
  const ref = p.ref, project = E.projects[p.project], topic = E.themes.find(t => t.id === p.topic);
  const keywords = {
    published: p.category === 'conference' ? '会议论文 conference papers 已发表' : '期刊论文 journal articles 已发表',
    accepted: '已录用 口头报告 oral presentation',
    submitted: '已投稿 submission',
    preparing: '准备中 撰写中 in preparation',
    poster: '海报', patent: '专利 美国 授权 US 11,392,820 B2 国立清华大学'
  };
  return [
    p.id, p.title, p.titleZh, p.authors, p.short, p.venue, p.year, p.status, keywords[p.status],
    profile.name, profile.nameZh, ref?.doi, ref?.url, ref?.publisherUrl, ref?.paperNumber, ref?.articleNumber, ref?.venue,
    ...(ref?.authors || []), project?.title.en, project?.title.zh, topic?.title.en, topic?.title.zh,
    ...(ref?.authors || []).map(a => a.split(' ')[0].split('-').map(s=>s[0]).join('')),
    p.topic, p.project, p.correspondingAuthor ? '通讯作者 corresponding author' : '',
    ref?.authorPosition === 1 || p.authors.startsWith('R. Liu,') ? '第一作者 first author' : '',
    p.titleZh.includes('存内计算') ? 'CIM compute in memory computing in memory computation in memory' : ''
  ].filter(Boolean).flatMap(libraryTokens);
}

function libraryMatches(entries) {
  const { kind, year, query, topic } = libraryState;
  const words = query.trim().split(/\s+/).map(libraryClean).filter(Boolean);
  return entries.filter(p => {
    if (!libraryHasKind(p,kind) || (year && year !== String(p.year)) || (topic && topic !== p.topic)) return false;
    if (!words.length) return true;
    const search = librarySearchText(p);
    return words.every(w => /^(19|20)\d{2}$/.test(w) ? w === String(p.year) : libraryHasWord(search,w));
  });
}

function libraryNames(p, compact = false) {
  const list = p.ref?.authors;
  if (!list) return safe(p.authors).replace(/\b(R\. Liu|Ru-Hui Liu)\b/g,'<strong>$1</strong>');
  const short = compact && list.length > 7;
  const positions = short ? [0,1,p.ref.authorPosition - 1,list.length - 1] : list.map((_,i) => i);
  const ordered = [...new Set(positions)].sort((a,b) => a-b);
  return ordered.map((n,i) => {
    const join = i === 0 ? '' : n - ordered[i-1] > 1 ? ', …, ' : ', ';
    const author = safe(list[n]) + (p.equal && n < 2 ? '<sup>*</sup>' : '');
    return join + (n === p.ref.authorPosition - 1 ? '<strong>' + author + '</strong>' : author);
  }).join('');
}


function libraryByline(p) {
  const count = p.ref?.authors.length || 0;
  if (count <= 7) return `<p class="lib-byline" lang="en">${libraryNames(p)}</p>`;
  const abbreviated = libraryTokens(libraryNames(p,true).replace(/<[^>]+>/g,''));
  const full = p.ref.authors.flatMap(libraryTokens);
  const reveal = libraryState.query.split(/\s+/).map(libraryClean)
    .some(w => w && libraryHasWord(full,w) && !libraryHasWord(abbreviated,w));
  return `<details class="lib-byline"${reveal?' open':''}>
    <summary><span class="lib-brief" lang="en">${libraryNames(p,true)}</span>
      <span class="lib-toggle"><span class="lib-show">${T(`All ${count} authors`,`全部 ${count} 位作者`)}</span><span class="lib-hide">${T('Show fewer authors','收起作者列表')}</span>${I('down',13)}</span>
    </summary>
    <p lang="en">${libraryNames(p)}</p>
  </details>`;
}

function libraryDetails(p) {
  const r = p.ref;
  if (r) {
    const venue = r.type === 'article' ? r.venue : p.venue.replace(/\s+\([^()]+\)$/,'');
    const volume = r.volume ? ' ' + r.volume + (r.issue ? '(' + r.issue + ')' : '') : '';
    const pages = r.pages ? r.pages.replace('-','–') : r.articleNumber;
    return [venue + volume, r.paperNumber, pages].filter(Boolean).map(safe).join(' · ');
  }
  if (p.status === 'patent') return T('Granted July 19, 2022 · National Tsing Hua University','2022 年 7 月 19 日授权 · 国立清华大学');
  const venue = safe(p.venue);
  if (p.status === 'poster') return venue + ' · ' + T('April 19, 2024','2024 年 4 月 19 日');
  if (p.status === 'preparing') return T('Target journal · ','拟投期刊 · ') + venue;
  if (p.status === 'submitted') return T('Submitted to ','已投稿至 ') + venue;
  return T('Accepted for an oral presentation at ','口头报告已录用 · ') + venue;
}

function libraryRow(p) {
  const r = p.ref, title = safe(zh ? p.titleZh : p.title), other = safe(zh ? p.title : p.titleZh);
  const first = r ? r.authorPosition === 1 : p.authors.startsWith('R. Liu,');
  const notes = [first ? T('First author','第一作者') : '',p.correspondingAuthor ? T('Corresponding author','通讯作者') : ''].filter(Boolean);
  const project = p.project ? P(p.project,iconLink('arrow',T('Project','相关项目'),14),'lib-project') : '';
  const linked = r ? out(r.url,iconLink('launch','DOI ' + safe(r.doi),13),'lib-doi') :
    p.status === 'patent' ? out(p.url,iconLink('launch',p.id,14),'lib-doi') : '';
  const cite = `<button type="button" class="lib-copy" data-lib-cite="${p.id}" aria-describedby="lib-title-${p.id}">${I('copy',14)}<span>${T('Copy citation','复制引用')}</span></button>`;
  const copy = r ? `<button type="button" class="lib-copy" data-lib-copy="${p.id}" aria-describedby="lib-title-${p.id}">
    ${I('book',14)}<span>${T('Copy BibTeX','复制 BibTeX')}</span></button>` : '';
  return `<article class="lib-row" id="paper-${p.id}" aria-labelledby="lib-title-${p.id}">
    <div class="lib-stamp"><span>${safe(p.short)}</span>${p.year?`<span class="lib-year">${p.year}</span>`:''}${notes.map(n=>`<span class="lib-note">${n}</span>`).join('')}</div>
    <div class="lib-body">
      <h3 id="lib-title-${p.id}">${p.ref?out(p.ref.url,title):p.status==='patent'?out(p.url,title):title}</h3>
      <p class="lib-translation" lang="${T('zh-CN','en')}">${other}</p>
      ${libraryByline(p)}
      ${p.equal?'<p class="lib-cite">'+T('* Jian-Wei Su and Yen-Chi Chou contributed equally.','* Jian-Wei Su 和 Yen-Chi Chou 为共同第一作者。')+'</p>':''}
      <p class="lib-cite">${libraryDetails(p)}</p>
      ${linked || copy || project || cite ? `<div class="lib-actions">${linked}${cite}${copy}${project}</div>` : ''}
    </div>
  </article>`;
}

function libraryGroups(records) {
  if (!records.length) return `<p class="lib-empty">${T('No matches. Try a different keyword or clear the filters.','没有匹配的记录。请更换关键词，或清除筛选条件。')}</p>`;
  const groups = [
    ['published', T('Published papers','已发表论文')],
    ['accepted', T('Accepted for oral presentation','已录用的口头报告')],
    ['submitted', T('Submitted manuscripts','已投稿论文')],
    ['preparing', T('Manuscripts in preparation','撰写中的论文')],
    ['poster', T('Conference poster','会议海报')],
    ['patent', T('Granted patent','已授权专利')]
  ];
  return groups.map(([status,title]) => {
    const rows = records.filter(p => p.status === status);
    if (!rows.length) return '';
    return `<section class="lib-group" aria-labelledby="lib-group-${status}">
      <h2 id="lib-group-${status}">${title} <span>${rows.length}</span></h2>
      ${rows.map(libraryRow).join('')}
    </section>`;
  }).join('');
}

function libraryCount(n) {
  return T(`${n} ${n===1?'record':'records'}`,`共 ${n} 条记录`);
}

function libraryIsFiltered() {
  const { kind, year, query, topic } = libraryState;
  return kind !== 'all' || !!(query || year || topic);
}

function libraryView() {
  const entries = libraryEntries();
  const matches = libraryMatches(entries);
  const published = entries.filter(p => p.ref);

  const kinds = libraryKinds().map(([id, label]) => [id, label, entries.filter(p => libraryHasKind(p,id)).length]);
  const years = [...new Set(entries.map(p=>p.year).filter(Boolean))].sort((a,b)=>b-a);
  const option = (v,s,k) => `<option value="${safe(v)}"${String(v)===libraryState[k]?' selected':''}>${safe(s)}</option>`;
  const select = (key,label,options) => `<label class="lib-field lib-${key}">
    <span class="lib-sr">${label}</span><select data-lib-filter="${key}" aria-controls="lib-results">${options}</select>${I('down',15)}
  </label>`;
  const typeLabel = T('Publication type or status','成果类型或状态');
  const searchLabel = T('Search titles, authors, venues or research areas','检索题名、作者、会议期刊或研究方向');
  const topics = {
    inference:T('Language model inference','大模型推理'),
    circuits:T('Mixed-precision SRAM','混合精度 SRAM'),
    learning:T('On-chip learning','片上学习与神经形态电路'),
    processors:T('Neural processors','神经网络处理器')
  };
  return `<div class="w library">
    <div class="lib-heading">
      <h1>${T('Publications','论文与专利')}</h1>
      <a class="lib-download" download="Ruhui_Liu_Publications.bib" href="Ruhui_Liu_Publications.bib">
        ${I('download',17)}${T(`Download BibTeX for all ${published.length} papers`,`下载全部 ${published.length} 篇已发表论文的 BibTeX`)}
      </a>
    </div>
    <div class="lib-filters" role="search" aria-label="${T('Find publications','检索成果')}">
      <label class="lib-search">${I('search',18)}
        <input type="search" aria-label="${searchLabel}" placeholder="${T('Title, author, venue or topic','题名、作者、会议期刊或研究方向')}" value="${safe(libraryState.query)}" aria-controls="lib-results" autocomplete="off" spellcheck="false">
      </label>
      ${select('kind',typeLabel,kinds.map(([k,s,n])=>option(k,`${s} (${n})`,'kind')).join(''))}
      ${select('topic',T('Research area','研究方向'),option('',T('All research areas','全部研究方向'),'topic') + E.themes.map(t=>option(t.id,topics[t.id] || L(t.title),'topic')).join(''))}
      ${select('year',T('Year','年份'),option('',T('All years','全部年份'),'year')+years.map(y=>option(y,y,'year')).join(''))}
    </div>
    <div class="lib-kinds" role="group" aria-label="${typeLabel}">${kinds.map(([k,s,n])=>`<button type="button" data-lib-kind="${k}" aria-pressed="${libraryState.kind===k}" aria-controls="lib-results">${s} <span>${n}</span></button>`).join('')}</div>
    <div class="lib-results-head"${libraryIsFiltered()?'':' hidden'}>
      <span role="status" aria-atomic="true">${libraryCount(matches.length)}</span>
      <button type="button" data-lib-reset>${T('Clear filters','清除筛选')}${I('close',14)}</button>
    </div>
    <div id="lib-results">${libraryGroups(matches)}</div>
    <span class="lib-sr lib-announcement" role="status" aria-atomic="true"></span>
  </div>`;
}


function citationText(id){
  const p=libraryEntries().find(r=>r.id===id);
  const r=B[id],names = r?.authors.join(', ')||p.authors;
  const where = r?.venue||p.venue,year = r?.year||p.year||'';
  const refs = r ? [r.volume && 'vol. '+r.volume,r.issue && 'no. '+r.issue,r.pages && 'pp. '+r.pages.replace('-','–'),r.articleNumber && 'Art. '+r.articleNumber] : [];
  const note = {accepted:'accepted for oral presentation',submitted:'submitted',preparing:'in preparation',poster:'poster',patent:p.id}[p.status];
  return [names,'“'+p.title+'”',where,...refs,year,note].filter(Boolean).join(', ')+'.'+(r?.url||p.url?' '+(r?.url||p.url):'');
}
async function libraryCopy(button, root) {
  const id = button.dataset.libCopy||button.dataset.libCite;
  const isBib = !!button.dataset.libCopy;
  const text = isBib ? B[id]?.bibtex : citationText(id);
  if (!text) return;
  const body = button.closest('.lib-body');
  const announce = $('.lib-announcement',root);
  const label = $('span',button);
  const initial = isBib ? T('Copy BibTeX','复制 BibTeX') : T('Copy citation','复制引用');
  let copied = false;
  clearTimeout(button.libTimer);
  label.textContent = initial;
  announce.textContent = '';
  $('.lib-manual',body)?.remove();
  try {
    await navigator.clipboard.writeText(text);
    copied = true;
  } catch {
    if (!root.contains(button)) return;
    // On local previews and restricted browsers, leave a selectable copy if necessary.
    const fallback = document.createElement('label');
    fallback.className = 'lib-manual';
    fallback.textContent = isBib ? T('Select and copy this BibTeX entry','请选中并复制下方的 BibTeX 条目') : T('Select and copy this citation','请选中并复制下方的引用');
    const box = document.createElement('textarea');
    box.readOnly = true;
    box.value = text;
    fallback.append(box);
    body.append(fallback);
    box.focus({preventScroll:true});
    box.select();
    try { copied = document.execCommand('copy'); } catch {}
    if (copied) {
      fallback.remove();
      button.focus({preventScroll:true});
    } else {
      fallback.scrollIntoView({block:'nearest'});
      announce.textContent = fallback.textContent;
    }
  }
  if (copied && root.contains(button)) {
    label.textContent = T('Copied','已复制');
    announce.textContent = isBib ? T('BibTeX copied','已复制 BibTeX') : T('Citation copied','引用已复制');
    button.libTimer = setTimeout(() => { label.textContent = initial; },2200);
  }
}

function wireLibrary() {
  const root = $('.library');
  if (!root || root.dataset.libReady) return;
  root.dataset.libReady = 'true';
  const entries = libraryEntries();
  const results = $('#lib-results',root);
  const query = $('.lib-search input',root);
  const summary = $('.lib-results-head',root);
  const buttons = $$('[data-lib-kind]',root);
  const selects = $$('[data-lib-filter]',root);
  function refresh() {
    const records = libraryMatches(entries);
    for (const button of buttons) button.setAttribute('aria-pressed',String(button.dataset.libKind === libraryState.kind));
    for (const select of selects) select.value = libraryState[select.dataset.libFilter];
    results.innerHTML = libraryGroups(records);
    summary.hidden = !libraryIsFiltered();
    $('[role="status"]',summary).textContent = libraryCount(records.length);
    if (summary.hidden) $('.lib-announcement',root).textContent = libraryCount(records.length);
  }
  query.addEventListener('input',e => {
    if (e.isComposing) return;
    libraryState.query = query.value;
    refresh();
  });
  query.addEventListener('compositionend',() => {
    libraryState.query = query.value;
    refresh();
  });
  for (const select of selects) select.addEventListener('change',() => {
    libraryState[select.dataset.libFilter] = select.value;
    refresh();
  });
  root.addEventListener('click',e => {
    const button = e.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-lib-kind')) {
      libraryState.kind = button.dataset.libKind;
      refresh();
    } else if (button.hasAttribute('data-lib-reset')) {
      Object.assign(libraryState, { kind: 'all', topic: '', year: '', query: '' });
      query.value = '';
      refresh();
      query.focus({preventScroll:true});
    } else if (button.hasAttribute('data-lib-copy') || button.hasAttribute('data-lib-cite')) {
      libraryCopy(button,root);
    }
  });
}

function homePapers() {
  const rows = ['C1','J2','C4'].map(id => {
    const p = Pub(id), ref = B[id];
    const title = safe(zh ? p.titleZh : ref.title);
    return out(ref.url,`<span class="lib-stamp"><span>${safe(ref.short)}</span><span class="lib-year">${ref.year}</span></span>
      <div class="lib-home-main"><h3 class="lib-home-title">${title}</h3>
      <span class="lib-home-authors" lang="en">${libraryNames({ref},true)}</span></div>
      ${I('launch',18)}`,'lib-home-link');
  });
  return `<section class="home-papers">
    ${head(T('Selected papers','代表论文'),more('publications',T('All publications','全部论文')))}
    ${rows.join('')}
  </section>`;
}




function benchmark(){
 return `<section class="benchmark rs-fact">
  <div><h2>${T('ANCHOR benchmarks','ANCHOR 性能对比')}</h2>
   <div class="bench-choices" role="group" aria-label="${T('Reference design','对比基线')}">
    <span>${T('Baseline','对比基线')}</span>
    <div>${['OutlierCIM','OliVe'].map((s,n)=>`<button type="button" data-baseline="${s}" aria-pressed="${n===0}">${s}</button>`).join('')}</div>
   </div>
  </div><div>
   <div class="bench-results" aria-live="polite" aria-atomic="true">${benchResult('OutlierCIM')}</div>
   <p class="bench-scope">${T('Geometric means over FP4 linear layers in eight OPT and LLaMA models, using a cycle-level simulator calibrated with 28 nm post-layout macro data. Energy efficiency is normalized to 28 nm.','基于 28 nm 宏单元的版图后仿真数据校准周期级模型。图中为八个 OPT 和 LLaMA 模型 FP4 线性层的几何平均值，能效归一化至 28 nm 工艺。')}</p>
  </div>
 </section>`;
}
function benchResult(base){
 const labels=[T('Speedup at 1.0 V','加速比（1.0 V）'),T('Relative energy efficiency at 0.6 V','相对能效（0.6 V）')];
 const gain=base==='OutlierCIM'?['1.62','1.23']:['6.32','5.57'];
 return gain.map((g,i)=>`<div><strong>${g}×</strong><span>${labels[i]}</span></div>`).join('');
}
function wireBenchmark(){
 const root=$('.benchmark');
 if(!root)return;
 const buttons=$$('[data-baseline]',root);
 buttons.forEach(button=>button.onclick=()=>{
  for(const b of buttons)b.setAttribute('aria-pressed',String(b===button));
  $('.bench-results',root).innerHTML=benchResult(button.dataset.baseline);
 });
}

// These views share the site's language, links and editorial data.
const { researchView, projectView, wireResearch } = (() => {
  const filter = { team: '', area: '' };
  const illustrated = new Set(['anchor', 'blin', 'hybrid']);
  const text = value => safe(L(value));
  const project = id => E.projects[id];
  const status = p => ({
    published: T('Published', '已发表'),
    accepted: p.id === 'A1' ? T('Accepted for oral presentation', '已录用 · 口头报告') : T('Accepted', '已录用'),
    submitted: T('Submitted', '已投稿'),
    preparing: T('Manuscript in preparation', '论文撰写中'),
    poster: T('Poster presentation', '海报展示')
  })[p.status];

  function matchedAreas() {
    return E.themes.map((entry, i) => ({
      ...entry,
      index: i + 1,
      projects: entry.projects.filter(id => !filter.team || Pr(id).group === filter.team)
    })).filter(entry => entry.projects.length && (!filter.area || entry.id === filter.area));
  }
  function countLabel(entries) {
    const n = entries.reduce((sum, area) => sum + area.projects.length, 0);
    return T(n + (n === 1 ? ' project' : ' projects'), n + ' 个项目');
  }
  function choice(key, label, all, options) {
    return `<label class="rs-choice">
      <span>${label}</span>
      <span class="rs-select"><select data-rs-filter="${key}" aria-controls="rs-index">
        <option value="">${all}</option>
        ${options.map(([id, name]) => `<option value="${safe(id)}"${filter[key] === id ? ' selected' : ''}>${safe(name)}</option>`).join('')}
      </select>${I('down', 15)}</span>
    </label>`;
  }
  function listing(id) {
    const item = project(id), source = Pr(id);
    return `<li>${P(id, `<span class="rs-name">${text(item.title)}</span>
      <span class="rs-query">${text(item.question)}</span>
      <span class="rs-meta"><span>${safe(groupLabel(source.group))}</span><span>${text(source.date)}</span></span>
      ${I('arrow', 20)}`, 'rs-entry')}</li>`;
  }
  function directory(entries) {
    if (!entries.length) {
      return `<p class="rs-empty">${T('No projects match both filters. Choose a different research area or team.', '这个团队在所选方向下没有项目，请更换研究方向或团队。')}</p>`;
    }
    return entries.map(a => `<section class="rs-area" aria-labelledby="rs-title-${a.id}">
      <div class="rs-about">
        <span class="rs-index" aria-hidden="true">${pad(a.index)}</span>
        <h2 id="rs-title-${a.id}">${text(a.title)}</h2>
        <p>${text(a.summary)}</p>
      </div>
      <ul class="rs-entries">${a.projects.map(listing).join('')}</ul>
    </section>`).join('');
  }
  function researchView() {
    const entries = matchedAreas();
    const teams = Array.from(new Set(projects.map(p => p.group))).map(k => [k, groupLabel(k)]);
    const areas = {
      inference: T('Language model inference', '大模型推理'),
      circuits: T('Mixed-precision SRAM', '混合精度 SRAM'),
      learning: T('On-chip learning', '片上学习与神经形态电路'),
      processors: T('Neural processors', '神经网络处理器')
    };
    return `<div class="w catalogue">
      <div class="rs-lead"><h1>${T('Research', '研究项目')}</h1><p>${text(E.philosophy)}</p></div>
      <div class="rs-bar" role="group" aria-label="${T('Filter research projects', '筛选研究项目')}">
        ${choice('area', T('Research area', '研究方向'), T('All areas', '全部方向'), E.themes.map(a => [a.id, areas[a.id] || L(a.title)]))}
        ${choice('team', T('Team', '研究团队'), T('All teams', '全部团队'), teams)}
        <div class="rs-summary">
          <span role="status" aria-live="polite" aria-atomic="true" data-rs-count>${countLabel(entries)}</span>
          <button type="button" data-rs-reset aria-controls="rs-index"${!filter.team && !filter.area ? ' disabled' : ''}>${T('Show all', '查看全部')}</button>
        </div>
      </div>
      <div id="rs-index">${directory(entries)}</div>
      <div class="rs-end">${more('publications', T('Browse publications', '查看全部论文与专利'))}</div>
    </div>`;
  }

  function plate(id) {
    const c = L(CAP[id]);
    const expand = T('Enlarge figure', '放大示意图');
    return `<figure class="rs-plate">
      <button class="rs-art" type="button" aria-haspopup="dialog" aria-controls="rs-lightbox"
        aria-label="${safe(expand + ' · ' + c.title)}">
        ${fig(id)}
        <span class="rs-enlarge" aria-hidden="true">${I('plus', 16)}${expand}</span>
      </button>
      <figcaption><em>${T('Fig. 1','图一')}</em> ${safe(c.caption)}</figcaption>
    </figure>
    <dialog id="rs-lightbox" class="rs-lightbox" aria-labelledby="rs-img-title" aria-describedby="rs-img-note">
      <div class="rs-viewer">
        <div class="rs-tools">
          <strong id="rs-img-title">${safe(c.title)}</strong>
          <button type="button" data-rs-zoom aria-pressed="false" aria-label="${T('Zoom in', '放大')}">
            ${I('plus', 22)}${I('minus', 22)}
          </button>
          <button type="button" data-rs-close aria-label="${T('Close figure', '关闭示意图')}">${I('close', 22)}</button>
        </div>
        <div class="rs-image" tabindex="0" role="region" aria-label="${safe(c.title)}"></div>
        <p id="rs-img-note">${safe(c.caption)}</p>
      </div>
    </dialog>`;
  }
  function reference(id) {
    const p = Pub(id), meta = B[id];
    const venue = safe([p.short, p.year].filter(Boolean).join(' '));
    const title = safe(zh && p.titleZh ? p.titleZh : p.title);
    const doi = p.status === 'published' && meta && meta.doi && meta.url;
    const link = doi
      ? out(meta.url, `<span>DOI ${safe(meta.doi)}</span>${I('launch', 14)}`, 'rs-doi')
      : p.status === 'published' && p.url
        ? out(p.url, iconLink('launch', T('Publisher', '出版页')), 'rs-doi')
        : '';
    return `<li class="rs-paper">
      <div class="rs-ref"><strong>${venue}</strong><span>${status(p)}</span></div>
      <div><cite>${title}</cite>${link}</div>
    </li>`;
  }
  function sources(item) {
    if (!item.papers.length) return '';
    return `<section class="rs-sources">
      ${head(T('Project papers', '相关论文'), more('publications', T('All publications', '全部论文与专利')))}
      <ul>${item.papers.map(reference).join('')}</ul>
    </section>`;
  }
  function related(item) {
    return `<section class="rs-related">
      ${head(T('Related projects', '相关项目'), more('research', T('Research index', '项目目录')))}
      <ul>${item.related.map(key => {
        const next = project(key);
        return `<li>${P(key, `<span class="rs-name">${text(next.title)}</span>
          <span class="rs-query">${text(next.question)}</span>${I('arrow', 20)}`, 'rs-entry')}</li>`;
      }).join('')}</ul>
    </section>`;
  }
  function projectView(id) {
    const item = project(id), source = Pr(id);
    if (!source || !item) return researchView();
    const area = E.themes.find(a => a.id === item.theme);
    const hasFigure = illustrated.has(id);
    return `<article class="w story">
      <div class="rs-trail">
        ${jump('research', I('arrow', 16) + T('Research', '研究项目'), 'rs-back')}
        <span>${text(area.title)}</span>
      </div>
      <h1>${text(item.title)}</h1>
      <div class="rs-meta"><span>${safe(groupLabel(source.group))}</span><span>${text(source.date)}</span></div>
      <section class="rs-intro${hasFigure ? ' rs-illustrated' : ''}">
        <div class="rs-explain">
          <h2>${text(item.question)}</h2>
          <p>${text(item.approach)}</p>
        </div>
        ${hasFigure ? plate(id) : ''}
      </section>
      <section class="rs-fact">
        <h2>${T('My contribution', '我的贡献')}</h2>
        <p>${text(item.contribution)}</p>
      </section>
      ${id==='anchor'?benchmark():`<section class="rs-fact">
        <h2>${item.papers.length ? T('Results', '研究结果') : T('Current progress', '当前进展')}</h2>
        <p>${text(item.evidence)}</p>
      </section>`}
      ${hasFigure ? `<section class="rs-fact rs-try" data-js-only><h2>${T('Interactive example','交互示例')}</h2><div class="demo-mount" data-demo="${id}"></div></section>` : ''}
      ${sources(item)}
      ${related(item)}
    </article>`;
  }

  function wireResearch() {
    wireBenchmark();
    const root = $('.catalogue');
    if (root) {
      const selects = $$('[data-rs-filter]', root);
      const reset = $('[data-rs-reset]', root);
      const apply = () => {
        const matched = matchedAreas();
        $('#rs-index', root).innerHTML = directory(matched);
        $('[data-rs-count]', root).textContent = countLabel(matched);
        reset.disabled = !(filter.area || filter.team);
      };
      selects.forEach(select => {
        select.onchange = () => {
          filter[select.dataset.rsFilter] = select.value;
          apply();
        };
      });
      reset.onclick = () => {
        selects.forEach(select => { filter[select.dataset.rsFilter] = select.value = ''; });
        apply();
        selects[0].focus({preventScroll: true});
      };
    }

    const dialog = $('.story .rs-lightbox');
    if (!dialog) return;
    const art = $('.story .rs-art');
    const zoom = $('[data-rs-zoom]', dialog);
    const viewport = $('.rs-image', dialog);
    function setZoom(on) {
      viewport.classList.toggle('rs-large', on);
      zoom.setAttribute('aria-pressed', String(on));
      zoom.setAttribute('aria-label', on ? T('Fit figure', '适应窗口') : T('Zoom in', '放大'));
      viewport.scrollTop = viewport.scrollLeft = 0;
    }
    art.onclick = () => {
      if (!viewport.firstElementChild) {
        const image = $('img', art).cloneNode(false);
        image.loading = 'eager';
        viewport.append(image);
      }
      dialog.showModal();
      setZoom(false);
      $('[data-rs-close]', dialog).focus({preventScroll: true});
    };
    zoom.onclick = () => setZoom(!viewport.classList.contains('rs-large'));
    $('[data-rs-close]', dialog).onclick = () => dialog.close();
    dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
    dialog.onclose = () => art.focus({preventScroll: true});
  }
  return { researchView, projectView, wireResearch };
})();



// Small teaching examples. All state lives inside the current project view.
function wireDemo() {
  const root = $('.demo-mount[data-demo]');
  if (!root) return;
  const node = selector => $(selector, root);
  const intro = text => `<div class="exp-intro">${text}</div>`;
  const note = text => `<div class="exp-note">${text}</div>`;
  const results = () => '<div class="exp-pair" aria-hidden="true"><div></div><div></div></div><span class="exp-sr" role="status" aria-atomic="true"></span>';
  function show(left, leftLabel, right, rightLabel, spoken) {
    const [a, b] = $$('.exp-pair > div', root);
    a.innerHTML = `<strong>${left}</strong><small>${leftLabel}</small>`;
    b.innerHTML = `<strong>${right}</strong><small>${rightLabel}</small>`;
    node('.exp-sr').textContent = spoken;
  }

  if (root.dataset.demo === 'anchor') {
    const title = T('Vary the input after subtracting the base anchor.', '调节减去基础锚点后的输入值。');
    const stepButton = (step, glyph, label) =>
      `<button class="exp-step" type="button" data-step="${step}" aria-label="${label}">${glyph}</button>`;
    root.innerHTML = intro(title) + `
      <div class="exp-slide">
        ${stepButton(-1, '−', T('Decrease input by one', '输入减一'))}
        <div class="exp-scale">
          <input type="range" min="8" max="39" step="1" value="29"
                 aria-label="${T('Centered input','减去基础锚点后的输入')}">
          <span class="exp-ticks" aria-hidden="true"><span>8</span><span>16</span><span>32</span><span>39</span></span>
        </div>
        ${stepButton(1, '+', T('Increase input by one', '输入加一'))}
      </div>` + results() + note(T(
        'This integer example uses the nearest of 8, 16 and 32 as the anchor, rounding ties up. The four bits show the residual in two’s complement.',
        '这个整数例子选取最接近输入的 8、16 或 32 作为锚点，距离相同时取较大值。残差用 4 位补码示意。'
      ));
    const slider = node('input[type="range"]');
    const buttons = $$('.exp-step', root);
    const render = () => {
      const x = Number(slider.value);
      // The midpoints 12 and 24 round up. The full range gives −8 ≤ r ≤ 7.
      const a = x < 12 ? 8 : x < 24 ? 16 : 32;
      const r = x - a;
      const signed = r < 0 ? '−' + Math.abs(r) : String(r);
      const bits = (r & 15).toString(2).padStart(4, '0');
      const equation = `${x} = <b>${a}</b> ${r < 0 ? '−' : '+'} ${Math.abs(r)}`;
      const anchor = `${T('Anchor', '锚点')} ${a} = 2<sup>${Math.log2(a)}</sup>`;
      const residual = `${T('Residual', '残差')} ${signed}`;
      buttons[0].disabled = x === 8;
      buttons[1].disabled = x === 39;
      show(equation, anchor, `<span class="exp-binary">${bits}</span>`, residual,
        T(`Input ${x}, anchor ${a}, residual ${r}. Four bits ${bits.split('').join(' ')}.`,
          `输入 ${x}，锚点 ${a}，残差 ${r}。四位补码为 ${bits.split('').join(' ')}。`));
    };
    slider.addEventListener('input', render);
    buttons.forEach(button => button.addEventListener('click', () => {
      slider.value = String(Number(slider.value) + Number(button.dataset.step));
      render();
    }));
    render();
    return;
  }

  if (root.dataset.demo === 'blin') {
    const question = T('Choose the winning neuron to see which weights can update.', '点选获胜神经元，查看哪些权重可以更新。');
    const row = '<span class="exp-word"><i></i><i></i><i></i><i></i></span>';
    const columns = [1, 2, 3, 4].map(n => `
      <label class="exp-col">
        <input type="radio" name="blin-winner" value="${n}" ${n === 2 ? 'checked' : ''}
               aria-label="${T('Neuron', '神经元')} ${n}">
        <span class="exp-stack" aria-hidden="true">
          <span class="exp-neuron">N${n}</span>
          ${row.repeat(4)}
        </span>
      </label>`).join('');
    root.innerHTML = intro(question) +
      `<div role="radiogroup" aria-label="${T('Winning neuron','获胜神经元')}" class="exp-columns">${columns}</div>` +
      results() + note(T(
        'Each strip represents one four-bit weight. The four example rows highlight the selected column. All 512 weights in that column update in parallel.',
        '每个横条代表一个 4 位权重。图中只显示四行，实际更新时，获胜列的 512 个权重并行写入。'
      ));
    const render = () => {
      const n = node('input:checked').value;
      show(`<b>N${n}</b> → 512`, T('Weights in the column', '获胜列的权重数'),
        '1,024 → <b>8</b>', T('Array cycles', '阵列周期数'),
        T(`Neuron ${n} wins. Its 512 four-bit weights update together in eight array cycles instead of 1,024.`,
          `神经元 ${n} 获胜。列中 512 个 4 位权重同时更新，所需阵列周期从 1,024 个降至 8 个。`));
    };
    node('.exp-columns').addEventListener('change', render);
    render();
    return;
  }

  if (root.dataset.demo === 'hybrid') {
    const weights = [16, 8, 4, 2, 1];
    let value = 13;
    const buttons = weights.map(w => `
      <button class="exp-bit" type="button" aria-label="${T(`Bit with value ${w}`,`位权 ${w}`)}">
        <span aria-hidden="true"></span><small aria-hidden="true">${w}</small>
      </button>`).join('');
    root.innerHTML = intro(T('Flip a bit to change the integer and its floating-point form.', '翻转任意一位，比较整数与浮点数的写法。')) +
      `<div class="exp-bits" role="group" aria-label="${T('Binary integer','二进制整数')}">${buttons}</div>` +
      results() + '<div class="exp-note"></div>';
    const bits = $$('.exp-bit', root);
    const render = () => {
      bits.forEach((button, i) => {
        const active = Boolean(value & weights[i]);
        button.setAttribute('aria-pressed', String(active));
        $('span', button).textContent = active ? '1' : '0';
      });
      const binary = value.toString(2);
      const exponent = binary.length - 1;
      const fraction = binary.slice(1) || '0';
      const floating = value === 0 ? '0' : `1.${fraction}<sub>2</sub> × 2<sup>${exponent}</sup>`;
      const magnitude = value === 0
        ? T('Zero has no leading one, so it has no normalized binary form.', '零没有首位 1，无法写成规格化的二进制浮点数。')
        : T('The labels show place values. The exponent counts how far the binary point moves left to sit just after the first 1.',
            '每一位下方的数字是它的位权。将二进制小数点移到第一个 1 之后，向左移动的位数就是指数。');
      node('.exp-note').textContent = magnitude;
      const spoken = value === 0 ? T('All bits are zero. ', '所有位均为零。') + magnitude
        : T(`Decimal ${value}. In binary, one point ${fraction.split('').join(' ')} times two to the power of ${exponent}.`,
            `十进制 ${value}。二进制浮点表示为一点${fraction.split('').join(' ')}，乘以二的 ${exponent} 次方。`);
      show(`<b>${value}</b>`, T('Decimal value', '十进制数值'), floating, T('Floating point', '浮点表示'), spoken);
    };
    bits.forEach((button, i) => button.addEventListener('click', () => {
      value ^= weights[i];
      render();
    }));
    render();
  }
}


function aboutView(){
 const career=[
  [T('PhD research in Tokyo','在东京大学攻读博士学位'),T('Apr 2023 – present','2023.04 至今'),T(`I joined Prof. Ken Takeuchi’s laboratory at the University of Tokyo as a research student in 2023 and started my PhD in April 2024. I study ${P('hybrid','mixed-precision arithmetic')} and ${P('blin','on-chip learning')} in SRAM. Since 2025, I’ve been the principal designer and project lead for a joint development program with TSMC.`,`2023 年，我以研究生身份加入东京大学竹内健教授的实验室，2024 年 4 月进入博士课程。我主要研究 SRAM 中的${P('hybrid','混合精度运算')}和${P('blin','片上学习')}，自 2025 年起担任台积电联合开发项目的负责人及主要设计者。`)],
  [T('Founding MEMARC','发起 MEMARC 独立研究团队'),T('Jun 2025 – present','2025.06 至今'),T(`I founded MEMARC to study language model inference across several levels of hardware design. I set the research agenda, lead circuit and architecture design, and mentor PhD students. Our work ranges from ${P('edram','memory cells')} and ${P('compiler','custom compute-in-memory circuits')} to ${P('anchor','accelerator design')} and ${P('state','algorithms for long contexts')}.`,`我发起并带领 MEMARC，负责选定研究问题、主导电路与架构设计、指导博士生。我们围绕大模型推理，研究从${P('edram','存储单元')}和${P('compiler','定制存内计算电路')}到${P('anchor','加速器设计')}与${P('state','长上下文算法')}之间的取舍。`)],
  [T('A visiting appointment in Shenzhen','在深圳开展访问研究'),T('Oct 2026 – present','2026.10 至今'),T(`I’m a visiting scholar with Prof. Yunming Xiao at The Chinese University of Hong Kong, Shenzhen. At MEMARC I also collaborate with Prof. Hiroyuki Yamauchi at Fukuoka Institute of Technology and Prof. Meng-Fan Chang at National Tsing Hua University.`,`我在香港中文大学（深圳）担任访问学者，与肖蕴明教授合作。MEMARC 的研究也得到福冈工业大学山内宽行教授、国立清华大学张孟凡教授的合作支持。`)],
  [T('Designing SRAM in industry','在产业界设计 SRAM'),T('Sep 2021 – Mar 2023','2021.09 至 2023.03'),T('As a memory design engineer at Sanechips in Shanghai, I worked on custom SRAM IP and memory compilers for TSMC N7, N5, N3B and N3E. I contributed to multiple N5 and N3E tape-outs, from transistor-level design and verification through silicon bring-up and yield analysis.','在上海中兴微电子担任存储器设计工程师期间，我负责台积电 N7、N5、N3B、N3E 工艺的定制 SRAM IP 和存储器编译器开发。参与多次 N5、N3E 流片，工作涵盖晶体管级设计与验证、芯片上电调试及良率分析。')],
 ];
 return `<div class="w about">
  <div class="about-head"><div class="about-photo">${portrait()}</div><div class="about-title"><h1>${pairName()}</h1>${titlePair()}</div>
   <div class="about-intro"><p>${L(E.philosophy)}</p>${emailIcons()}</div>
  </div>
  <section class="about-notes">${head(T('Research and industry','科研与产业经历'))}
   ${career.map(([title,when,desc])=>`<div class="bio-row"><div class="bio-date">${when}</div><div><h3>${title}</h3><p>${desc}</p></div></div>`).join('')}
  </section>
  <section class="about-notes" id="education">${head(T('Education','教育背景'))}
   ${education.map((d,i)=>`<div class="bio-row"><span class="bio-date">${L(d.date)}</span><div><h3>${L(d.school)}</h3><p>${L(d.degree)}</p>${i===1?`<p>${T(`My master’s research with Prof. Meng-Fan Chang focused on ${P('readout','multibit readout circuits')} for SRAM compute-in-memory.`,`硕士期间师从张孟凡教授，研究 SRAM 存内计算的${P('readout','多比特读出电路')}。`)}</p>`:''}${i===0?`<p>${T('Japanese Government (MEXT) Scholarship','日本政府（文部科学省）国费留学生奖学金')}</p>`:''}</div></div>`).join('')}
  </section>
 </div>`;
}


const pathOf=Object.freeze({
 home:'index',research:'research',publications:'publications',experience:'about',
 'project-anchor':'anchor','project-blin':'blin-cim','project-hybrid':'hybrid-sram',
 'project-edram':'gc-edram','project-state':'state-caching','project-compiler':'analog-cim-compiler',
 'project-readout':'multibit-readout','project-transpose':'transposable-sram',
 'project-rnn':'rnn-processor','project-cnn':'cnn-processor','project-random':'random-weights'
});
function pathFor(route,cn=zh){
 if(route==='home')return cn?'zh.html':'index.html';
 if(route==='contact')return '#contact';
 if(route==='education')return pathFor('experience',cn)+'#education';
 if(!Object.hasOwn(pathOf,route))throw new Error('Unknown route '+route);
 return pathOf[route]+(cn?'-zh':'')+'.html';
}
const languageTag=z=>z?'zh-CN':'en';
const ROOT='https://ruhui-liu.github.io/';
const locationFor=(route,z=zh)=>ROOT+((route==='home'&&!z)?'':pathFor(route,z));
function pageFor(route,cn){
 zh=cn;
 const label=route.startsWith('project-')?L(E.projects[route.slice(8)].title):pages()[route];
 const title=(route==='home'?'':label+' · ')+name()+' · '+T('Memory Circuits & AI Hardware','存储器电路与人工智能硬件');
 const descs={
  home:T('Ruhui Liu is a PhD student at the University of Tokyo and founder of MEMARC. Explore memory circuits for language models and on-chip learning through interactive research figures.','刘汝晖，东京大学博士生、MEMARC 发起人兼负责人。通过交互图解了解存储器电路、大语言模型推理和片上学习研究。'),
  experience:T('Meet Ruhui Liu, founder and PI of MEMARC. Research in Tokyo and Shenzhen, SRAM design at Sanechips, and earlier work at National Tsing Hua University.','了解刘汝晖的研究经历与合作，包括东京大学、MEMARC、香港中文大学（深圳）、中兴微电子和国立清华大学。'),
  research:T('Eleven projects across language model inference, mixed-precision SRAM, neuromorphic circuits and neural processors. Filter by research area or team.','按研究方向与团队查找 11 个项目，涵盖大模型推理、混合精度 SRAM、神经形态电路与神经网络处理器。'),
  publications:T('Search Ruhui Liu’s research by title, venue, author or area. Find publisher links, download BibTeX and view manuscripts, presentations and patent information.','检索刘汝晖的论文和专利，按作者、会议、期刊或研究方向找到原文、查看投稿进展、复制引用或下载 BibTeX。')
 };
 const desc=descs[route]||L(E.projects[route.slice(8)].question)+' '+L(E.projects[route.slice(8)].approach);
 const content=route==='home'?homeB():route==='research'?researchView():route==='publications'?libraryView():route==='experience'?aboutView():projectView(route.slice(8));
 const html=`<a href="#main" class="skip">${T('Skip to content','跳至正文')}</a>\n`+nav(route)+`\n<main id="main" tabindex="-1">${content}</main>\n`+footer();
 const person={'@type':'Person','@id':ROOT+'#ruhui-liu',name:profile.name,alternateName:profile.nameZh,url:ROOT,image:ROOT+'assets/portrait.jpg',sameAs:[profile.github,profile.aminer],affiliation:[{'@type':'Organization',name:'The University of Tokyo'},{'@type':'Organization',name:'MEMARC'}],knowsAbout:['Memory circuits','Computing in memory','Efficient inference','Neuromorphic computing']};
 const structured={'@context':'https://schema.org','@type':['experience','home'].includes(route)?'ProfilePage':route.startsWith('project-')?'TechArticle':'CollectionPage',name:title,url:locationFor(route),description:desc,inLanguage:languageTag(zh)};
 if(['experience','home'].includes(route))structured.mainEntity=person;
 else {structured.author=person;if(route.startsWith('project-')){structured.headline=label;structured.citation=E.projects[route.slice(8)].papers.map(id=>B[id]?.url).filter(Boolean)}}
 if(route==='publications'){
  structured.mainEntity={'@type':'ItemList',itemListElement:Object.values(B).map((p,i)=>({'@type':'ListItem',position:i+1,item:{'@type':'ScholarlyArticle',headline:p.title,identifier:'doi:'+p.doi,url:p.url,datePublished:p.date||String(p.year),author:p.authors.map(name=>({'@type':'Person',name}))}}))};
 }
 return {title,desc,html,structured};
}

function wirePlate(){
 const buttons=$$('button[data-layer]'),fig=buttons[0]?.closest('figure');
 if(!fig)return;
 const detail=$('.plate-note',fig);
 const items=[
  [T('Conceptual floorplan','平面布局示意图'),T('Select a region to explore.','点选功能区查看原理。')],
  [T('Memory array','存储阵列'),T('Each column holds a neuron’s incoming weights.','一列可存放一个神经元的全部输入权重。'),'blin','BLIN-CiM'],
  [T('Compute logic','计算逻辑'),T('A narrow datapath works on residuals.','窄位宽数据通路负责计算残差。'),'anchor','ANCHOR'],
  [T('Interconnect','互连'),T('Where the data sits determines how far it travels.','数据放在哪里，决定了它需要搬多远。'),'state',T('State caching','状态缓存')]
 ];
 let locked='';
 function show(n){
  fig.dataset.view=n;
  if(!detail)return;
  const [title,message,id,link]=items[Number(n)||0];
  detail.innerHTML=n?`<span>${message}</span>${P(id,iconLink('arrow',link,13))}`:`<span>${title} <b>·</b> ${message}</span>`;
  detail.classList.toggle('active',!!n);
 }
 function select(n){
  locked=locked===n?'':n;
  buttons.forEach(x=>x.setAttribute('aria-pressed',String(locked===x.dataset.layer)));
  show(locked);
 }
 for(const b of buttons){
  b.onclick=()=>select(b.dataset.layer);
  b.onpointerenter=e=>{if(e.pointerType==='mouse'&&!locked)show(b.dataset.layer)};
  b.onpointerleave=()=>{if(!locked)show('')};
  b.onfocus=()=>{if(!locked&&b.matches(':focus-visible'))show(b.dataset.layer)};
  b.onblur=()=>{if(!locked)show('')};
 }
 for(const g of $$('[data-region]',fig)){
  g.onclick=()=>select(g.dataset.region);
  g.onpointerenter=e=>{if(e.pointerType==='mouse'&&!locked)show(g.dataset.region)};
  g.onpointerleave=()=>{if(!locked)show('')};
 }
 fig.addEventListener('keydown',e=>{if(e.key==='Escape'&&locked)select(locked)});
 show('');
}


function closeMenu(){
 const toggle=$('#menu-trigger');
 if(!toggle)return;
 toggle.setAttribute('aria-expanded','false');toggle.innerHTML=I('menu',23);
 $('#site-nav').classList.remove('open');
}
function compatibleURL(){
 const hash=location.hash.slice(1);
 const route=document.body.dataset.page;
 let target=route,fragment=hash;
 if(Object.hasOwn(pathOf,hash)){target=hash;fragment=''}
 if(hash==='intro'){target='home';fragment=''}
 if(hash==='education')target='experience';
 if(hash.startsWith('paper-'))target='publications';
 let cn=zh;
 const params=new URLSearchParams(location.search);
 if(['en','zh'].includes(params.get('lang'))){
  cn=params.get('lang')==='zh';params.delete('lang');
 }else if(location.pathname.endsWith('/')){
  try{cn=localStorage.getItem('ruhui-language')==='zh'}catch{}
 }
 if(cn!==zh||target!==route){
  const next=new URL(pathFor(target,cn),location.href);
  next.hash=fragment;next.search=params.toString();
  location.replace(next);return true;
 }
 return false;
}
function wireSite(){
 if(compatibleURL())return;
 const route=document.body.dataset.page;
 document.body.classList.add('enhanced');
 const language=$('[data-lang]');
 const supportsURL=location.protocol==='https:'||location.protocol==='http:';
 const query=new URLSearchParams(location.search);
 const setURL=(pairs)=>{
  const url=new URL(location.href);
  for(const [key,value] of Object.entries(pairs)){
   if(value&&value!=='all')url.searchParams.set(key,value);
   else url.searchParams.delete(key);
  }
  const other=new URL(pathFor(route,!zh),location.href);
  other.search=url.search;other.searchParams.delete('lang');
  language.href=other.href;
  if(supportsURL){try{history.replaceState(null,'',url)}catch{}}
 };
 language.addEventListener('click',ev=>{
  if(ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey)return;
  try{localStorage.setItem('ruhui-language',T('zh','en'))}catch{}
 });
 if(route==='research'){
  wireResearch();
  const list=$$('.rs-select select');
  const sync=()=>setURL(Object.fromEntries(list.map(s=>[s.dataset.rsFilter,s.value])));
  for(const el of list){
   const next=query.get(el.dataset.rsFilter);
   if(next&&Array.from(el.options).some(o=>o.value===next)){
    el.value=next;el.dispatchEvent(new Event('change'));
   }
   el.addEventListener('change',sync);
  }
  $('[data-rs-reset]').addEventListener('click',sync);
  sync();
 }
 if(route.startsWith('project-')){wireResearch();wireDemo()}
 if(route==='home')wirePlate();
 if(route==='publications'){
  wireLibrary();
  const field=$('.lib-search input');
  const sync=()=>setURL({q:libraryState.query,kind:libraryState.kind,year:libraryState.year,topic:libraryState.topic});
  for(const el of $$('[data-lib-filter]')){
   const value=query.get(el.dataset.libFilter);
   if(value&&Array.from(el.options).some(o=>o.value===value)){
    el.value=value;el.dispatchEvent(new Event('change'));
   }
   el.addEventListener('change',sync);
  }
  if(query.has('q')){field.value=query.get('q').slice(0,240);field.dispatchEvent(new Event('input'))}
  field.addEventListener('input',e=>{if(!e.isComposing)sync()});
  field.addEventListener('compositionend',sync);
  $('.library').addEventListener('click',e=>{if(e.target.closest('[data-lib-kind],[data-lib-reset]'))sync()});
  sync();
 }
 document.addEventListener('click',e=>{
  if(e.target.closest('[data-top]')){window.scrollTo(0,0);$('.logotype').focus({preventScroll:true});return}
  if(e.target.closest('#menu-trigger')){
   const b=$('#menu-trigger'),open=$('#site-nav').classList.toggle('open');b.setAttribute('aria-expanded',String(open));b.innerHTML=I(open?'close':'menu',23);return;
  }
  if($('#site-nav')?.classList.contains('open')&&!e.target.closest('nav'))closeMenu();
 });
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#site-nav')?.classList.contains('open')){closeMenu();$('#menu-trigger').focus()}});
 document.addEventListener('focusin',e=>{if(!e.target.closest('.mast')&&$('#site-nav').classList.contains('open'))closeMenu()});
 const media=matchMedia('(min-width:821px)');
 media.addEventListener?.('change',closeMenu);
 addEventListener('hashchange',compatibleURL);
}
if(typeof document!=='undefined')wireSite();
else if(typeof module!=='undefined')module.exports={pathOf,pathFor,locationFor,pageFor,languageTag,safe,emblem};

})(globalThis);
