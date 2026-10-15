/* No build step or third-party runtime is required. */
(() => {
  'use strict';
  const data = window.CV_DATA;
  const profile = data.profile;
  let language = 'en';
  try { language = localStorage.getItem('ruhui-language') === 'zh' ? 'zh' : 'en'; } catch (_) { /* Browser storage may be unavailable. */ }
  const labels = {
    en: {
      nav: ['Research','Publications','Experience','Education','Contact'],
      research:'Research', publications:'Publications', experience:'Experience', education:'Education',contact:'Contact',
      eyebrow:'Memory circuits · Compute-in-memory · AI hardware',
      role:'Ph.D. Student, The University of Tokyo', lab:'Takeuchi Laboratory · Tokyo, Japan',
      intro:'I design <strong>memory circuits and compute-in-memory systems</strong> for energy-efficient AI. My research connects custom SRAM design with hardware for large language models and neuromorphic computing.',
      bio:'I am a Ph.D. student advised by Prof. <strong>Ken Takeuchi</strong>. Previously, I was a Memory Design Engineer at Sanechips and received my M.S. from National Tsing Hua University, advised by Prof. <strong>Meng-Fan (Marvin) Chang</strong>.',
      cvEn:'CV · English',cvZh:'CV · 中文',email:'Email', scholar:'AMiner',location:'Tokyo, Japan',
      notes:['8 years','of IC design experience','Academia + industry','Circuit to system'],
      researchNote:'From custom memory circuits to AI acceleration.',
      directions:[['Full-custom & semi-custom IC design','Memory and peripheral circuits, custom SRAM IP, memory compiler development, and compute-in-memory macros.'],['AI hardware design','Accelerator and system architectures for large language models, together with neuromorphic circuits and brain-inspired computing.']],
      projects:'Current & recent projects',projectLabels:['LLM acceleration','LLM acceleration','Neuromorphic computing','Mixed-precision computing'],
      collaboration:'Independent LLM research in collaboration with Prof. <strong>Hiroyuki Yamauchi</strong> (Fukuoka Institute of Technology), Prof. <strong>Meng-Fan (Marvin) Chang</strong> (National Tsing Hua University), and Prof. <strong>Yunming Xiao</strong> (The Chinese University of Hong Kong, Shenzhen).',
      earlier:'Earlier research · SRAM CIM, RNNs & CNNs',
      pubNote:'Published work and manuscripts, with status shown explicitly.',
      conferenceCount:'Conference papers',journalCount:'Journal papers',firstSummary:'4 × ISSCC · 5 × JSSC · 1 × VLSI · 1 × DAC',secondSummary:'Plus 1 poster and 2 manuscripts under review / submitted',
      filters:[['all','All'],['journal','Journals'],['conference','Conferences'],['submitted','Manuscripts'],['poster','Poster']],
      search:'Search titles, authors, or venues',results:(n)=>`${n} ${n===1?'record':'records'} · newest first`,none:'No matching publications. Try a different title or venue.',
      searchPaper:'Find publication ↗',submitted:'Submitted',review:'Under review',poster:'Poster',
      cofirst:'* Equal contribution (ISSCC 2021, C5). Author abbreviations follow the CV. Chinese titles are translations; the original English titles are retained.',
      patent:'Patent', patentTitle:'Transpose memory unit, memory array structure, and computing method for multi-bit CNN-based computing-in-memory applications',
      patentAuthors:'Meng-Fan Chang, Jian-Wei Su, Yen-Chi Chou, Ru-Hui Liu · Fourth inventor',patentLink:'US11392820B2 · Granted July 19, 2022 ↗',
      workTitle:'Sanechips Technology Co., Ltd.',workRole:'Memory Design Engineer · ZTE Microelectronics · Shanghai, China',workDate:'Sep 2021 – Mar 2023',
      workBullets:['Developed custom SRAM IP and SRAM compilers in TSMC N7, N5, N3B, and N3E FinFET processes.','Participated in multiple N5 and N3E tape-outs, spanning transistor-level design, simulation, layout, and physical / logical verification.','Designed SRAM and register-file macros, self-timed logic, and sense amplifiers; contributed to test structures, silicon bring-up, yield analysis, and low-voltage operation.'],
      academicTitle:'Takeuchi Laboratory, The University of Tokyo',academicRole:'Research Student / Ph.D. Student · Tokyo, Japan',academicDate:'Apr 2023 – Present',academicBody:'Memory and SRAM-based CIM circuit research for AI acceleration. Principal designer and project lead for a TSMC joint development program since 2025.',
      nthTitle:'Intelligent Memory Design Lab, National Tsing Hua University',nthRole:'M.S. Research · Hsinchu, Taiwan',nthDate:'Sep 2018 – Jul 2021',nthBody:'SRAM CIM architectures and peripheral circuits, TSMC joint development, and collaborative 28-nm / 65-nm processor tape-outs.',
      skillsTitle:'Design practice',skills:'Full-custom and semi-custom IC flows; Cadence Virtuoso, Synopsys Custom Compiler, and circuit simulation / verification tools from Cadence, Synopsys, and Siemens EDA.',
      languagesTitle:'Programming & languages',languages:'C, C++, Python, Verilog, MATLAB. Chinese (native), English (upper-intermediate), Japanese (JLPT N1).',
      scholarship:'Also selected for the CSC–Japanese Government doctoral scholarship cooperation program in February 2023. Funding is provided by Japan.',
      contactTitle:'Let’s connect.',contactBody:'For research discussions, academic collaboration, or opportunities in memory circuits and AI hardware.',contactAside:'Based in Tokyo, Japan.\nMemory circuits · CIM · AI hardware.',footer:'Academic profile',updated:'Updated October 2026',back:'Back to top ↑'
    },
    zh: {
      nav:['研究方向','论文发表','科研与工作','教育经历','联系'],research:'研究方向',publications:'论文发表',experience:'科研与工作',education:'教育经历',contact:'联系',
      eyebrow:'存储器电路 · 存内计算 · 人工智能硬件',role:'东京大学 · 电气工程与信息系统博士在读',lab:'竹内实验室 · 日本东京',
      intro:'研究<strong>存储器电路与存内计算系统</strong>，面向高能效人工智能计算，连接定制 SRAM 电路设计、大语言模型加速硬件与神经形态计算。',
      bio:'目前在东京大学师从<strong>竹内健（Ken Takeuchi）教授</strong>攻读博士。此前任中兴微电子存储器设计工程师，硕士毕业于国立清华大学，师从<strong>张孟凡（Meng-Fan / Marvin Chang）教授</strong>。',
      cvEn:'英文简历',cvZh:'中文简历',email:'电子邮箱',scholar:'AMiner 学术主页',location:'日本东京',notes:['8 年','集成电路设计经验','学术研究 + 产业实践','从电路到系统'],
      researchNote:'从定制存储器电路到人工智能加速系统。',
      directions:[['定制与半定制集成电路设计','存储器及外围电路设计、定制 SRAM IP、存储器 compiler 开发，以及存内计算电路与宏单元设计。'],['面向人工智能的硬件设计','面向大语言模型的加速器与系统架构，以及神经形态电路、仿生计算加速器与系统设计。']],
      projects:'进行中与近期研究项目',projectLabels:['大语言模型加速','大语言模型加速','神经形态计算','混合精度计算'],
      collaboration:'独立 LLM 项目合作对象包括<strong>福冈工业大学山内宽行教授</strong>、<strong>国立清华大学张孟凡教授</strong>及<strong>香港中文大学（深圳）肖蕴明助理教授</strong>。',earlier:'早期研究 · SRAM 存内计算、RNN 与 CNN',
      pubNote:'区分已发表论文、海报展示与投稿中稿件。',conferenceCount:'已发表会议论文',journalCount:'已发表期刊论文',firstSummary:'4 篇 ISSCC · 5 篇 JSSC · 1 篇 VLSI · 1 篇 DAC',secondSummary:'另有 1 项海报展示与 2 篇投稿中 / 审稿中论文',
      filters:[['all','全部'],['journal','期刊论文'],['conference','会议论文'],['submitted','投稿中'],['poster','海报']],search:'搜索论文标题、作者或会议 / 期刊',results:(n)=>`${n} 条记录 · 按年份降序`,none:'未找到匹配论文，请尝试其他关键词。',searchPaper:'检索论文 ↗',submitted:'已投稿',review:'审稿中',poster:'海报展示',
      cofirst:'* 共同第一作者（ISSCC 2021，C5）。作者缩写沿用 CV。中文标题为译名，同时保留正式英文标题。',patent:'专利',
      patentTitle:'用于多比特卷积神经网络存内计算的转置存储器单元、转置存储器阵列结构及其计算方法',patentAuthors:'Meng-Fan Chang、Jian-Wei Su、Yen-Chi Chou、Ru-Hui Liu · 第四发明人',patentLink:'US11392820B2 · 2022 年 7 月 19 日授权 ↗',
      workTitle:'中兴微电子',workRole:'存储器设计工程师 · 中国上海',workDate:'2021.09 – 2023.03',workBullets:['负责定制 SRAM IP 与 SRAM compiler 开发，涉及 TSMC N7、N5、N3B、N3E 先进 FinFET 工艺。','参与多次 N5 与 N3E 流片，涵盖晶体管级电路设计、仿真、版图实现及物理与逻辑验证。','设计 SRAM 与寄存器文件宏单元、自定时逻辑和灵敏放大器；参与测试结构、芯片上电调试、良率分析及低电压工作验证。'],
      academicTitle:'东京大学竹内实验室',academicRole:'研究生 / 博士生 · 日本东京',academicDate:'2023.04 – 至今',academicBody:'主导面向人工智能加速的存储器与 SRAM 存内计算电路研究。自 2025 年起担任 TSMC 联合开发计划的主要设计者与项目负责人。',
      nthTitle:'国立清华大学智能存储器设计实验室（iMDL）',nthRole:'硕士研究 · 台湾新竹',nthDate:'2018.09 – 2021.07',nthBody:'研究 SRAM 存内计算架构与外围电路，参与 TSMC 联合开发计划，以及采用 28-nm 和 65-nm CMOS 工艺的合作处理器流片项目。',
      skillsTitle:'设计实践',skills:'熟悉定制与半定制 IC 设计全流程；使用 Cadence Virtuoso、Synopsys Custom Compiler，以及 Cadence、Synopsys 和 Siemens EDA 的电路仿真与验证工具。',languagesTitle:'编程与语言',languages:'C、C++、Python、Verilog、MATLAB。中文（母语）、英语（中高级）、日语（已通过 JLPT N1）。',scholarship:'2023 年 2 月获国家留学基金委国家公派留学资格（日本政府博士生奖学金合作项目，资助由日方提供）。',
      contactTitle:'欢迎联系。',contactBody:'欢迎就存储器电路、存内计算和人工智能硬件开展学术交流、研究合作与工作机会沟通。',contactAside:'现居日本东京。\n存储器电路 · 存内计算 · 人工智能硬件。',footer:'个人学术主页',updated:'更新于 2026 年 10 月',back:'返回顶部 ↑'
    }
  };
  const escape = value => String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const text = value => typeof value === 'object' ? value[language] : value;
  const heading = (number,key,extra='') => `<div class="section-heading"><h2 id="${key}-title"><span class="section-number">${number}</span>${labels[language][key]}</h2>${extra?`<p class="section-note">${extra}</p>`:''}</div>`;
  const external = (href,label,cls='') => `<a href="${escape(href)}" class="${cls}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  const authors = value => escape(value).replace(/(Ru-Hui Liu|R\. Liu)/g,'<strong>$1</strong>');
  let filter='all';
  let query='';

  function renderPublications() {
    const t=labels[language];
    const records=data.publications.filter(p=> (filter==='all'||filter===p.category&&p.status!=='poster'||filter==='poster'&&p.status==='poster') && `${p.title} ${p.titleZh} ${p.authors} ${p.venue} ${p.short} ${p.year}`.toLowerCase().includes(query.toLowerCase())).sort((a,b)=>b.year-a.year);
    document.getElementById('results-info').textContent=t.results(records.length);
    document.getElementById('publication-list').innerHTML=records.length?records.map(p=>{
      const status=p.status==='submitted'?t.submitted:p.status==='under-review'?t.review:p.status==='poster'?t.poster:'';
      const mainTitle=language==='zh'&&p.titleZh?p.titleZh:p.title;
      const venueMarkup=['ISSCC','JSSC','VLSI','DAC'].includes(p.short)?`<strong><em>${escape(p.venue)}</em></strong>`:`<em>${escape(p.venue)}</em>`;
      return `<li class="publication"><div class="pub-year">${p.year}<span class="pub-id">[${p.id}]</span></div><article><h3>${escape(mainTitle)}</h3>${language==='zh'&&p.titleZh?`<p class="translated-title" lang="en">${escape(p.title)}</p>`:''}<p class="authors">${authors(p.authors)}</p><p class="venue">${venueMarkup}${p.details?`, ${escape(p.details)}`:''}</p><div class="pub-bottom">${status?`<span class="tag ${p.category==='submitted'?'status-pending':''}">${status}</span>`:''}${p.status==='published'||p.status==='poster'?external('https://scholar.google.com/scholar?q='+encodeURIComponent('"'+p.title+'"'),t.searchPaper):''}</div></article></li>`;
    }).join(''):`<li class="no-results">${t.none}</li>`;
  }

  function render() {
    const t=labels[language];
    document.documentElement.lang=language==='zh'?'zh-CN':'en';
    document.title=language==='zh'?'刘汝晖 | 存储器电路与人工智能硬件':'Ruhui Liu | Memory Circuits & AI Hardware';
    document.querySelectorAll('[data-language]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.language===language)));
    document.getElementById('navigation').innerHTML=['research','publications','experience','education','contact'].map((id,i)=>`<a href="#${id}">${t.nav[i]}</a>`).join('');
    document.getElementById('home').innerHTML=`<div class="hero-copy"><p class="eyebrow"><span class="status-dot"></span>${t.eyebrow}</p><h1 id="hero-title">${language==='en'?profile.name:profile.nameZh}<span class="chinese-name">${language==='en'?profile.nameZh:profile.name}</span></h1><p class="role">${t.role}<br><span>${t.lab}</span></p><p class="hero-intro">${t.intro}</p><p class="hero-intro">${t.bio}</p><div class="hero-links"><a class="button-link primary" href="${profile.cvEn}" target="_blank" rel="noopener">${t.cvEn}<span aria-hidden="true">↗</span></a><a class="button-link" href="${profile.cvZh}" target="_blank" rel="noopener">${t.cvZh}<span aria-hidden="true">↗</span></a><a class="text-link" href="mailto:${profile.email}">${t.email} ↗</a>${external(profile.aminer,t.scholar+' ↗','text-link')}${profile.github?external(profile.github,'GitHub ↗','text-link'):''}</div><div class="hero-notes"><span><strong>${t.notes[0]}</strong> ${t.notes[1]}</span><span>${t.notes[2]}</span><span>${t.notes[3]}</span></div></div><figure class="portrait-wrap"><img src="assets/portrait.jpg" alt="${escape(profile.name)}" width="413" height="531" fetchpriority="high"><figcaption><span>${language==='en'?'TOKYO, JAPAN':'日本 · 东京'}</span><span>35° N / 139° E</span></figcaption></figure>`;
    // These four projects are intentionally summarized; no manuscript or design files are hosted.
    const shortDescriptions={
      en:[
        ['Co-design of a dual-rail hierarchical floating-point quantizer and a CIM accelerator for LLM inference. Combines kernel–residual decomposition, quantization-error compensation, and coordinated asymmetric datapaths.','Scheme and initial OPT-6.7B / Llama2-7B evaluation completed. DAC 2027 submission planned.'],
        ['Leading a research team and mentoring Ph.D. students in energy-efficient CIM macro development and its integration with AI accelerators and systems.','In progress. Tape-out planned for January 2027; ISSCC 2028 submission planned, not yet submitted.'],
        ['Principal architecture and circuit designer for a TSMC 22-nm joint development project supporting SNN inference and winner-triggered learning.','512 × 512 synapses; 0.66 / 0.95 fJ/SOP at 2 / 4 bits in post-layout simulation. ISCAS 2027 manuscript submitted.'],
        ['Developed a hybrid-domain SRAM CIM architecture for mixed-precision floating-point and integer computation, fabricated in ROHM 180-nm CMOS.','16-kb, 128-channel macro. First-author SSDM 2025 paper; extended IEICE manuscript under review.']
      ],
      zh:[
        ['主导面向 LLM 推理的双轨分层浮点量化器与 CIM 加速器架构协同设计，结合核—残差分解、量化误差补偿及非对称数据通路协同调度。','已完成量化方案及 OPT-6.7B、Llama2-7B 初步评估；计划投稿 DAC 2027。'],
        ['带领团队并指导博士生开展高能效存内计算宏单元研发，以及与人工智能加速器和系统的协同设计。','项目进行中；计划于 2027 年 1 月流片，计划投稿 ISSCC 2028，尚未投稿。'],
        ['担任 TSMC 22-nm 联合开发项目主要架构与电路设计者，支持 SNN 推理与赢家触发学习。','512 × 512 突触；2 / 4-bit 后仿真推理能耗为 0.66 / 0.95 fJ/SOP；已投稿 ISCAS 2027。'],
        ['开发面向混合精度浮点与整数运算的混合域 SRAM 存内计算架构，采用 ROHM 180-nm CMOS 工艺流片。','16-kb、128 通道宏单元；第一作者论文发表于 SSDM 2025，扩展期刊稿件正在 IEICE 审稿中。']
      ]
    };
    document.getElementById('research').innerHTML=heading('01','research',t.researchNote)+`<div class="directions">${t.directions.map(d=>`<div class="direction"><h3>${d[0]}</h3><p>${d[1]}</p></div>`).join('')}</div><p class="subheading">${t.projects}</p><div class="projects">${data.projects.slice(0,4).map((p,i)=>`<article class="project"><div class="project-meta"><span class="project-label">${t.projectLabels[i]}</span>${escape(text(p.date))}</div><div><h3>${escape(text(p.title))}</h3><p>${shortDescriptions[language][i][0]}</p><p class="outcome">${shortDescriptions[language][i][1]}</p></div></article>`).join('')}</div><p class="collaboration">${t.collaboration}</p><details class="earlier-projects"><summary>${t.earlier}</summary><ul>${data.projects.slice(4).map(p=>`<li><strong>${escape(text(p.title))}</strong> · ${escape(text(p.date))}<br>${p.items[language].map(escape).join(' ')}</li>`).join('')}</ul></details>`;
    document.getElementById('publications').innerHTML=heading('02','publications',t.pubNote)+`<div class="publication-summary"><div><span class="value">8</span><span class="label">${t.conferenceCount}</span></div><div><span class="value">6</span><span class="label">${t.journalCount}</span></div><div class="summary-detail">${t.firstSummary}<br>${t.secondSummary}</div></div><div class="publication-tools"><div class="filters" role="group" aria-label="${language==='en'?'Publication type':'论文类型'}">${t.filters.map(([id,title])=>`<button class="filter" type="button" data-filter="${id}" aria-pressed="${filter===id}">${title}</button>`).join('')}</div><label class="search-wrap"><span aria-hidden="true">⌕</span><span class="visually-hidden">${t.search}</span><input id="publication-search" type="search" placeholder="${t.search}" value="${escape(query)}" autocomplete="off"></label></div><p class="results-info" id="results-info" role="status" aria-live="polite"></p><ol class="publication-list" id="publication-list"></ol><p class="publication-footnote">${t.cofirst}</p><div class="patent"><div class="pub-year">2022<span class="pub-id">${t.patent}</span></div><div><h3>${t.patentTitle}</h3><p>${t.patentAuthors}</p>${external('https://patents.google.com/patent/US11392820B2/en',t.patentLink)}</div></div>`;
    document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{filter=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));renderPublications();}));
    document.getElementById('publication-search').addEventListener('input',event=>{query=event.target.value;renderPublications();});
    renderPublications();
    const timeline=(date,title,role,body)=>`<article class="timeline-row"><div class="timeline-date">${date}</div><div><h3>${title}</h3><p class="timeline-role">${role}</p>${body}</div></article>`;
    document.getElementById('experience').innerHTML=heading('03','experience')+timeline(t.academicDate,t.academicTitle,t.academicRole,`<p>${t.academicBody}</p>`)+timeline(t.workDate,t.workTitle,t.workRole,`<ul>${t.workBullets.map(s=>`<li>${s}</li>`).join('')}</ul>`)+timeline(t.nthDate,t.nthTitle,t.nthRole,`<p>${t.nthBody}</p>`)+`<div class="skill-grid"><div><h3>${t.skillsTitle}</h3><p>${t.skills}</p></div><div><h3>${t.languagesTitle}</h3><p>${t.languages}</p></div></div>`;
    document.getElementById('education').innerHTML=heading('04','education')+data.education.map((e,i)=>timeline(text(e.date),text(e.school),text(e.degree),e.details[language].map(s=>`<p>${escape(s)}</p>`).join('')+(i===0?`<p class="scholarship-note">${t.scholarship}</p>`:''))).join('');
    document.getElementById('contact').innerHTML=`<div class="contact-section"><div><p class="eyebrow" id="contact-title">05 / ${t.contact}</p><h2>${t.contactTitle}</h2><p>${t.contactBody}</p><a class="contact-email" href="mailto:${profile.email}">${profile.email} <span aria-hidden="true">↗</span></a></div><div class="contact-aside">${t.contactAside.split('\n').map(escape).join('<br>')}</div></div>`;
    document.getElementById('footer').innerHTML=`<span>© ${new Date().getFullYear()} Ruhui Liu · ${t.footer}</span><span>${t.updated} · <a href="#home">${t.back}</a></span>`;
  }
  document.querySelectorAll('[data-language]').forEach(button=>button.addEventListener('click',()=>{language=button.dataset.language;try{localStorage.setItem('ruhui-language',language);}catch(_){}render();}));
  render();
})();
