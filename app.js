'use strict';
(function profileSite(){

  const {profile,projects,publications:papers,education}=window.CV_DATA;
  const {chip,thumb}=window.Illustrations;
  const $=s=>document.querySelector(s);
  const $$=s=>Array.from(document.querySelectorAll(s));
  const safe=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  const icons={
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
  const icon=(id,size=18)=>`<svg aria-hidden="true" focusable="false" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[id]}</svg>`;
  const external=(url,html,cls='')=>`<a class="${cls}" href="${safe(url)}" target="_blank" rel="noopener noreferrer">${html}</a>`;
  const dialog=$('#detail'), params=new URLSearchParams(location.search);
  let lang=params.get('lang');
  if(!['zh','en'].includes(lang)){
    try { lang=localStorage.getItem('ruhui-language'); }catch{}
  }
  let zh=lang==='zh';
  const t=(en,cn)=>zh?cn:en;
  const loc=x=>x[zh?'zh':'en'];
  const project=id=>projects.find(p=>p.id===id), paper=id=>papers.find(p=>p.id===id);
  let filter='all', search='', expanded=false, allProjects=false, activeGroup='all', observer, timer;
  const pubStatus=k=>({
    published:t('Published','已发表'),poster:t('Poster','海报'),accepted:t('Accepted · Oral','已录用 · 口头报告'),
    preparing:t('In preparation','准备中'),submitted:t('Submitted','已投稿')
  })[k];
  const groupName=id=>({all:t('All','全部'),memarc:'MEMARC',utokyo:t('The University of Tokyo','东京大学'),nthu:t('National Tsing Hua University','国立清华大学')})[id];
  const cvLinks=()=>`${external(profile.cvEn,`English CV ${icon('launch',15)}`)}${external(profile.cvZh,`中文简历 ${icon('launch',15)}`)}`;
  function header(){
    const nav={home:t('About','简介'),research:t('Research','研究项目'),publications:t('Publications','论文与专利'),experience:t('Experience','个人经历'),contact:t('Contact','联系')};
    $('#header').innerHTML=`<div class="wrap bar">
      <a href="#home" class="brand"><img alt="" src="assets/favicon.svg?v=20261217" width="34" height="34">Ruhui Liu</a>
      <nav id="nav" aria-label="${t('Navigation','页面导航')}">${Object.entries(nav).map(([id,label])=>`<a href="#${id}">${label}</a>`).join('')}</nav>
      <div class="bar-end"><button type="button" id="language" lang="${t('zh-CN','en')}">${icon('globe',17)}${t('中文','English')}</button>
      <button type="button" id="menu" aria-label="${t('Menu','菜单')}" aria-expanded="false" aria-controls="nav">${icon('menu',22)}</button></div></div>`;
    $('#intro').innerHTML=`<div class="profile">
      <div class="kicker">${t('Memory circuits & AI hardware','存储器电路与人工智能硬件')}</div>
      <h1 id="name">${t('Ruhui Liu','刘汝晖')} <span lang="${t('zh-CN','en')}">${t('刘汝晖','Ruhui Liu')}</span></h1>
      <div class="affiliation"><img alt="${t('Portrait of Ruhui Liu','刘汝晖近照')}" src="assets/portrait.jpg" width="62" height="62">
      <div>${t('Ph.D. Student at <strong>The University of Tokyo</strong>','<strong>东京大学</strong>电气工程与信息系统博士在读')}<br>${t('Founder &amp; Principal Investigator of <strong>MEMARC</strong>','<strong>MEMARC</strong> 独立研究团队发起人兼负责人（PI）')}</div></div>
      <p>${t('I design memory circuits and compute-in-memory accelerators for efficient language model inference and neuromorphic computing.','我的研究聚焦存储器电路与存内计算加速器设计，面向高能效大语言模型推理和神经形态计算。')}</p>
      <div class="actions"><div class="cv">
        <button type="button" id="cv-trigger" class="primary" aria-expanded="false" aria-controls="cv-versions">${icon('download',17)}${t('Download CV','下载简历')}${icon('down',14)}</button>
        <div hidden id="cv-versions">${cvLinks()}</div></div>
        <a href="mailto:${profile.email}">${icon('mail')}${t('Email','邮件')}</a>
        ${external(profile.github,icon('github')+'GitHub')}
        ${external(profile.aminer,'AMiner '+icon('launch',14))}
      </div></div>
      <div class="visual">${chip(zh)}</div>`;
  }
  function research(){
    const featured=['anchor','blin','edram'];
    $('#research').innerHTML=`<div class="section-head">
      <h2 id="research-title">${t('Featured research','精选研究')}</h2>
      <button class="text-link" type="button" id="show-projects" aria-expanded="${allProjects}" aria-controls="catalog">${t('All projects','全部项目')} ${icon('arrow',19)}</button></div>
      <div class="features">${featured.map((id,i)=>{
        const p=project(id);
        const tags=[t('DAC 2027 · Submitted','DAC 2027 · 已投稿'),t('ISCAS 2027 · Oral','ISCAS 2027 · 口头报告'),t('MEMARC · Ongoing','MEMARC · 进行中')];
        return `<a class="feature ${id}" href="#project-${id}">
        <div class="pic">${thumb(id)}</div>
        <div class="feature-body"><div class="tag">${tags[i]}</div><h3>${p.label} ${icon('launch',20)}</h3><p>${safe(loc(p.caption))}</p></div>
        </a>`;
      }).join('')}</div><div id="catalog" ${allProjects?'':'hidden'}></div>`;
    catalog();
  }
  function catalog(){
    $('#catalog').innerHTML=`<div class="section-head"><h3>${t('Research projects','研究项目')} <span class="count">${projects.length}</span></h3>
      <button class="iconbtn" id="close-projects" aria-label="${t('Close project list','收起项目列表')}">${icon('close')}</button></div>
      <div class="tabs" aria-label="${t('Research group','研究团队')}">${['all','memarc','utokyo','nthu'].map(k=>`<button data-group="${k}" aria-pressed="${activeGroup===k}">${groupName(k)}</button>`).join('')}</div>
      ${projects.filter(p=>activeGroup==='all'||p.group===activeGroup).map(p=>`<a class="project-row" href="#project-${p.id}"><span class="sub">${safe(loc(p.date))}</span><strong>${safe(loc(p.title))}</strong><span class="sub">${groupName(p.group)}</span>${icon('launch',18)}</a>`).join('')}`;
  }
  function compare(base='OutlierCIM'){
    const gains=base==='OutlierCIM'?['1.62','1.23']:['6.32','5.57'];
    return `<div class="compare-head"><strong>${t('Compared with','对比基线')}</strong><div class="tabs">${['OutlierCIM','OliVe'].map(b=>`<button data-baseline="${b}" aria-pressed="${base===b}">${b}</button>`).join('')}</div></div>
    <div class="gains" aria-live="polite"><div><b>${gains[0]}×</b>${t('Speedup at 1.0 V','加速比（1.0 V）')}</div><div><b>${gains[1]}×</b>${t('Energy efficiency at 0.6 V','相对能效（0.6 V）')}</div></div>
    <small>${t('Geometric means over eight models. Energy efficiency normalized to 28 nm.','八个模型的几何平均值，能效归一化至 28 nm 工艺。')}</small>`;
  }
  function showProject(p){
    dialog.innerHTML=`<div class="sheet"><div class="section-head"><span class="tag">${groupName(p.group)}</span><button id="close-detail" class="iconbtn" aria-label="${t('Close','关闭')}" autofocus>${icon('close',20)}</button></div>
    <h2 id="dialog-title">${safe(loc(p.title))}</h2><div class="sub">${safe(loc(p.date))}</div>
    ${loc(p.items).map(s=>`<p>${safe(s)}</p>`).join('')}
    ${p.id==='anchor'?`<div id="compare">${compare()}</div>`:''}
    ${p.papers.length?`<h3>${t('Related work','相关论文')}</h3>`:''}
    ${p.papers.map(id=>{
      const q=paper(id);
      return `<div class="related"><div class="tag">${q.short} ${q.year||''} · ${pubStatus(q.status)}</div>${q.url?external(q.url,safe(q.title)+' '+icon('launch',13)):safe(q.title)}</div>`;
    }).join('')}</div>`;
    if(!dialog.open)dialog.showModal();
    dialog.scrollTop=0;
  }


  function library(){
    const filters=[['all',t('All','全部')],['conference',t('Conferences','会议')],['journal',t('Journals','期刊')],['submitted',t('Manuscripts','稿件')],['poster',t('Poster','海报')]];
    $('#publications').innerHTML=`<div class="section-head"><h2 id="publications-title">${t('Publications','论文与专利')}</h2>
      <label class="search">${icon('search',19)}<input type="search" id="query" aria-label="${t('Search publications','检索论文')}" placeholder="${t('Title, venue, author or year','题名、会议期刊、作者或年份')}" value="${safe(search)}"></label></div>
      <div class="filterline"><div class="tabs">${filters.map(([key,label])=>`<button data-filter="${key}" aria-pressed="${key===filter}">${label}</button>`).join('')}</div><span id="hits" class="sub" role="status"></span></div>
      <div id="records"></div><div id="more"></div>
      <aside class="patent"><div class="tag">${t('US Patent','美国专利')}</div><div>${external('https://patents.google.com/patent/US11392820B2/en',t('Transpose memory unit, memory array structure, and computing method for multi-bit CNN-based computing-in-memory applications','用于多比特卷积神经网络存内计算的转置存储器单元、存储阵列结构及计算方法')+' '+icon('launch',15))}
        <p>Meng-Fan Chang, Jian-Wei Su, Yen-Chi Chou, <strong>Ru-Hui Liu</strong></p>
        <small>US11392820B2 · ${t('Granted July 19, 2022','2022 年 7 月 19 日授权')}</small></div></aside>`;
    listPapers();
  }
  const venue=q=>q.status==='preparing'?t('Target: ','拟投 ')+q.venue:q.venue;
  function citation(q){
    return `${q.authors}, “${q.title},” ${q.venue}${q.year&&!q.details?.includes(String(q.year))?', '+q.year:''}${q.details?', '+q.details.replace(/\.$/,''):''}${q.status==='published'||q.status==='poster'?'':' ('+({preparing:'in preparation',submitted:'submitted',accepted:'accepted for oral presentation'})[q.status]+')'}.${q.url?' '+q.url:''}`;
  }
  function listPapers(){
    $$('#publications [data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter)));
    const words=search.toLowerCase().trim().split(/\s+/);
    const hits=papers.filter(p=>{
      const type=p.status==='poster'?'poster':p.category;
      const haystack=[p.title,p.titleZh,p.authors,p.venue,p.year,p.short,p.status,pubStatus(p.status),p.correspondingAuthor?'通讯作者 corresponding':'',profile.name,profile.nameZh].join(' ').toLowerCase();
      return (type===filter||filter==='all')&&words.every(word=>haystack.includes(word));
    });
    const visible=expanded||search.trim()||filter!=='all'?hits:hits.slice(0,6);
    $('#hits').textContent=t(`${visible.length} of ${hits.length} records`,`显示 ${visible.length} / ${hits.length} 条`);
    $('#records').innerHTML=visible.map(p=>{
      const title=safe(zh?p.titleZh:p.title);
      const name=safe(p.authors).replace(/(R\. Liu|Ru-Hui Liu)/g,'<strong>$1</strong>');
      const authorNote=p.correspondingAuthor?t('Corresponding author','通讯作者'):p.authors.startsWith('R. Liu,')?t('First author','第一作者'):'';
      const link=p.project?`<a href="#project-${p.project}">${t('Project','项目')} ${icon('arrow',14)}</a>`:'';
      return `<article class="record" id="paper-${p.id}">
        <div class="journal"><strong>${p.short}</strong><span>${p.year||t('Target venue','拟投期刊')}</span></div>
        <div class="paper"><div class="state ${p.status}">${pubStatus(p.status)}${authorNote?' · '+authorNote:''}</div>
        <h3>${p.url?external(p.url,title+' '+icon('launch',14)):title}</h3>${zh?`<p lang="en" class="original">${safe(p.title)}</p>`:''}
        <p>${name}${p.equal?` <small>${t('(* Equal contribution)','（* 共同第一作者）')}</small>`:''}</p>
        <p class="venue">${safe(venue(p))}${p.details?' · '+safe(p.details):''}</p></div>
        <div class="paper-buttons">${link}
        ${p.url?external(p.url,t('Paper','原文')+' '+icon('launch',14)):''}
        <button data-copy="${p.id}" type="button" aria-label="${safe(t('Copy reference for ','复制条目信息 ')+p.title)}">${icon('copy',15)}${t('Copy citation','复制引用')}</button></div>
      </article>`;
    }).join('')||`<div class="no-match">${t('No matching records.','未找到匹配的记录。')} <button class="text-link" data-reset>${t('Clear filters','重置检索')}</button></div>`;
    $('#more').innerHTML=(!search.trim()&&filter==='all')?`<button id="more-papers" type="button" aria-expanded="${expanded}">${expanded?t('Show fewer','收起列表'):t('Show all '+papers.length+' records','查看全部 '+papers.length+' 条记录')} ${icon(expanded?'minus':'plus',16)}</button>`:'';
  }
  function track(title,period,role,desc){
    return `<div class="track"><div class="sub">${safe(period)}</div><div><h3>${safe(title)}</h3><div class="role">${safe(role)}</div>${desc.map(p=>`<p>${safe(p)}</p>`).join('')}</div></div>`;
  }
  function background(){
    const roles=[
      [t('The Chinese University of Hong Kong, Shenzhen','香港中文大学（深圳）'),t('Oct 2026 – Present','2026.10 – 至今'),t('Visiting Scholar','访问学者'),[t('Hosted by Prof. Yunming Xiao.','合作导师为肖蕴明助理教授。')]],
      [t('MEMARC Independent Research Team','MEMARC 独立研究团队'),t('Jun 2025 – Present','2025.06 – 至今'),t('Founder and Principal Investigator','团队发起人兼负责人（PI）'),[
        t('I set research priorities, lead circuit and architecture design, and mentor Ph.D. students. Our work spans SRAM, eDRAM and CCT memory cells, custom CIM circuits and accelerator design for language models.','制定研究方向，主导电路与架构设计，指导博士生。团队聚焦大模型推理，研究逻辑工艺下的 SRAM、eDRAM 和 CCT 存储单元、定制存算电路以及加速器和算法优化。'),
        t('I collaborate with Prof. Hiroyuki Yamauchi at Fukuoka Institute of Technology, Prof. Meng-Fan Chang at National Tsing Hua University and Prof. Yunming Xiao at CUHK-Shenzhen.','与福冈工业大学山内宽行教授、国立清华大学张孟凡教授及香港中文大学（深圳）肖蕴明助理教授合作。')]],
      [t('Takeuchi Laboratory, The University of Tokyo','东京大学竹内实验室'),t('Apr 2023 – Present','2023.04 – 至今'),t('Research Student / Ph.D. Student','研究生、博士生'),[t('I design memory circuits for language models and spiking neural networks. Since 2025 I have led a joint development project with TSMC as principal designer.','研究面向大语言模型和脉冲神经网络的存储器电路。自 2025 年起担任台积电联合开发计划的项目负责人及主要设计者。')]],
      [t('Sanechips Technology · Shanghai','中兴微电子 · 中国上海'),t('Sep 2021 – Mar 2023','2021.09 – 2023.03'),t('Memory Design Engineer','存储器设计工程师'),[t('Developed custom SRAM IP and memory compilers in TSMC N7, N5, N3B and N3E. Contributed to multiple N5 and N3E tape-outs, from transistor-level design and verification to silicon bring-up and yield analysis.','负责台积电 N7、N5、N3B、N3E 工艺的定制 SRAM IP 和存储器编译器开发。参与多次 N5 和 N3E 流片，涵盖晶体管级设计、仿真、版图与验证、芯片上电调试和良率分析。')]],
      [t('Intelligent Memory Design Laboratory, National Tsing Hua University','国立清华大学智能存储器设计实验室'),t('Sep 2018 – Jul 2021','2018.09 – 2021.07'),t('M.S. Research','硕士研究'),[t('Designed readout and peripheral circuits for SRAM CIM macros and contributed to 28-nm and 65-nm chip tape-outs.','研究 SRAM 存内计算架构，设计多比特读出和外围电路，参与 28 nm 和 65 nm 芯片流片。')]]
    ];
    $('#experience').innerHTML=`<div><h2 id="experience-title">${t('Experience','科研与工作经历')}</h2><div class="practice">
      <strong>${t('8 years in IC design','8 年集成电路设计经验')}</strong>
      <p>${t('Full-custom and semi-custom design, SRAM IP and memory compilers. My research interests also include ReRAM, MRAM and PCRAM circuits.','从事定制与半定制集成电路设计、SRAM IP 和存储器编译器开发。也关注 ReRAM、MRAM 和 PCRAM 等新型存储器电路。')}</p>
      <details><summary>${t('Tools & languages','设计工具与语言')}</summary>
      <p>Cadence Virtuoso, Synopsys Custom Compiler, Siemens EDA</p><p>C, C++, Python, Verilog, MATLAB</p><p>${t('Mandarin (native), English (upper-intermediate), Japanese (JLPT N1)','中文（母语）、英语（中高级）、日语（JLPT N1）')}</p></details></div></div><div class="timeline">${roles.map(a=>track(...a)).join('')}</div>`;
    $('#education').innerHTML=`<h2 id="education-title">${t('Education','教育经历')}</h2><div class="timeline">${education.map((q,i)=>{
      const details=loc(q.details).slice();
      if(!i)details.push(t('Selected through the CSC–Japanese Government scholarship cooperation program, funded by Japan.','通过国家留学基金委与日本政府的博士生奖学金合作项目选拔，资助由日方提供。'));
      return track(loc(q.school),loc(q.date),loc(q.degree),details);
    }).join('')}</div>`;
    $('#contact').innerHTML=`<div class="wrap"><div class="contact-main">
      <div><div class="kicker">${t('Contact','联系方式')}</div>
      <a class="address" href="mailto:${profile.email}">${profile.email} ${icon('launch',25)}</a><div class="where">${icon('pin',16)} ${t('Tokyo, Japan','日本东京')}</div></div>
      <div class="linkgrid">${external(profile.github,'GitHub '+icon('launch',15))}${external(profile.aminer,'AMiner '+icon('launch',15))}${cvLinks()}</div>
      </div><div class="credits"><span>© 2026 Ruhui Liu</span><span>${t('Updated December 2026','更新于 2026 年 12 月')}</span><a href="#home">${t('Back to top','回到顶部')}${icon('up',15)}</a></div></div>`;
  }


  function menu(el,on){
    el.setAttribute('aria-expanded',String(on));
    if(el.id==='menu')$('#nav').classList.toggle('open',on);
    else $('#cv-versions').hidden=!on;
  }
  function toggleProjects(open){
    allProjects=open;
    $('#catalog').hidden=!open;
    $('#show-projects').setAttribute('aria-expanded',String(open));
    if(open){
      $('#catalog').scrollIntoView({block:'start'});
      $('#close-projects').focus({preventScroll:true});
    }else{
      $('#show-projects').focus({preventScroll:true});
      $('#research').scrollIntoView();
    }
  }
  function render(){
    const locale=zh?'zh-CN':'en';
    document.documentElement.lang=locale;
    document.title=t('Ruhui Liu · Memory Circuits & AI Hardware','刘汝晖 · 存储器电路与人工智能硬件');
    header();research();library();background();
    if(observer)observer.disconnect();
    observer=new IntersectionObserver(highlight,{rootMargin:'-16% 0px -64% 0px'});
    $$('main>section,footer').forEach(el=>observer.observe(el));
    highlight();
  }
  function highlight(){
    let current='home';
    for(const b of $$('#nav a')){
      if($(b.hash).getBoundingClientRect().top<=Math.max(130,innerHeight*.33))current=b.hash.slice(1);
    }
    if(window.scrollY+innerHeight>=document.documentElement.scrollHeight-5) current='contact';
    for(const b of $$('#nav a')){
      if(b.hash==='#'+current)b.setAttribute('aria-current','location');
      else b.removeAttribute('aria-current');
    }
  }
  async function copyRef(id){
    const c=citation(paper(id));
    try{
      await navigator.clipboard.writeText(c);
      const toast=$('#toast');
      toast.textContent=t('Citation copied','已复制引用');toast.classList.add('visible');
      clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('visible'),2000);
    } catch {
      const x=document.createElement('textarea');
      x.value=c;x.className='citation';x.readOnly=true;
      const el=$('#paper-'+id);
      el.querySelector('.citation')?.remove();el.appendChild(x);x.focus();x.select();
    }
  }
  function syncDetail(){
    const target=project(location.hash.replace(/^#project-/,''));
    if(target)showProject(target);
    else if(dialog.open)dialog.close();
  }
  function closeDetail(){
    if(history.state?.panel){history.back();return;}
    history.replaceState(null,'',location.pathname+location.search+'#research');
    dialog.close();$('#research').scrollIntoView();
  }
  document.addEventListener('click',e=>{
    const button=e.target.closest('button,a');
    if(!e.target.closest('.cv')||button?.tagName==='A')menu($('#cv-trigger'),false);
    if(!e.target.closest('#menu'))menu($('#menu'),false);
    if(!button)return;
    const id=button.id,d=button.dataset;
    if(id==='menu'||id==='cv-trigger')menu(button,button.getAttribute('aria-expanded')!=='true');
    if(id==='language'){
      const at=$('#nav [aria-current]')?.hash;
      zh=!zh;$('#toast').classList.remove('visible');
      try{localStorage.setItem('ruhui-language',zh?'zh':'en');}catch{}
      const u=new URL(location.href);u.searchParams.set('lang',zh?'zh':'en');
      history.replaceState(null,'',u);render();$('#language').focus({preventScroll:true});
      if(at&&at!=='#home')$(at).scrollIntoView({behavior:'instant'});
    }
    if(id==='show-projects')toggleProjects(!allProjects);
    if(id==='close-projects')toggleProjects(false);
    if(d.group){
      activeGroup=d.group;catalog();$(`[data-group="${activeGroup}"]`).focus({preventScroll:true});
    }
    if(button.hash?.startsWith('#project-')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){
      e.preventDefault();
      history.pushState({panel:true},'',button.hash);syncDetail();
    }
    if(id==='close-detail')closeDetail();
    if(d.baseline){
      $('#compare').innerHTML=compare(d.baseline);$(`[data-baseline="${d.baseline}"]`).focus({preventScroll:true});
    }
    if(d.copy)copyRef(d.copy);
    if(d.filter||'reset' in d){
      filter=d.filter||'all';expanded=false;
      if('reset' in d){search='';$('#query').value='';$('#query').focus();}
      listPapers();
    }
    if(id==='more-papers'){
      expanded=!expanded;listPapers();
      if(!expanded)$('#publications').scrollIntoView();
      else $('#records article:nth-child(7)')?.scrollIntoView({block:'nearest'});
    }
  });
  document.addEventListener('input',e=>{
    if(e.target.id==='query'){search=e.target.value;listPapers();}
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){
      if(!$('#cv-versions').hidden)$('#cv-trigger').focus();
      if($('#nav').classList.contains('open'))$('#menu').focus();
      menu($('#menu'),false);menu($('#cv-trigger'),false);
    }
  });
  document.addEventListener('focusin',e=>{
    if(!e.target.closest('.cv'))menu($('#cv-trigger'),false);
    if(!e.target.closest('.bar'))menu($('#menu'),false);
  });
  dialog.addEventListener('cancel',e=>{e.preventDefault();closeDetail();});
  dialog.addEventListener('click',e=>{if(e.target===dialog)closeDetail();});
  window.addEventListener('hashchange',syncDetail);
  let ticking=false;
  window.addEventListener('scroll',()=>{
    if(!ticking)requestAnimationFrame(()=>{highlight();ticking=false;});
    ticking=true;
  },{passive:true});
  render();syncDetail();
  if(['#intro','#research','#publications','#experience','#education','#contact'].includes(location.hash))$(location.hash).scrollIntoView({behavior:'instant'});

})();

