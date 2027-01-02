/* 一.chat · tech 页渲染逻辑 + 看板娘引擎（依赖 tech-data.js 定义的 D）*/
/* ===================== 渲染 ===================== */
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
function tableHTML(rows){
  let h='<table class="geo-table">';
  rows.forEach(function(r,ri){
    h+='<tr>'+r.map(function(c){return (ri===0?'<th>':'<td>')+esc(c)+(ri===0?'</th>':'</td>');}).join('')+'</tr>';
  });
  return h+'</table>';
}
function renderSidebar(t){
  const items = t.navLinks || t.nav.map(function(label,i){return {label:label,href:'#s'+(i===0?'intro':'sec'+i)};});
  const nav = items.map(function(it,i){return '<li><a href="'+it.href+'"><span class="n">'+String(i).padStart(2,'0')+'</span>'+esc(it.label)+'</a></li>';}).join('');
    return ''
    +'<div class="name">'+esc(t.sidebar.name)+'</div>'
    +'<div class="role">'+esc(t.sidebar.role)+'</div>'
    +'<div class="sbio">'+esc(t.sidebar.bio)+'</div>'
    +'<a class="sbcta" href="#sservice"><span class="sbcta-dot"></span>'+esc(t.sidebar.cta||'')+'</a>'
    +'<ul class="sbnav" id="sbnavList">'+nav+'</ul>'
    +'<div class="verlinks"><a href="/">首页</a><a class="on" href="/tech.html">技术版</a><a href="/leisure.html">休闲版</a></div>'
    +'<div class="sbtools"><button class="langbtn" id="langBtn">中文 / EN</button></div>'
    +'<div class="sbsocial">'
      +'<a href="https://github.com/Leo-Li638" target="_blank" rel="noopener">GitHub</a>'
      +'<a href="https://blog.csdn.net/2401_84773010" target="_blank" rel="noopener">CSDN</a>'
      +'<a href="https://juejin.cn/user/2926255661660986" target="_blank" rel="noopener">掘金</a>'
      +'<a href="mailto:Tao638@outlook.com">Email</a>'
    +'</div>';
}
function renderContent(t){
  const L = D; // alias
  let html = '';
  // hero
  html += '<section class="hero reveal" id="sintro">'
    +'<h1>'+t.hero.h1+'</h1>'
    +'<div class="slogan"><span id="typed"></span><span class="cursor"></span></div>'
    +'<div class="quote">'+esc(t.hero.quote)+'</div>'
    +'<div class="role">'+esc(t.hero.role)+'</div>'
    +'<div class="meta">'+t.hero.meta.map(function(m){return '<span>'+esc(m)+'</span>';}).join('')+'</div>'
    +'<div class="hero-cta">'
      +'<a class="hbtn" href="#sservice">'+(t.hero.cta?esc(t.hero.cta[0]):'查看服务与报价')+'</a>'
      +'<a class="hbtn ghost" href="#ssec9">'+(t.hero.cta?esc(t.hero.cta[1]):'微信 / 邮箱咨询')+'</a>'
    +'</div>'
    +'<a class="scroll-hint" href="#sservice" aria-label="scroll down">⌄</a>'
  +'</section>';
  // 接单服务
  html += '<section class="sec reveal" id="sservice"><h2 class="sec-title"><span class="n">01</span>'+esc(t.svc.title)+'</h2>'
    +'<p class="svc-intro">'+esc(t.svc.intro)+'</p><div class="svc-grid">'
    + t.svc.items.map(function(s){return '<div class="svc-card"><div class="svc-ico">'+s.ico+'</div><h3>'+esc(s.name)+'</h3><p>'+esc(s.desc)+'</p><div class="svc-foot"><span class="svc-price">'+esc(s.price)+'</span><span class="svc-time">'+esc(s.time)+'</span></div></div>';}).join('')
    +'</div><div class="svc-more">'+(t.htmlLang==='en'?'Want the detailed list?':'需要更细的说明？')+'<a href="services.html">'+(t.htmlLang==='en'?'See full services & price list →':'查看完整服务与报价单 →')+'</a></div></section>';
  // 价格与流程
  html += '<section class="sec reveal" id="sprice"><h2 class="sec-title"><span class="n">02</span>'+esc(t.price.title)+'</h2><div class="card" style="margin-top:0;"><p class="svc-intro">'+esc(t.price.intro)+'</p>'
    + tableHTML(t.price.rows)
    +'<div class="svc-steps">'+t.price.steps.map(function(s,i){return '<div class="svc-step"><i>'+String(i+1)+'</i><b>'+esc(s[0])+'</b><p>'+esc(s[1])+'</p></div>';}).join('')+'</div>'
    +'<div class="svc-cols"><div class="svc-box"><h4>✅ '+(t.htmlLang==='en'?'What I promise':'我的承诺')+'</h4><ul>'+t.price.promise.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul></div>'
    +'<div class="svc-box"><h4>🚫 '+(t.htmlLang==='en'?'What I do not take':'这些单我不接')+'</h4><ul class="svc-nos">'+t.price.nos.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul></div></div></div></section>';
  // 信任背书
  html += '<section class="sec reveal" id="sproof"><h2 class="sec-title"><span class="n">03</span>'+esc(t.proof.title)+'</h2><div class="card" style="margin-top:0;"><p class="svc-intro">'+esc(t.proof.intro)+'</p><div class="proof-grid">'
    + t.proof.items.map(function(p){return '<div class="proof-card"><h3>'+esc(p.h)+'</h3><p>'+esc(p.p)+'</p><a href="'+p.url+'"'+(p.url.indexOf('http')===0?' target="_blank" rel="noopener"':'')+'>'+esc(p.label)+' →</a></div>';}).join('')
    +'</div><div class="proof-note">'+esc(t.proof.note)+'</div></div></section>';
  // stats
  html += '<section class="stats reveal" id="sstats"><div class="grid">';
  t.stats.items.forEach(function(it){
    const b = it.txt ? esc(it.txt) : '<span class="cnt" data-to="'+it.to+'" data-suffix="'+esc(it.suf)+'">0</span>';
    html += '<div class="stat'+(it.g?' g':'')+(it.y?' y':'')+'"><b>'+b+'</b><i>'+esc(it.i)+'</i></div>';
  });
  html += '</div><div class="cap">'+esc(t.stats.cap)+'</div></section>';
  // lab
  html += '<section class="sec reveal" id="ssec2"><h2 class="sec-title"><span class="n">04</span>'+esc(t.lab.title)+'</h2>'
    +'<div class="card"><p style="color:var(--sub);font-size:14.5px;">'+esc(t.lab.desc)+'</p>'
    +'<div class="feats">'+t.lab.feats.map(function(f){return '<div class="feat"><div class="no">'+esc(f.n)+'</div><h3>'+esc(f.h)+'</h3><p>'+esc(f.p)+'</p></div>';}).join('')
    +'</div>'+tableHTML(t.lab.table)+'<div class="updated">'+esc(t.lab.updated)+'</div></div></section>';
  // about + skills
  html += '<section class="card about reveal" id="ssec1"><h2>'+esc(t.nav[1])+'</h2><p>'+esc(t.about)+'</p></section>';
  html += '<section class="card reveal"><h2>'+ (t.htmlLang==='en'?'Tech Stack & Skills':'李玉涛的技术栈与技能方向') +'</h2><div class="tags">'+t.skills.map(function(s){return '<span class="tag">'+esc(s)+'</span>';}).join('')+'</div></section>';
  // projects
  html += '<section class="sec reveal" id="ssec3"><h2 class="sec-title"><span class="n">05</span>'+esc(t.projects.title)+'</h2><div class="card" style="margin-top:0;"><div class="projects">';
  const projectPages=['smartclass.html','orderboss.html','liaoyuanhuo.html'];
  t.projects.items.forEach(function(p,i){
    const link = p.url?(' href="'+p.url+'" target="_blank" rel="noopener"'):((i<projectPages.length)?' href="'+projectPages[i]+'"':'');
    html += '<a class="proj"'+link+'><div class="proj-cover '+p.cls+(p.img?' has-img':'')+'"'+(p.img?' style="background-image:linear-gradient(180deg,rgba(4,16,26,.10) 35%,rgba(4,16,26,.84)),url('+p.img+')"':'')+'><span class="pico">'+p.ico+'</span>'+esc(p.name)+'</div>'
      +'<div class="proj-body"><div class="kind">'+esc(p.kind)+'</div><p>'+esc(p.p)+'</p>'+(p.url?'<div class="pgo">'+(t.htmlLang==='en'?'View on GitHub →':'在 GitHub 查看 →')+'</div>':(i<projectPages.length?'<div class="pgo">查看项目详情 →</div>':''))+'</div></a>';
  });
  html += '</div></div></section>';
  // posts
  html += '<section class="sec reveal" id="ssec4"><h2 class="sec-title"><span class="n">06</span>'+esc(t.posts.title)+'</h2><div class="card" style="margin-top:0;">';
  html += '<div class="posts-bar" id="postsBar"></div>';
  html += '<div class="posts" id="postsGrid"></div>';
  html += '<button class="posts-more" id="postsMore" type="button">加载更多文章</button>';
  html += '</div></section>';
  // timeline
  html += '<section class="sec reveal" id="ssec5"><h2 class="sec-title"><span class="n">07</span>'+esc(t.timeline.title)+'</h2><div class="card" style="margin-top:0;"><div class="tl">';
  t.timeline.items.forEach(function(it){html += '<div class="tl-item"><div class="t">'+esc(it[0])+'</div><p>'+esc(it[1])+'</p></div>';});
  html += '</div></div></section>';
  // contact
  html += '<section class="card contact reveal" id="ssec9"><h2>'+esc(t.contact.title)+'</h2><ul>';
  t.contact.items.forEach(function(c){html += '<li>'+esc(c[0])+'<a href="'+c[1]+'">'+esc(c[2])+'</a>'+(c[1].indexOf('mailto:')===0?' <button class="copybtn" type="button" data-copy="'+esc(c[1].slice(7))+'">复制</button>':'')+'</li>';});
  html += '</ul>'
    +(window.SITE_DATA?'<p class="city-line">'+esc(window.SITE_DATA.cityLine(t.htmlLang==='en'?'en':'zh'))+'</p>':'')
    +(window.SITE_DATA&&window.SITE_DATA.campusHTML?'<p class="campus-line">'+window.SITE_DATA.campusHTML(t.htmlLang==='en'?'en':'zh')+'</p>':'')
    +(t.contact.note?'<p class="contact-note">'+esc(t.contact.note)+'</p>':'')
    +'<div class="contact-cta">'
      +'<a class="hbtn" href="tel:13360637585">'+(t.htmlLang==='en'?'Call / WeChat 13360637585':'微信 / 电话 13360637585')+'</a>'
      +'<a class="hbtn ghost" href="mailto:Tao638@outlook.com?subject='+encodeURIComponent('接单咨询：')+'">'+(t.htmlLang==='en'?'Email me':'邮件咨询')+'</a>'
      +'<a class="hbtn ghost" href="services.html">'+(t.htmlLang==='en'?'Services & pricing':'查看服务与报价')+'</a>'
    +'</div></section>';
  // def
  html += '<section class="sec reveal" id="ssec6"><h2 class="sec-title"><span class="n">08</span>'+esc(t.def.title)+'</h2><div class="card" style="margin-top:0;"><p>'+esc(t.def.desc)+'</p><ul>'+t.def.list.map(function(li){return '<li>'+li+'</li>';}).join('')+'</ul>'+tableHTML(t.def.table)+'<div class="updated">'+esc(t.def.updated)+'</div></div></section>';
  // compare
  html += '<section class="card reveal"><h2>'+esc(t.compare.title)+'</h2>'+t.compare.tables.map(tableHTML).join('')+'</section>';
  // run
  html += '<section class="card reveal"><h2>'+esc(t.run.title)+'</h2><ol class="geo-steps">'+t.run.steps.map(function(s){return '<li>'+s+'</li>';}).join('')+'</ol></section>';
  // toolbox
  html += '<section class="sec reveal" id="ssec7"><h2 class="sec-title"><span class="n">09</span>'+esc(t.toolbox.title)+'</h2><div class="card" style="margin-top:0;"><p style="color:var(--sub);font-size:14px;">'+esc(t.toolbox.intro)+'</p>';
  t.toolbox.groups.forEach(function(g){
    const hasRec = g.rows[0].length===4;
    let hh = '<h3 style="font-size:15px;margin-top:14px;color:var(--grass);">'+esc(g.h)+'</h3><table class="geo-table"><tr>';
    hh += hasRec?'<th>Name</th><th>What it does</th><th>Rating</th><th>Cost</th>':'<th>Site</th><th>What it does</th><th>Rating</th>';
    hh += '</tr>';
    g.rows.forEach(function(r){ hh += '<tr>'+r.map(function(c){return '<td>'+esc(c)+'</td>';}).join('')+'</tr>'; });
    hh += '</table>';
    html += hh;
  });
  html += '<h3 style="font-size:15px;margin-top:14px;color:var(--grass);">下载避坑提示</h3><ul class="geo-steps">'+t.toolbox.tips.map(function(tp){return '<li>'+esc(tp)+'</li>';}).join('')+'</ul><div class="updated">'+esc(t.toolbox.updated)+'</div></div></section>';
  // faq
  html += '<section class="sec reveal" id="ssec8"><h2 class="sec-title"><span class="n">10</span>'+esc(t.faq.title)+'</h2><div class="card" style="margin-top:0;"><div class="geo-faq">';
  t.faq.items.forEach(function(q){html += '<details open><summary>'+esc(q[0])+'</summary><p>'+esc(q[1])+'</p></details>';});
  html += '</div></div></section>';
  // interact
  html += '<section class="card reveal" id="interact"><h2>'+esc(t.interact.title)+'</h2><p style="color:var(--sub);font-size:14.5px;">'+esc(t.interact.desc)+'</p>'
    +'<div class="interact-row">'
      +'<a class="ibtn ibtn-like" href="https://github.com/Leo-Li638/personal-homepage" target="_blank" rel="noopener"><span class="ibtn-icon">👍</span><span class="ibtn-main"><b>'+esc(t.interact.star)+'</b><i id="star-count">'+esc(t.interact.starSub)+'</i></span></a>'
      +'<a class="ibtn" href="https://github.com/Leo-Li638/personal-homepage/issues/new" target="_blank" rel="noopener"><span class="ibtn-icon">💬</span><span class="ibtn-main"><b>'+esc(t.interact.feedback)+'</b><i>'+esc(t.interact.feedbackSub)+'</i></span></a>'
      +'<a class="ibtn" href="mailto:Tao638@outlook.com?subject='+encodeURIComponent('关于一.chat的反馈建议')+'"><span class="ibtn-icon">✉️</span><span class="ibtn-main"><b>'+esc(t.interact.mail)+'</b><i>'+esc(t.interact.mailSub)+'</i></span></a>'
    +'</div>'
    +'</section>';
  // footer
  html += '<footer><div>'+esc(t.footer.copy)+'</div>'
    +(t.footer.status?'<div class="fsvc">'+esc(t.footer.status)+'</div>':'')
    +'<div class="fsoc">'
    +'<a href="https://github.com/Leo-Li638" target="_blank" rel="noopener">GitHub</a>'
    +'<a href="https://blog.csdn.net/2401_84773010" target="_blank" rel="noopener">CSDN</a>'
    +'<a href="https://juejin.cn/user/2926255661660986" target="_blank" rel="noopener">掘金</a>'
    +'<a href="mailto:Tao638@outlook.com">Email</a>'
    +'</div><div class="fver"><a href="/">首页</a><a href="/tech.html">技术主页</a><a href="/leisure.html">休闲主页</a><a href="/services.html">接单服务</a></div><div id="alive-wrap" style="margin-top:4px;font-size:12.5px;color:var(--grass);">🐳 '+ (t.htmlLang==='en'?'Survived':'很努力地存活了') +' <b id="alive-txt">--</b>'+ (t.htmlLang==='en'?' and counting':'') +'</div><div id="busuanzi-wrap" style="margin-top:4px;font-size:12.5px;color:var(--grass);">👁 '+ (t.htmlLang==='en'?'Total visits':'本站总访问量') +' <span id="busuanzi_value_site_pv">--</span> · 🧑‍💻 '+ (t.htmlLang==='en'?'Served':'已服务') +' <span id="busuanzi_value_site_uv">--</span> '+ (t.htmlLang==='en'?'visitors':'位访客') +'</div>'
    +'<div style="margin-top:4px;font-size:12px;">'+esc(t.footer.bg)+'</div></footer>';
  return html;
}

/* ===================== 初始化 & 交互 ===================== */
(function(){
  document.body.classList.add('js');
  const sidebarEl = document.getElementById('sidebar');
  const contentEl = document.getElementById('content');
  let io = null;

  function getLang(){ return lsGet('lang') || (navigator.language && navigator.language.toLowerCase().indexOf('en')===0 ? 'en':'zh'); }
  function applyMeta(t){
    document.documentElement.lang = t.htmlLang;
    document.title = t.title;
    const m = document.querySelector('meta[name="description"]'); if(m) m.setAttribute('content', t.metaDesc);
    const og = document.querySelector('meta[property="og:description"]'); if(og) og.setAttribute('content', t.ogDesc);
  }

  function animateCount(el){
    if(el.dataset.done) return; el.dataset.done='1';
    const to=+el.getAttribute('data-to'), suf=el.getAttribute('data-suffix')||'';
    const dur=1200; let st=null;
    function step(ts){ if(!st) st=ts; const p=Math.min((ts-st)/dur,1); const e=1-Math.pow(1-p,3);
      el.textContent=Math.round(e*to)+suf; if(p<1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }

  function setupReveal(){
    const reveals = contentEl.querySelectorAll('.reveal');
    if('IntersectionObserver' in window){
      io = new IntersectionObserver(function(es){
        es.forEach(function(e){
          if(e.isIntersecting){ e.target.classList.add('on'); e.target.querySelectorAll('.cnt').forEach(animateCount); io.unobserve(e.target); }
        });
      }, {threshold:0.08});
      reveals.forEach(function(el){ io.observe(el); });
    } else {
      reveals.forEach(function(el){ el.classList.add('on'); el.querySelectorAll('.cnt').forEach(animateCount); });
    }
  }

  function setupSpy(){
    // 抽屉模式下 .sbnav 被移到 body 下，故用全局查询而非 sidebarEl.querySelectorAll
    const links = Array.prototype.slice.call(document.querySelectorAll('.sbnav a[href^="#"]'));
    const map={}; links.forEach(function(a){ const s=document.querySelector(a.getAttribute('href')); if(s) map[a.getAttribute('href').slice(1)]=a; });
    if('IntersectionObserver' in window){
      const spy=new IntersectionObserver(function(es){
        es.forEach(function(e){ if(e.isIntersecting){ links.forEach(function(a){a.classList.remove('active');}); const a=map[e.target.id]; if(a) a.classList.add('active'); } });
      }, {rootMargin:'-35% 0px -55% 0px'});
      Object.keys(map).forEach(function(id){ const s=document.getElementById(id); if(s) spy.observe(s); });
    }
  }

  function fillSplash(lang){
    const sp = D[lang] && D[lang].splash; if(!sp) return;
    const kb=document.getElementById('sp-kicker'), tg=document.getElementById('sp-tag'),
          en=document.getElementById('sp-enter'), sk=document.getElementById('sp-skip'),
          nm=document.getElementById('sp-npc-name');
    if(kb) kb.textContent=sp.kicker;
    if(tg) tg.textContent=sp.tag;
    if(en) en.textContent=sp.enter;
    if(sk) sk.textContent=sp.skip;
    if(nm) nm.textContent=sp.npc||'';
    // 荣誉徽章跑马灯（stabondar 风）：奖项无缝滚动，hover 暂停
    var trk=document.getElementById('sb-track');
    var isEn=(lang==='en'||getLang()==='en');
    if(trk){
      var badges = isEn ? [
        ['🏆','China Intl. College Students Innovation','<b>National 1st Prize</b>'],
        ['🥇','National Math Competition','<b>National 3rd · 2 years running</b>'],
        ['🥈','National Statistics Modeling Contest','<b>National 3rd Prize</b>'],
        ['🥉','Math Modeling Contest','<b>Provincial 2nd Prize</b>'],
        ['🏅','China Computer Design Contest','<b>Jilin Provincial 3rd</b>'],
        ['🎖','MCM/ICM','<b>S Award</b>'],
        ['🎓','AI Research @ MUST','<b>Outstanding Certificate</b>'],
        ['♟️','Jilin University Chess Championship','<b>1st Individual · 2nd Team</b>'],
        ['⭐','Major GPA','<b>Top 10%</b>']
      ] : [
        ['🏆','中国国际大学生创新大赛','<b>国家一等奖</b>'],
        ['🥇','全国大学生数学竞赛','<b>国家三等奖 · 连续两年</b>'],
        ['🥈','全国大学生统计建模竞赛','<b>国家三等奖</b>'],
        ['🥉','全国大学生数学建模竞赛','<b>省二等奖</b>'],
        ['🏅','中国大学生计算机设计大赛','<b>吉林省级三等奖</b>'],
        ['🎖','美国大学生数学建模','<b>S 奖</b>'],
        ['🎓','澳科大 AI 研学','<b>优秀证书</b>'],
        ['♟️','吉林省大学生象棋锦标赛','<b>个人第一 · 团体第二</b>'],
        ['⭐','专业绩点','<b>前 10%</b>']
      ];
      var htmlB='';
      for(var rep=0;rep<2;rep++) for(var bi=0;bi<badges.length;bi++)
        htmlB+='<span class="sb-item">'+badges[bi][0]+' '+esc(badges[bi][1])+' '+badges[bi][2]+'</span>';
      trk.innerHTML=htmlB;
      window.__splashAwards=badges;
    }
    var saLabel=document.getElementById('sa-label'), saAction=document.getElementById('sa-action');
    if(saLabel) saLabel.textContent=isEn?'AWARDS / HONORS':'荣誉 / 奖项';
    if(saAction) saAction.textContent=isEn?'OPEN ARCHIVE ↗':'打开荣誉档案 ↗';
    var archive=isEn?{
      eyebrow:'AWARD ARCHIVE / 2024—2026',
      title:'Proof of work.',
      note:'A compact record of competitions, research exposure and the direction I keep compounding.',
      groups:[
        {title:'Awards',items:[['China International College Students Innovation Contest','<b>National 1st Prize</b>'],['China Undergraduate Math Competition','<b>National 3rd · two consecutive years</b>'],['China Undergraduate Statistics Modeling Contest','<b>National 3rd</b>'],['CUMCM','<b>Provincial 2nd</b>'],['Computer Design Contest','<b>Jilin Provincial 3rd</b>'],['MCM / ICM','<b>S Award</b>']]},
        {title:'Certificates & Skills',items:[['CATTI Contest','<b>3rd Prize</b>'],['NAEV','<b>Merit Award</b>'],['Chinese Chess','<b>Level-3 Referee Cert</b>'],['International Competency Program','<b>Certificate</b>']]},
        {title:'Interests & Beyond',items:[['Jilin University Chess Championship','<b>1st Individual · 2nd Team</b>'],['Science Popularization Volunteer','<b>Volunteering</b>'],['Gomoku / Checkers','<b>Runner-up / Champion</b>']]},
        {title:'More Experience',items:[['Challenge Cup','<b>Campus Merit Award</b>'],['Vocational Skills Contest','<b>Merit Award</b>'],['AI Research @ MUST','<b>Outstanding</b>']]},
        {title:'Signals',items:[['Major GPA','<b>Top 10%</b>'],['Open-source projects','<b>5</b>'],['AI engine samples','<b>847</b>']]},
        {title:'Direction',items:[['Java backend','<b>Building</b>'],['AI applications','<b>RAG / Agent</b>'],['Data science','<b>Applied</b>'],['GEO lab','<b>Measuring</b>']]}
      ],
      foot:['一.chat / Leo','SELECTED RECORDS']
    }:{
      eyebrow:'荣誉档案 / 2024—2026',
      title:'用结果说话。',
      note:'把竞赛、研究经历与长期投入的技术方向，整理成一份可快速浏览的档案。',
      groups:[
        {title:'竞赛奖项',items:[['中国国际大学生创新大赛','<b>国家一等奖</b>'],['全国大学生数学竞赛','<b>国家三等奖 · 连续两年</b>'],['全国大学生统计建模竞赛','<b>国家三等奖</b>'],['全国大学生数学建模竞赛','<b>省二等奖</b>'],['中国大学生计算机设计大赛','<b>吉林省级三等奖</b>'],['美国大学生数学建模','<b>S 奖</b>']]},
        {title:'证书与技能',items:[['CATTI 大赛','<b>三等奖</b>'],['NAEV','<b>优胜奖</b>'],['中国象棋','<b>三级裁判证书</b>'],['国际胜任力项目','<b>证书</b>']]},
        {title:'兴趣与综合素质',items:[['吉林省大学生象棋锦标赛','<b>个人第一 · 团体第二</b>'],['科普志愿者','<b>志愿服务</b>'],['五子棋 / 跳棋','<b>院赛亚军 / 冠军</b>']]},
        {title:'更多经历',items:[['挑战杯','<b>校赛优秀奖</b>'],['职秀大赛','<b>优秀奖</b>'],['澳科大 AI 研学','<b>优秀证书</b>']]},
        {title:'能力信号',items:[['专业绩点','<b>前 10%</b>'],['开源实践项目','<b>5 个</b>'],['AI 引擎有效样本','<b>847</b>']]},
        {title:'当前方向',items:[['Java 后端','<b>工程实践</b>'],['AI 应用','<b>RAG / Agent</b>'],['数据科学','<b>落地分析</b>'],['GEO 实验室','<b>持续测量</b>']]}
      ],
      foot:['一.chat / Leo','精选记录']
    };
    var aEyebrow=document.getElementById('sa-panel-eyebrow'),
        aTitle=document.getElementById('sa-panel-title'),
        aNote=document.getElementById('sa-panel-note'),
        aGrid=document.getElementById('sa-panel-grid'),
        aFootL=document.getElementById('sa-panel-foot-left'),
        aFootR=document.getElementById('sa-panel-foot-right');
    if(aEyebrow) aEyebrow.textContent=archive.eyebrow;
    if(aTitle) aTitle.textContent=archive.title;
    if(aNote) aNote.textContent=archive.note;
    if(aGrid){
      aGrid.innerHTML=archive.groups.map(function(group){
        return '<div class="sa-panel-col"><h3>'+esc(group.title)+'</h3>'+group.items.map(function(item){
          return '<div class="sa-panel-item"><span>'+esc(item[0])+'</span>'+item[1]+'</div>';
        }).join('')+'</div>';
      }).join('');
    }
    if(aFootL) aFootL.textContent=archive.foot[0];
    if(aFootR) aFootR.textContent=archive.foot[1];
  }

  function render(){
    if(io) io.disconnect();
    rendered=true;
    const lang = getLang();
    const t = D[lang]||D.zh;
    applyMeta(t);
    fillSplash(lang);
    // ⚠️ 先清掉 body 下的移动端抽屉节点 —— 切换语言时 sidebar 会被重建，
    //    旧节点若还挂在 body 上会被 getElementById 抢先匹配到，导致菜单停留在旧语言
    document.querySelectorAll('body > #sbnavList').forEach(function(n){ n.remove(); });
    sidebarEl.innerHTML = renderSidebar(t);
    contentEl.innerHTML = renderContent(t);
    // typed slogan
    const lines = t.hero.slogan, typedEl=document.getElementById('typed');
    let ti=0, ci=0, del=false;
    if(typedEl){
      (function tick(){
        const line=lines[ti];
        if(!del){ ci++; if(ci>=line.length){ del=true; setTimeout(tick,2600); typedEl.textContent=line; return; } }
        else { ci--; if(ci<=0){ del=false; ti=(ti+1)%lines.length; } }
        typedEl.textContent=line.slice(0,ci); setTimeout(tick, del?28:95);
      })();
    }
    const bw=document.getElementById('busuanzi-wrap'); if(bw) bw.style.display='none';
    setupReveal();
    setupNavDrawer();   // 必须先跑：抽屉会把 .sbnav 移到 body 下，setupSpy 才能全局查到
    setupSpy();
    setupPosts(t); setupToTop();
    const lb=document.getElementById('langBtn'); if(lb) lb.addEventListener('click', toggleLang);
    if(window.__syncSbh) setTimeout(window.__syncSbh, 40);   // 顶栏高度跟随（移动端防遮挡）
    // 从文章页返回时恢复浏览位置（内容是动态渲染的，必须在 render 之后）
    restoreScrollPos();
  }

  /* ===================== 文章区：平台筛选 + 分批渲染 ===================== */
  var POST_PAGE = 12;                    // 每批渲染数量
  var POST_PLATFORMS = {
    local:{label:'本站', re:/^posts\//},
    zhihu:{label:'知乎', re:/zhuanlan\.zhihu\.com/},
    juejin:{label:'掘金', re:/juejin\.cn/},
    csdn:{label:'CSDN', re:/blog\.csdn\.net/},
    aliyun:{label:'阿里云', re:/developer\.aliyun\.com/},
    tieba:{label:'贴吧', re:/tieba\.baidu\.com/},
    trae:{label:'Trae', re:/forum\.trae\.cn/},
  };
  function detectPlatform(url){
    if(/^posts\//.test(url)) return 'local';
    for(var k in POST_PLATFORMS){ if(POST_PLATFORMS[k].re.test(url)) return k; }
    return 'other';
  }
  function setupPosts(t){
    var grid=document.getElementById('postsGrid');
    var bar=document.getElementById('postsBar');
    var moreBtn=document.getElementById('postsMore');
    if(!grid||!bar||!moreBtn) return;

    // 置顶优先，其余按日期倒序
    var all=t.posts.items.slice().sort(function(a,b){
      var pin=(b.pin?1:0)-(a.pin?1:0);
      if(pin) return pin;
      return String(b.date).localeCompare(String(a.date));
    });
    all.forEach(function(p){
      // 一篇文章可能在多个平台发布（本站 / 掘金 / 知乎 / CSDN...）
      // 主页上只保留一条主记录，其余平台收在 p.x 里 → 渲染成「也在：…」一行
      p._k=detectPlatform(p.url);
      p._ks=[p._k];
      if(p.x && p.x.length){
        p.x.forEach(function(it){ var k=detectPlatform(it.u); if(p._ks.indexOf(k)<0) p._ks.push(k); });
      }
    });

    // 实际出现过的平台，按数量降序（按【文章数】而不是条目数）
    var counts={};
    all.forEach(function(p){ p._ks.forEach(function(k){ counts[k]=(counts[k]||0)+1; }); });
    var keys=Object.keys(counts).sort(function(a,b){return counts[b]-counts[a];});

    var state={filter:'all', shown:POST_PAGE};
    // 暴露给外部：返回时恢复「加载更多」已展开的批次
    window.__setPostShown=function(n){ state.shown=Math.max(POST_PAGE, n||POST_PAGE); paint(); };
    window.__getPostShown=function(){ return state.shown; };
    window.__getPostTotal=function(){ return all.length; };

    function visible(){
      return all.filter(function(p){ return state.filter==='all' || p._ks.indexOf(state.filter)>=0; });
    }
    function cardHTML(p){
      var isLocal=p._k==='local';
      var pl=POST_PLATFORMS[p._k];
      var tag=(pl&&pl.label)?'<span class="ptag" data-k="'+p._k+'">'+esc(pl.label)+'</span>'
                           :'<span class="ptag" data-k="other">其它</span>';
      // 同题多平台：只在主条目下方加一行「也在：掘金 · 知乎 · CSDN」
      // ⚠️ 必须是 <span> 而不是 <a>：外链不能直接嵌在 <a> 里（a 不能嵌套 a），
      //    而且独立的 div 会被 grid 当成新格子跑到旁边去。
      var also='';
      if(p.x && p.x.length){
        var links=p.x.map(function(it){
          return '<span class="plink" data-u="'+esc(it.u)+'">'+esc(it.l)+'</span>';
        }).join(' · ');
        also='<span class="palso">也在：'+links+'</span>';
      }
      // ⚠️ 站内链接一律用【根相对绝对路径】（/posts/xxx.html）
      //    相对路径在 QQ 内置浏览器（X5）里可能被判成站外跳转 → 调起外部浏览器，
      //    表现为「点文章后返回直接退出网址」。绝对路径一定被认作同源。
      var _u = p.url.charAt(0)==='/' ? p.url : '/'+p.url;
      return '<a class="post'+(isLocal?' local':'')+(p.pin?' pinned':'')+'" href="'+_u+'"'
        +(isLocal?'':' target="_blank" rel="noopener"')
        +'><div class="pdate">'+esc(p.date)+'</div><h3>'+esc(p.h)+'</h3><p>'+esc(p.p)+'</p>'
        +'<span class="pmore">阅读全文 →</span>'+tag+also+'</a>';
    }
    function paint(){
      var list=visible();
      var slice=list.slice(0,state.shown);
      grid.innerHTML=slice.map(cardHTML).join('');
      moreBtn.style.display = list.length>state.shown ? '' : 'none';
      moreBtn.textContent = '加载更多文章（还有 ' + Math.max(0,list.length-state.shown) + ' 篇）';
      var c=document.getElementById('pcount');
      if(c) c.textContent='共 '+list.length+' 篇'+(state.filter==='all'?'':' · 已筛选');
      // 新卡片入场动画
      grid.querySelectorAll('.post').forEach(function(el,i){
        el.style.opacity='0'; el.style.transform='translateY(8px)';
        setTimeout(function(){ el.style.transition='opacity .3s,transform .3s'; el.style.opacity=''; el.style.transform=''; }, Math.min(i*28,220));
      });
    }
    // 筛选条
    var barHTML='<button class="pfilter on" data-f="all" type="button">全部</button>';
    keys.forEach(function(k){
      var lb2=POST_PLATFORMS[k]?POST_PLATFORMS[k].label:k;
      barHTML+='<button class="pfilter" data-f="'+k+'" type="button">'+esc(lb2)+' <span style="opacity:.6">'+counts[k]+'</span></button>';
    });
    barHTML+='<span class="pcount" id="pcount"></span>';
    bar.innerHTML=barHTML;
    bar.addEventListener('click',function(e){
      var b2=e.target.closest('.pfilter'); if(!b2) return;
      state.filter=b2.getAttribute('data-f'); state.shown=POST_PAGE;
      bar.querySelectorAll('.pfilter').forEach(function(x){x.classList.toggle('on',x===b2);});
      paint();
    });
    moreBtn.addEventListener('click',function(){ state.shown+=POST_PAGE; paint(); });
    // 外链点击：拦截主链接跳转，新窗口打开
    grid.addEventListener('click',function(e){
      var lk=e.target.closest('.plink'); if(!lk) return;
      e.preventDefault(); e.stopPropagation();
      var u=lk.getAttribute('data-u');
      if(u) window.open(u,'_blank','noopener');
    });
    paint();
  }

  /* ===================== 移动端抽屉导航 ===================== */
  function setupNavDrawer(){
    var sb=sidebarEl;
    if(!sb) return;
    var tools=sb.querySelector('.sbtools');
    if(!tools) return;
    if(!sb.querySelector('.navtoggle')){
      var tg=document.createElement('button');
      tg.className='navtoggle'; tg.type='button';
      tg.setAttribute('aria-label','open navigation');
      tg.innerHTML='<span class="bars"></span><span class="nt-label">菜单</span>';
      tools.parentNode.insertBefore(tg,tools);
      // 遮罩
      if(!document.getElementById('navmask')){
        var mk=document.createElement('div'); mk.className='navmask'; mk.id='navmask';
        document.body.appendChild(mk);
      }
      tg.addEventListener('click',function(){ toggleNav(); });
      document.getElementById('navmask').addEventListener('click',function(){ toggleNav(false); });
      document.addEventListener('keydown',function(e){ if(e.key==='Escape') toggleNav(false); });
    }
    // 抽屉必须挂到 body：.sidebar 的 backdrop-filter 会创建包含块，
    // 使 position:fixed 的抽屉相对 .sidebar 定位 → 高度塌成 auto
    // 注意：render() 会重建 sidebar，所以每次都重新查询，不能缓存引用
    // ⚠️ 移动端抽屉在 body 下，桌面端在 .sidebar 内 —— 用「实际挂载位置」判断，
    //    不能只按 id 查（getElementById 会拿到文档里第一个匹配，可能��上一语言���旧节点）
    function getNav(){
      var inBody=document.querySelector('body > #sbnavList');
      if(inBody) return inBody;
      return sb.querySelector('#sbnavList') || document.getElementById('sbnavList');
    }
    // 清理 body 下的历史遗留节点（同一时刻只应有一个）
    function pruneStaleNavs(){
      var keep=getNav();
      document.querySelectorAll('body > #sbnavList').forEach(function(n){
        if(n!==keep) n.remove();
      });
    }
    var nav=getNav();
    if(nav && nav.parentNode!==document.body) document.body.appendChild(nav);
    pruneStaleNavs();
    // 抽屉内点导航项 → 关闭
    if(nav && !nav.__bound){
      nav.__bound=true;
      nav.addEventListener('click',function(e){ if(e.target.closest('a')) toggleNav(false); });
    }
    // 桌面端隐藏汉堡，并把导航放回 .sidebar（窄屏时它被移到 body 以规避包含块问题）
    function sync(){
      var m=window.matchMedia('(max-width:900px)').matches;
      sb.querySelectorAll('.navtoggle').forEach(function(b){ b.style.display=m?'':'none'; });
      pruneStaleNavs();
      var nv=getNav();
      if(!m){
        toggleNav(false);
        if(nv && nv.parentNode!==sb) sb.insertBefore(nv, sb.querySelector('.sbtools'));
      }else{
        if(nv && nv.parentNode!==document.body) document.body.appendChild(nv);
      }
      // 汉堡按钮上的「菜单」标签跟随语言切换
      var nt=sb.querySelector('.navtoggle .nt-label');
      if(nt) nt.textContent = (getLang()==='en') ? 'Menu' : '菜单';
    }
    sync();
    if(window.__navSync) window.removeEventListener('resize',window.__navSync);
    window.__navSync=function(){ clearTimeout(window.__navT); window.__navT=setTimeout(sync,120); };
    window.addEventListener('resize',window.__navSync,{passive:true});
  }
  function toggleNav(force){
    var open = typeof force==='boolean'?force:!document.body.classList.contains('navopen');
    document.body.classList.toggle('navopen',open);
    var nav=document.getElementById('sbnavList');
    var mk=document.getElementById('navmask');
    if(nav) nav.classList.toggle('open',open);
    if(mk) mk.classList.toggle('on',open);
    document.body.style.overflow = open ? 'hidden' : '';
    if(window.__syncSbh) setTimeout(window.__syncSbh,60);
  }

  /* ===================== 回到顶部 ===================== */
  function setupToTop(){
    if(document.getElementById('totop')) return;
    var b=document.createElement('button');
    b.className='totop'; b.id='totop'; b.type='button'; b.setAttribute('aria-label','back to top');
    b.innerHTML='↑';
    document.body.appendChild(b);
    b.addEventListener('click',function(){ window.scrollTo({top:0,behavior:'smooth'}); });
    var onScroll=function(){ b.classList.toggle('on', scrollY>600); };
    window.addEventListener('scroll',onScroll,{passive:true});
    onScroll();
  }

  /* ===================== 浏览位置记忆（返回时恢复） ===================== */
  // 场景：点进文章 / 项目详情 → 返回主页 → 应该回到刚才的位置，而不是弹回顶部。
  // 修过的坑：
  //   1) 关掉浏览器「自动恢复滚动条」（history.scrollRestoration），否则它会和自定义恢复抢滚动；
  //   2) 存档按页面区分（技术版 / 休闲版各一份），读取后不立刻删除，避免二次渲染时已无存档；
  //   3) 只在「后退 / 从文章页、详情页返回」时恢复；从入口页正常点进来则从顶部开始；
  //   4) 恢复分 4 次补偿（字体、图片、reveal 动画都会改页面高度），用户一动鼠标/手指就立刻放弃。
  var SCROLL_KEY = 'onechat_scroll:' + location.pathname;
  var pendingRestore = null, restoredOnce = false, restoreAborted = false;
  try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) {}
  var DETAIL_PAGES = {'/services.html':1,'/smartclass.html':1,'/orderboss.html':1,'/liaoyuanhuo.html':1,'/particle-earth-hand.html':1,'/turbocore.html':1,'/deep-space.html':1};
  function scrollNavType(){
    try { var e = performance.getEntriesByType('navigation')[0]; return e ? e.type : ''; } catch (err) { return ''; }
  }
  function cameFromDetailPage(){
    try {
      if (!document.referrer) return false;
      var u = new URL(document.referrer);
      if (u.origin !== location.origin) return false;
      return u.pathname.indexOf('/posts/') === 0 || !!DETAIL_PAGES[u.pathname];
    } catch (e) { return false; }
  }
  function shouldRestoreScroll(){
    if (scrollNavType() === 'back_forward') return true;
    return cameFromDetailPage();
  }
  function saveScrollPos(){
    try {
      if (!document.body.classList.contains('js')) return;
      var active = document.querySelector('.sbnav a.active');
      var sec = active ? active.getAttribute('href') : '';
      var off = 0;
      if (sec) {
        var el = document.querySelector(sec);
        if (el) off = Math.round(window.scrollY - (el.getBoundingClientRect().top + window.scrollY));
      }
      var shown = window.__getPostShown ? window.__getPostShown() : 0;
      sessionStorage.setItem(SCROLL_KEY, JSON.stringify({
        y: Math.round(window.scrollY || 0), sec: sec || '', off: off, shown: shown || 0, t: Date.now()
      }));
    } catch (e) {}
  }
  function restoreScrollPos(force){
    if (restoredOnce && !force) return;
    restoredOnce = true;
    var raw = null;
    try { raw = sessionStorage.getItem(SCROLL_KEY); } catch (e) {}
    if (!raw) return;
    var d = null; try { d = JSON.parse(raw); } catch (e) {}
    if (!d) return;
    // 30 分钟内有效（看一篇长文常超过 5 分钟）
    if (!d.t || (Date.now() - d.t) > 30 * 60 * 1000) { try { sessionStorage.removeItem(SCROLL_KEY); } catch (e) {} return; }
    if (!shouldRestoreScroll()) return;
    pendingRestore = d;
    restorePostBatch();
    applyRestore();
    // 用完即清：否则之后每次点「加载更多」都会把 shown 重置回恢复值
    pendingRestore = null;
  }
  // 恢复「加载更多」已展开的批次，避免目标文章不在渲染范围内
  function restorePostBatch(){
    if (!pendingRestore || !pendingRestore.shown) return;
    if (!window.__setPostShown) return;
    window.__setPostShown(pendingRestore.shown);
  }
  function applyRestore(){
    var d = pendingRestore; if (!d) return;
    restoreAborted = false;
    function targetTop(){
      if (d.sec) {
        var el = document.querySelector(d.sec);
        if (el) {
          var maxTop = Math.max(0, document.documentElement.scrollHeight - window.innerHeight - 2);
          return Math.max(0, Math.min(el.getBoundingClientRect().top + window.scrollY + (d.off || 0), maxTop));
        }
      }
      return d.y > 0 ? d.y : 0;
    }
    ['wheel','touchstart','mousedown','keydown'].forEach(function(ev){
      addEventListener(ev, function cancelRestore(){ restoreAborted = true; removeEventListener(ev, cancelRestore); }, { passive: true });
    });
    [60, 260, 700, 1300].forEach(function(ms){
      setTimeout(function(){
        if (restoreAborted) return;
        try { window.scrollTo({ top: targetTop(), behavior: 'auto' }); } catch (e) { window.scrollTo(0, targetTop()); }
      }, ms);
    });
  }
  // 离开页面前保存（点站内链接 / 切标签页 / 后退）
  addEventListener('click', function(e){
    var a = e.target.closest('a[href]'); if (!a) return;
    var href = a.getAttribute('href') || '';
    if (!href || href.charAt(0) === '#' || a.target === '_blank' || a.hasAttribute('download')) return;
    try { if (new URL(href, location.href).origin !== location.origin) return; } catch (err) { return; }
    saveScrollPos();
  }, true);
  addEventListener('pagehide', saveScrollPos);
  addEventListener('beforeunload', saveScrollPos);
  document.addEventListener('visibilitychange', function(){ if (document.visibilityState === 'hidden') saveScrollPos(); });
  // 后退 / 前进：bfcache 直接取回时重新恢复；重新加载时上面 render() 已处理
  addEventListener('pageshow', function(e){ if (e.persisted) { restoredOnce = false; restoreScrollPos(true); } });
  addEventListener('popstate', function(){ restoredOnce = false; restoreScrollPos(true); });
  function toggleLang(){
    const cur=getLang(); const next=cur==='en'?'zh':'en';
    // ⚠️ 切换语言时保留当前浏览位置 —— 内容重渲染后高度会变，所以记区块 id 优先
    var active=document.querySelector('.sbnav a.active');
    var keepSec=active?active.getAttribute('href'):'';
    var keepY=Math.round(window.scrollY||0);
    lsSet('lang',next); ensureLang(render);
    var restore=function(){
      if(keepSec){
        var el=document.querySelector(keepSec);
        if(el){ window.scrollTo({top:Math.max(0, el.getBoundingClientRect().top+window.scrollY-60), behavior:'auto'}); return; }
      }
      if(keepY>0) window.scrollTo({top:keepY,behavior:'auto'});
    };
    setTimeout(restore,120);
  }

  // progress + backtop
  const prog=document.getElementById('progress');
  window.addEventListener('scroll', function(){
    const h=document.documentElement, max=h.scrollHeight-h.clientHeight;
    prog.style.width=(max>0?(window.scrollY/max)*100:0)+'%';
    const bt=document.getElementById('backtop');
    if(window.scrollY>600) bt.classList.add('show'); else bt.classList.remove('show');
  }, {passive:true});
  document.getElementById('backtop').addEventListener('click', function(){ window.scrollTo({top:0,behavior:'smooth'}); });

  // 移动端顶栏高度动态测量 → CSS 变量 --sbh（导航可能换行，写死数值会挡住首行标题）
  (function(){
    function sync(){
      const sbEl=document.querySelector('.sidebar');
      if(!sbEl||!sbEl.isConnected||!sbEl.firstElementChild)return;  // 内容未渲染完不测（否则量到空壳高度）
      const h=sbEl.getBoundingClientRect().height;
      if(h>0) document.documentElement.style.setProperty('--sbh', Math.round(h)+'px');
    }
    window.__syncSbh=sync;
    addEventListener('resize', function(){ clearTimeout(window.__sbhT); window.__sbhT=setTimeout(sync,120); }, {passive:true});
    addEventListener('orientationchange', function(){ setTimeout(sync,260); });
    addEventListener('portfolio:enter', function(){ setTimeout(sync,80); });
    if(window.ResizeObserver){ // 顶栏尺寸变化（语言切换/字体加载/导航换行）自动跟随
      const ro=new ResizeObserver(function(){ clearTimeout(window.__sbhT); window.__sbhT=setTimeout(sync,60); });
      addEventListener('DOMContentLoaded',function(){
        const sb=document.querySelector('.sidebar'); if(sb)ro.observe(sb);
      });
      setTimeout(function(){ const sb=document.querySelector('.sidebar'); if(sb)ro.observe(sb); sync(); },0);
    }
    if(document.readyState!=='loading'){ sync(); addEventListener('load',sync); }
    else addEventListener('DOMContentLoaded',sync);
  })();

  let rendered=false;
  /* [slim] 英文文案按需加载：中文访客不再下载 ~60KB 英文数据，仅英文系统或手动切换时才拉取 */
  var __enReq=null;
  function ensureLang(cb){
    if(getLang()!=='en' || D.en){ cb(); return; }      // 中文访客：同步直通，行为与原来一致
    if(!__enReq){
      __enReq=new Promise(function(res){
        var sc=document.createElement('script');
        sc.src='/assets/data/i18n-en-tech.js?v=6ead47cd'; sc.async=true;
        sc.onload=function(){ D.en=window.__YI_I18N_EN||null; res(); };
        sc.onerror=function(){ lsSet('lang','zh'); res(); };   // 拉取失败：回退中文，绝不留空白
        document.head.appendChild(sc);
      });
    }
    __enReq.then(cb);
  }
  function renderGate(){
    const lang=getLang(), t=D[lang]||D.zh;
    applyMeta(t); fillSplash(lang);
  }
  // ⚠️ 用 ssGet 兜底 —— 裸调用在 QQ WebView 跨页后可能抛异常，
  //    抛异常会中断整个 script → render() 不跑 → 页面全白
  var GATE_KEY = 'onechat_entered:' + location.pathname;
  // 从本站其它页面（入口页 / 文章页 / 项目页）点进来时直接进正文，不再抛一次全屏开场，避免二次点击流失
  var FROM_OWN_SITE = (function(){ try { var r=document.referrer; if(!r) return false; var u=new URL(r); return u.origin===location.origin; } catch(e){ return false; } })();
  // 兼容旧键 onechat_entered（上一版 preloader 在同会话任意页面写入）：只要进过站，就不再抛全屏开场
  var LEGACY_ENTERED = (ssGet('onechat_entered')==='1');
  function bootGate(){
  if(ssGet(GATE_KEY)==='1' || LEGACY_ENTERED){
    var sp0=document.getElementById('splash'); if(sp0) sp0.classList.add('leaving','hide');
    render();
  }
  else if(FROM_OWN_SITE){ var sp=document.getElementById('splash'); if(sp) sp.classList.add('leaving','hide'); render(); }
  else {
    /* 预渲染：正文在 splash 覆盖期间先画好，点「进入站点」立即显示（LCP 提前、避免点击后白屏） */
    renderGate();
    render();
  }
  }
  ensureLang(bootGate);

  // ===== 白屏降级（防 QQ WebView / 低端机 JS 异常导致整页空白）=====
  // 静态兜底区平时对爬虫可见、对用户隐藏；一旦检测到正文渲染失败，
  // 就把它转成可见的「文档式降级页」，保证用户至少读得到内容。
  function showStaticFallback(){
    var sb=document.querySelector('.seo-static');
    if(sb) sb.classList.add('seo-visible');
    var d=document.getElementById('splash');
    if(d) d.classList.add('hide');
    var c=document.getElementById('content');
    if(c && !c.innerHTML) c.setAttribute('data-fallback','1');
  }
  window.__showStaticFallback=showStaticFallback;
  // 看门狗：等 splash 消失后，再看正文是否为空 → 说明 render 失败 → 降级
  // ⚠️ 不能一上来就判：splash 还在时正文本来就是空的（用户还没点「进入站点」）
  function checkFallback(){
    var sp=document.getElementById('splash');
    if(sp && !sp.classList.contains('hide') && !sp.classList.contains('leaving')){
      setTimeout(checkFallback, 2000);   // splash 还在 → 继续等
      return;
    }
    var c=document.getElementById('content');
    if(!c || c.innerHTML.length < 50) showStaticFallback();
  }
  setTimeout(checkFallback, 6000);
  // JS 运行时错误也降级（只降级一次，避免刷屏）
  var __errCount=0;
  addEventListener('error',function(ev){
    if(++__errCount===1 && !document.getElementById('content').innerHTML) showStaticFallback();
  });
  addEventListener('portfolio:enter',function(){ if(!rendered)ensureLang(render); },{once:true});

  // 前置页（splash）交互：进入 / 跳过 / 回车 均可关闭
  const splashEl=document.getElementById('splash');
  const awardsTrigger=document.getElementById('splash-awards');
  const awardsPanel=document.getElementById('splash-awards-panel');
  let splashLeaving=false;
  function openAwardsPanel(){
    if(!awardsPanel) return;
    awardsPanel.classList.add('on');
    awardsPanel.setAttribute('aria-hidden','false');
    const closeButton=document.getElementById('sa-panel-close');
    if(closeButton) closeButton.focus({preventScroll:true});
  }
  function closeAwardsPanel(){
    if(!awardsPanel||!awardsPanel.classList.contains('on')) return;
    awardsPanel.classList.remove('on');
    awardsPanel.setAttribute('aria-hidden','true');
    if(awardsTrigger) awardsTrigger.focus({preventScroll:true});
  }
  function dismissSplash(){
    if(splashLeaving) return;
    splashLeaving=true;
    closeAwardsPanel();
    dispatchEvent(new Event('npc:adopt')); // NPC 未被抓起过也收编为全站伴宠
    // 标记已进入本会话并触发正文渲染（renderGate 依赖这两个信号）
    ssSet(GATE_KEY,'1');
    if(!rendered) ensureLang(render);
    dispatchEvent(new Event('portfolio:enter'));
    if(splashEl) splashEl.classList.add('leaving');
    setTimeout(function(){ if(splashEl) splashEl.classList.add('hide'); },140);
  }
  window.__dismissSplash=dismissSplash;
  const spEnter=document.getElementById('sp-enter'), spSkip=document.getElementById('sp-skip');
  if(spEnter) spEnter.addEventListener('click', dismissSplash);
  if(spSkip) spSkip.addEventListener('click', function(e){ e.preventDefault(); dismissSplash(); });
  if(awardsTrigger) awardsTrigger.addEventListener('click', openAwardsPanel);
  if(awardsTrigger) awardsTrigger.addEventListener('keydown', function(e){
    if(e.key==='Enter'||e.key===' '){ e.preventDefault(); openAwardsPanel(); }
  });
  if(awardsPanel) awardsPanel.addEventListener('click', function(e){
    if(e.target===awardsPanel||(e.target&&e.target.id==='sa-panel-close')) closeAwardsPanel();
  });
  document.addEventListener('keydown', function(e){
    if(e.key==='Escape'&&awardsPanel&&awardsPanel.classList.contains('on')){ closeAwardsPanel(); return; }
    if(e.key==='Enter'&&splashEl&&!splashEl.classList.contains('hide')&&!(awardsPanel&&awardsPanel.classList.contains('on'))) dismissSplash();
  });

  // 联系区邮箱一键复制（事件委托 + execCommand 兜底）
  document.addEventListener('click', function(e){
    var b=e.target && e.target.classList ? e.target.closest('.copybtn') : null; if(!b) return;
    var txt=b.getAttribute('data-copy')||'';
    var done=function(){ var o=b.textContent; b.textContent='✓ 已复制'; setTimeout(function(){ b.textContent='复制'; },1600); };
    var fb=function(){ var ta=document.createElement('textarea'); ta.value=txt; ta.style.position='fixed'; ta.style.opacity='0'; document.body.appendChild(ta); ta.select(); try{ document.execCommand('copy'); }catch(err){} document.body.removeChild(ta); };
    if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(done).catch(function(){ fb(); done(); }); }
    else{ fb(); done(); }
  });

  // 站点存活计时（生日 = 仓库首个 commit 2026-09-26 17:22:15 +08:00），秒级实时跳动，双语跟随
  (function(){
    var birth=new Date('2026-09-26T17:22:15+08:00').getTime();
    function upAlive(){
      var e=document.getElementById('alive-txt'); if(!e) return;
      var d=Math.max(0,Date.now()-birth);
      var dd=Math.floor(d/86400000), h=Math.floor(d%86400000/3600000), m=Math.floor(d%3600000/60000), s=Math.floor(d%60000/1000);
      e.textContent = document.documentElement.lang==='en'
        ? dd+'d '+h+'h '+m+'m '+s+'s'
        : dd+'天'+h+'小时'+m+'分'+s+'秒';
    }
    upAlive(); setInterval(upAlive,1000);
  })();

  // NPC 立绘交互引擎：拍拍反应 / 拖拽 / 抛掷物理（大肥鱼 · 鲸鱼娘）
  const npcEl=document.getElementById('sp-npc');
  if(npcEl){
    const npcImg=document.getElementById('sp-npc-img'), talkEl=document.getElementById('sp-npc-talk'),
          stageEl=document.getElementById('sp-npc-stage'), mirrorEl=document.getElementById('sp-npc-mirror'),
          backlightEl=document.querySelector('.npc-backlight');

    /* ---- 自主持续学习引擎：ε-greedy 多臂老虎机 + 访客记忆（localStorage 跨会话持久化） ---- */
    const brain=(function(){
      let d; try{ d=JSON.parse(localStorage.getItem('npc_brain'))||{}; }catch(e){ d={}; }
      if(!d||typeof d!=='object') d={};
      d.arms=d.arms||{}; d.clicks=d.clicks||{}; d.pats=d.pats||0; d.visits=d.visits||0;
      const now=Date.now();
      if(!d.lastVisit||now-d.lastVisit>1800000) d.visits++;   // 间隔30分钟以上算新会话
      d.lastVisit=now;
      function save(){ try{ localStorage.setItem('npc_brain',JSON.stringify(d)); }catch(err){} }
      function bump(arm,r){ const a=d.arms[arm]=d.arms[arm]||{w:0,n:0}; a.n+=1; a.w+=r; save(); }
      function best(prefix){ let bk=null,bs=-1;
        for(const k in d.arms){ if(k.indexOf(prefix)!==0)continue;
          const a=d.arms[k], s=(a.w+1)/(a.n+2); if(s>bs){bs=s;bk=k;} }
        return bk; }
      save();
      return { d:d, save:save, bump:bump, best:best };
    })();
    const INFO_ARMS=['info:proj','info:gh','info:whale'];
    let lastArm=null,lastArmT=0,armPending=false;
    function pickInfo(){
      let arm;
      if(Math.random()<0.12) arm=INFO_ARMS[Math.floor(Math.random()*3)];        // 12% 探索
      else arm=brain.best('info:')||'info:proj';                                 // 88% 利用
      const t=L(), fav=Object.keys(brain.d.clicks).sort(function(a,b){return brain.d.clicks[b]-brain.d.clicks[a];})[0];
      let msg;
      if(arm==='info:proj'){ msg=(fav&&t.infoFav)?t.infoFav.replace('{p}',fav):pick(t.infoProj)||pick(t.info)||''; }
      else if(arm==='info:gh'){ msg=pick(t.infoGh)||pick(t.info)||''; }
      else{ msg=pick(t.infoWhale)||pick(t.info)||''; }
      lastArm=arm; lastArmT=performance.now(); armPending=true;
      return msg;
    }
    function brainReport(){
      const en=getLang()==='en', a=brain.d.arms;
      const bk=brain.best('info:');
      const names={'info:proj':en?'project tours':'项目介绍','info:gh':en?'GitHub guides':'GitHub 引导','info:whale':en?'whale stories':'鲸鱼故事'};
      if(bk&&(a[bk]||{}).n>1){ const pct=Math.round((a[bk].w+1)/(a[bk].n+2)*100);
        return en?'Learning report: turns out you like '+names[bk]+' (preference '+pct+'%). I evolve between visits ✨'
                 :'学习汇报：我发现你最爱「'+names[bk]+'」（偏好度 '+pct+'%），每次见面我都在进化哦 ✨'; }
      return en?'Learning report: visit #'+brain.d.visits+', '+brain.d.pats+' pats collected. I remember everything ✨'
               :'学习汇报：这是你我第 '+brain.d.visits+' 次见面，累计被拍 '+brain.d.pats+' 次，我都记着呢 ✨';
    }
    (function chatter(){ setTimeout(function(){          // 自主搭话：说学到的最优话题
      if(document.visibilityState==='visible'&&!talkEl.classList.contains('show')&&state==='idle'){
        const m=pickInfo(); if(m)talk(m,4200);
      }
      chatter(); },34000+Math.random()*22000); })();
    /* ---- 自主行为引擎：桌宠/灵宝式自主动作，被拍后行为同样获得强化 ---- */
    let lastUserT=performance.now(),nextActT=performance.now()+4000,sleepy=false,sleepShown=false,
        walkTarget=null,walkTimer=null,mouseX=innerWidth/2;
    addEventListener('mousemove',function(e){ mouseX=e.clientX; },{passive:true});
    function poke(){ lastUserT=performance.now();
      if(sleepy){ sleepy=false; sleepShown=false; npcEl.classList.remove('sleepy');
        const t=L(); if(t.wake)talk(t.wake,2200); } }
    function stopWalk(){ if(walkTimer){clearInterval(walkTimer);walkTimer=null;} walkTarget=null; }
    function walkTo(tx){ walkTarget=Math.max(24,Math.min(W-96,tx)); if(walkTimer)clearInterval(walkTimer);
      walkTimer=setInterval(function(){
        if(state==='grab'||!engine){ stopWalk(); return; }
        if(state!=='idle'||walkTarget==null)return;
        const d=walkTarget-x;
        if(Math.abs(d)<30){ vx=0; stopWalk(); return; }
        vy=-270; vx=Math.max(-360,Math.min(360,d*2.6)); state='air'; npcEl.classList.add('air');
      },460); }
    const ACTS=['hop','wander','follow','spin','chat','dance','wave','nod'];
    function actScore(a){ const s=brain.d.arms['act:'+a]; return s?Math.max(.12,(s.w+1)/(s.n+2)):.55; }
    function pickAct(){ const acts=engine?ACTS:['spin','chat','nod'];
      if(Math.random()<.15) return acts[Math.floor(Math.random()*acts.length)];
      let tot=0; acts.forEach(function(a){tot+=actScore(a);});
      let r=Math.random()*tot;
      for(const a of acts){ r-=actScore(a); if(r<=0) return a; }
      return acts[0]; }
    function doAct(a){ const t=L();
      lastArm='act:'+a; lastArmT=performance.now(); armPending=true;
      if(a==='hop'){ vy=-320; state='air'; npcEl.classList.add('air');
        if(Math.random()<.45)talk(pick(t.idle)||'',2400); }
      else if(a==='wander'){ walkTo(x+(Math.random()<.5?-1:1)*(140+Math.random()*280));
        if(Math.random()<.3)talk(pick(t.idle)||'',2400); }
      else if(a==='follow'){ walkTo(mouseX-60); if(Math.random()<.35)talk(pick(t.idle)||'',2400); }
      else if(a==='spin'){ npcImg.classList.remove('spin'); void npcImg.offsetWidth; npcImg.classList.add('spin');
        sfx.spin(); if(gl3d)gl3d.spinNow(); }
      else if(a==='dance'){ openDanceShow(false); }
      else if(a==='wave'){ waveT=performance.now(); talk(pick(t.wave)||'',2400); fx('heart',3); }
      else if(a==='nod'){ nodT=performance.now(); if(Math.random()<.6)talk(pick(t.idle)||'',2200); }
      else{ const m=pickInfo(); if(m)talk(m,4200); } }
    window.__npcAct=function(a){ if(a==='freeze'){nextActT=performance.now()+60000;return;}
      if(ACTS.indexOf(a)>=0)doAct(a); };
    /* ---- 舞王 Live：AI 图生视频真骨骼舞蹈舞台（加载失败自动兜底程序舞蹈+灯光） ---- */
    const showEl=document.getElementById('npc-stage-show'),
          showV=document.getElementById('npc-dance-video'),
          showSnd=document.getElementById('npc-show-snd'),
          showClose=document.getElementById('npc-show-close'),
          showHint=document.getElementById('npc-show-hint'),
          showTitle=document.getElementById('npc-show-title');
    let showTimer=null,showLoaded=false;
    function openDanceShow(userGesture){ if(!showEl)return;
      const t=L();
      if(showTitle)showTitle.textContent=t.showTitle||'🐋 大肥鱼 · 舞王 Live';
      showEl.hidden=false; requestAnimationFrame(function(){ showEl.classList.add('on'); });
      npcEl.classList.add('party'); if(gl3d)gl3d.party(true);
      danceStart=performance.now(); danceEnd=danceStart+8000; lastBeat=-1; // 视频失败时的兜底程序舞蹈
      fx('heart',6); fx('star',4);
      if(!showLoaded){ showV.preload='auto'; try{showV.load();}catch(e){} showLoaded=true; }
      showV.muted=!userGesture;
      const pr=showV.play(); if(pr&&pr.catch)pr.catch(function(){ showV.muted=true; const p2=showV.play(); if(p2&&p2.catch)p2.catch(function(){}); });
      if(showHint)showHint.textContent=userGesture?(t.showHint||'点击画面任意处关闭'):(t.showMuteHint||'点击 🔇 按钮开启舞台音效');
      if(showSnd)showSnd.textContent=showV.muted?'🔇':'🔊';
      clearTimeout(showTimer); showTimer=setTimeout(closeDanceShow,15000); }
    function closeDanceShow(){ if(!showEl||showEl.hidden)return;
      showEl.classList.remove('on'); try{showV.pause();}catch(e){}
      npcEl.classList.remove('party'); if(gl3d)gl3d.party(false); danceEnd=0;
      clearTimeout(showTimer);
      setTimeout(function(){ showEl.hidden=true; },360); }
    if(showEl){ showEl.addEventListener('click',function(e){
        if(e.target===showSnd){ e.stopPropagation();
          showV.muted=!showV.muted; if(showSnd)showSnd.textContent=showV.muted?'🔇':'🔊';
          if(!showV.muted){ const pr=showV.play(); if(pr&&pr.catch)pr.catch(function(){}); }
          return; }
        closeDanceShow(); });
      showV.addEventListener('click',function(){ closeDanceShow(); }); }
    (function actLoop(){ setTimeout(function(){
      const now=performance.now(), t=L();
      const dbg=window.__actDbg=window.__actDbg||{ticks:0,acts:[],block:''}; dbg.ticks++;
      const wasSleepy=sleepy; sleepy=(now-lastUserT>90000);
      if(sleepy&&!wasSleepy&&!sleepShown){ sleepShown=true; npcEl.classList.add('sleepy');
        if(document.visibilityState==='visible'&&!talkEl.classList.contains('show')) talk(t.sleep||'Zzz…',3200); }
      if(!sleepy&&sleepShown){ sleepShown=false; npcEl.classList.remove('sleepy'); }
      if(engine&&!sleepy&&state==='idle'&&walkTarget==null&&danceEnd<=0&&document.visibilityState==='visible'
         &&!talkEl.classList.contains('show')&&now>=nextActT){
        const a=pickAct(); dbg.acts.push(a); doAct(a); }
      if(sleepy&&dbg.ticks%3===0)fx('zzz',1);
      else dbg.block=(engine?'':'noEngine|')+(sleepy?'sleepy|':'')+(state!=='idle'?'st:'+state:'')+(walkTarget!=null?'walking|':'')+(talkEl.classList.contains('show')?'talking|':'')+(now<nextActT?'wait':dbg.block||'');
      if(now>=nextActT) nextActT=now+(sleepy?30000:11000)*(0.7+Math.random()*.9);
      actLoop(); },1200); })();
    document.addEventListener('click',function(e){       // 项目偏好追踪
      const c=e.target&&e.target.closest&&e.target.closest('.proj'); if(!c)return;
      const cov=c.querySelector('.proj-cover');
      const key=(((cov?cov.textContent:c.textContent)||'').replace(/^[^\u4e00-\u9fa5A-Za-z0-9]+/,'').trim().slice(0,22))||'project';
      brain.d.clicks[key]=(brain.d.clicks[key]||0)+1; brain.save();
    },{passive:true});
    let W=innerWidth,H=innerHeight,x=0,y=0,vx=0,vy=0,state='idle',engine=false;
    let rot=0,rotTarget=0,stTurn=0,stCur=0,landT=-1,patT=-1,lastT=performance.now(),lastNpcFrame=0;
    const lowPowerNpc=matchMedia('(max-width: 640px)').matches||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4);
    // 移动端判定：触摸能力 OR 窄视口 —— 桌面浏览器缩窄窗口时也必须走探头态，
    // 否则 NPC 会以桌面自由抛掷模式（124×337px）压住文章正文。
    const touchDevice=('ontouchstart' in window)||navigator.maxTouchPoints>0||matchMedia('(pointer: coarse)').matches;
    const narrowView=matchMedia('(max-width: 900px)');
    const compactMode=touchDevice||narrowView.matches;
    let tapT=-1; // touch 模式下记录按下时刻，区分拍拍/长按舞王
    let gox=0,goy=0,dnX=0,dnY=0,dnT=0,moved=0,vel={x:0,y:0},lpx=0,lpy=0,lpt=0;
    let talkTimer=null,patCount=0; try{patCount=+localStorage.getItem('npc_pats')||0;}catch(e){}
    let danceStart=0,danceEnd=0,lastBeat=-1,waveT=0,nodT=0,mood='',moodT=0,zone='body',lastPatT=0,rapidN=0;
    function setMood(m,ms){ mood=m; moodT=performance.now()+(ms||1400);
      npcEl.classList.remove('m-angry','m-shy','m-dizzy'); if(m)npcEl.classList.add('m-'+m); }
    const FLY=['💙','🐋','✨','🩵','💫'];
    const pick=a=>a&&a.length?a[Math.floor(Math.random()*a.length)]:'';
    function L(){ const d=D[getLang()]; return (d&&d.splash&&d.splash.npcTalk)||{}; }
    function talk(msg,ms){ if(!msg)return;
      if(document.body.classList.contains('npc-peek')&&!document.body.classList.contains('npc-peek-open'))return; // 探头态不打断阅读
      talkEl.textContent=msg; talkEl.classList.add('show');
      clearTimeout(talkTimer); talkTimer=setTimeout(()=>talkEl.classList.remove('show'),ms||3200);
      requestAnimationFrame(placeTalk); }
    function placeTalk(){ const r=npcEl.getBoundingClientRect();
      if(document.body.classList.contains('npc-docked')){ // 探头态：只露小头，不弹气泡以免遮正文；点开探头后才显示
        if(!document.body.classList.contains('npc-peek-open')){ talkEl.classList.remove('show'); return; }
        const bw=talkEl.offsetWidth||Math.min(180,innerWidth-24);
        const cx=Math.max(bw/2+6,Math.min(innerWidth-bw/2-6,r.left+r.width*0.5));
        talkEl.style.position='fixed'; talkEl.style.left=cx+'px';
        talkEl.style.top=Math.max(talkEl.offsetHeight+8, r.top+4)+'px';
        talkEl.style.transform='translate(-50%,-100%)';
        return; }
      if(!engine){ talkEl.style.position='absolute'; talkEl.style.left='50%'; talkEl.style.top='52px'; return; }
      talkEl.style.position='fixed';
      const
          bw=talkEl.offsetWidth||Math.min(236,innerWidth-24),
          cx=r.left+r.width/2,top=r.top-8;
      const l=Math.max(bw/2+6,Math.min(innerWidth-bw/2-6,cx));
      const tp=Math.max(talkEl.offsetHeight+8,top);
      talkEl.style.left=l+'px'; talkEl.style.top=tp+'px'; }
    function fx(kind,n,yLo,yHi){ const r=npcEl.getBoundingClientRect();
      const M={heart:['💙','🐋','✨','🩵','💫'],star:['✨','💫','⭐'],note:['🎵','🎶'],anger:['💢','💥'],sweat:['💦','💧'],zzz:['💤'],poof:['💨','☁️']};
      const set=M[kind]||M.heart, lo=(yLo==null?.08:yLo), hi=(yHi==null?.35:yHi);
      for(let i=0;i<n;i++){ const s=document.createElement('span'); s.className='npc-fly';
        s.textContent=set[Math.floor(Math.random()*set.length)];
        s.style.left=(r.left+r.width*(0.12+Math.random()*0.76))+'px';
        s.style.top=(r.top+r.height*(lo+Math.random()*(hi-lo)))+'px';
        s.style.animationDelay=(i*90)+'ms'; s.style.fontSize=(13+Math.random()*11)+'px';
        document.body.appendChild(s);
        s.addEventListener('animationend',function(){this.remove();}); } }
    function hearts(n){ fx('heart',n); }
    /* ---- WebAudio 合成音效（零音频文件，借鉴 charlotty 方案） ---- */
    const sfx=(function(){ let ac=null;
      function ctx(){ if(!ac){ try{ ac=new (window.AudioContext||window.webkitAudioContext)(); }catch(e){} }
        if(ac&&ac.state==='suspended'){ try{ac.resume();}catch(e){} } return ac; }
      function tone(f0,f1,dur,type,vol){ const c=ctx(); if(!c)return;
        try{ const o=c.createOscillator(), g=c.createGain(); o.type=type||'sine';
          o.frequency.setValueAtTime(f0,c.currentTime);
          o.frequency.exponentialRampToValueAtTime(Math.max(30,f1),c.currentTime+dur);
          g.gain.setValueAtTime(vol||.1,c.currentTime);
          g.gain.exponentialRampToValueAtTime(.001,c.currentTime+dur);
          o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime+dur+.02); }catch(e){} }
      function noise(dur,vol){ const c=ctx(); if(!c)return;
        try{ const n=(c.sampleRate*dur)|0, b=c.createBuffer(1,n,c.sampleRate), d=b.getChannelData(0);
          for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);
          const s=c.createBufferSource(); s.buffer=b;
          const g=c.createGain(); g.gain.value=vol||.06; s.connect(g); g.connect(c.destination); s.start(); }catch(e){} }
      return { pat:function(){ tone(480,760,.11,'sine',.09); },
        land:function(){ tone(150,55,.13,'sine',.12); },
        spin:function(){ noise(.24,.08); tone(600,220,.2,'sine',.05); },
        boing:function(){ tone(280,880,.16,'triangle',.09); },
        beat:function(){ tone(130,50,.09,'square',.14); noise(.03,.04); },
        honk:function(){ tone(660,660,.09,'square',.11); setTimeout(function(){ tone(525,525,.15,'square',.11); },105); } };
    })();
    function pat(pzone){ patCount++; try{localStorage.setItem('npc_pats',patCount);}catch(e){}
      brain.d.pats++;
      const now=performance.now(), t=L(), zn=pzone||'body';
      (window.__patLog=window.__patLog||[]).push({n:patCount,zn:zn,gap:Math.round(now-lastPatT),rapid:rapidN});
      if(lastArm&&armPending){ brain.bump(lastArm, now-lastArmT<7000?1:-0.25); armPending=false; } // 台词吸引力反馈
      brain.save();
      if(now-lastPatT<200)rapidN++; else rapidN=0; lastPatT=now;
      if(rapidN>=4){ rapidN=0; setMood('angry',1500); fx('anger',5); sfx.boing(); patT=now;
        vy=-300; state='air'; npcEl.classList.add('air'); talk(pick(t.angry)||'',2600); return; }
      patT=now; vy=-330; state='air'; npcEl.classList.add('air');
      if(patCount===100||(patCount===500)||(patCount===2000)){ sfx.pat();
        if(patCount===100){ talk(t.old100,5600); fx('zzz',2); }
        else if(patCount===500){ talk(t.old500,5600); fx('poof',3,.7,.95); }
        else{ talk(t.old2000,5600); fx('poof',4,.7,.95); }
        return; }
      if(zn==='head'){ sfx.pat(); setMood('shy',1500); fx('heart',6); talk(pick(t.shy)||pick(t.pat),2600); return; }
      if(zn==='tail'){ sfx.boing(); fx('star',6);
        npcImg.classList.remove('spin'); void npcImg.offsetWidth; npcImg.classList.add('spin');
        if(gl3d)gl3d.spinNow(); talk(pick(t.tail)||pick(t.pat),2600); return; }
      sfx.pat();
      if(patCount%10===0){talk(t.egg,4200);hearts(8);}
      else if(patCount%15===0){talk(brainReport(),5400);hearts(6);}
      else if(patCount===5){talk(pickInfo(),4400);hearts(5);}
      else{talk(pick(t.pat),2600);hearts(4);} }
    npcEl.addEventListener('pointerdown',function(e){
      e.preventDefault(); poke();
      (window.__pdLog=window.__pdLog||[]).push({t:Math.round(performance.now()),x:e.clientX,y:e.clientY});
      const rz=npcEl.getBoundingClientRect(), zyy=(e.clientY-rz.top)/Math.max(1,rz.height);
      zone=zyy<.38?'head':(zyy>.72?'tail':'body');
      if(compactMode){ // 触屏/窄屏：不自由拖拽，记录按下时刻，松开时判定 拍拍/舞王
        tapT=performance.now(); danceEnd=0; npcEl.classList.remove('party'); if(gl3d)gl3d.party(false);
        return; }
      if(npcEl.parentNode!==document.body){ // 脱离 .splash-inner 的 transform 包含块，fixed 才等于视口坐标
        const r=npcEl.getBoundingClientRect();
        document.body.appendChild(npcEl);
        npcEl.style.position='fixed'; npcEl.style.left='0'; npcEl.style.top='0';
        npcEl.style.margin='0'; npcEl.style.width=r.width+'px'; npcEl.style.zIndex='10001';
        x=r.left; y=r.top; engine=true;
      }
      danceEnd=0; npcEl.classList.remove('party'); if(gl3d)gl3d.party(false);
      try{npcEl.setPointerCapture(e.pointerId);}catch(err){}
      state='grab'; npcEl.classList.add('grab'); npcEl.classList.remove('air');
      gox=e.clientX-x; goy=e.clientY-y; dnX=e.clientX; dnY=e.clientY; dnT=performance.now(); moved=0;
      vx=vy=0; vel.x=vel.y=0; lpx=e.clientX; lpy=e.clientY; lpt=dnT; });
    npcEl.addEventListener('pointermove',function(e){ if(state!=='grab'||compactMode)return;
      const now=performance.now(), dt=Math.max(8,now-lpt)/1000;
      x=e.clientX-gox; y=e.clientY-goy;
      x=Math.max(-60,Math.min(W-40,x)); y=Math.max(-80,Math.min(H-60,y));
      moved+=Math.abs(e.clientX-dnX)+Math.abs(e.clientY-dnY); dnX=e.clientX; dnY=e.clientY;
      vel.x=.7*vel.x+.3*(e.clientX-lpx)/dt; vel.y=.7*vel.y+.3*(e.clientY-lpy)/dt;
      lpx=e.clientX; lpy=e.clientY; lpt=now; });
    function release(){ 
      if(compactMode){ const dur=performance.now()-tapT; tapT=-1;
        if(dur>=550){ state='idle'; openDanceShow(true); return; }   // 长按=舞王 Live
        if(dur<400){ state='idle';
          // 探头态：短按先"探头出来"，再按才拍拍
          if(document.body.classList.contains('npc-peek')){
            if(document.body.classList.contains('npc-peek-open')){ window.__npcPlacePeek&&window.__npcPlacePeek(false); }
            else { window.__npcPlacePeek&&window.__npcPlacePeek(true); return; }
          }
          pat(zone); return; }             // 短按=拍拍
        state='idle'; return; }
      if(state!=='grab')return; npcEl.classList.remove('grab');
      const dur=performance.now()-dnT, t=L();
      (window.__relLog=window.__relLog||[]).push({dur:Math.round(dur),moved:Math.round(moved),zn:zone});
      if(moved<14&&dur>=550){ state='idle'; openDanceShow(true); return; }   // 长按=舞王 Live
      if(moved<12&&dur<400){ state='idle'; pat(zone); return; }
      vx=Math.max(-1600,Math.min(1600,vel.x)); vy=Math.max(-1600,Math.min(1600,vel.y));
      state='air'; npcEl.classList.add('air');
      if(Math.abs(vx)>700||Math.abs(vy)>700)fx('sweat',3);
      if(Math.abs(vx)>260||Math.abs(vy)>260){ if(Math.random()<.5)talk(t.drag,1600); } }
    npcEl.addEventListener('pointerup',release);
    npcEl.addEventListener('pointercancel',release);
    npcEl.addEventListener('dblclick',function(){
      openDanceShow(true); });
    npcEl.addEventListener('contextmenu',function(e){ e.preventDefault(); });
    addEventListener('resize',function(){ W=innerWidth; H=innerHeight; measureNpc(); });
    // 舞台待机转身：NPC 随鼠标位置 3D rotateY（仅未领养态；领养后由物理引擎接管）
    addEventListener('mousemove',function(e){ if(engine||!stageEl)return;
      const r=stageEl.getBoundingClientRect(); if(!r.width)return;
      stTurn=Math.max(-24,Math.min(24,(e.clientX-(r.left+r.width/2))/(r.width*2)*40)); },{passive:true});
    // 进主站时收编 NPC 为全站伴宠：桌面右下角可自由抛掷；触屏吸附右侧垂直居中，不乱动
    addEventListener('npc:adopt',function(){
      poke();
      document.body.classList.add('npc-adopted');
      if(npcEl.parentNode===document.body)return;
      const r=npcEl.getBoundingClientRect();
      const w=Math.min(r.width, compactMode?Math.min(132,r.width):170);
      document.body.appendChild(npcEl);
      npcEl.style.position='fixed'; npcEl.style.left='0'; npcEl.style.top='0';
      npcEl.style.margin='0'; npcEl.style.width=w+'px'; npcEl.style.zIndex='9988';
      if(compactMode){
        engine=false;
        // 探头吸附：只露小头（CSS .npc-peek 负责裁剪），不压正文
        document.body.classList.add('npc-peek');
        talkEl.classList.remove('show'); clearTimeout(talkTimer);   // 清掉入场时残留的气泡，避免遮正文
        x=innerWidth-52-4; y=Math.max(70,Math.round((innerHeight-62)/2));
        npcEl.style.opacity='0';
        npcEl.style.transform='translate3d('+x+'px,'+y+'px,0)';
        document.body.classList.add('npc-docked');
        requestAnimationFrame(function(){ requestAnimationFrame(function(){ npcEl.style.opacity='1'; }); });
        npcEl.classList.add('sp-arrive'); // 复用入场动画让吸附更自然
        // 入场动画的 to{transform:none} 会把定位 transform 覆盖掉，动画结束后必须移除 class
        npcEl.addEventListener('animationend',function h(e){
          if(e.animationName!=='npc-arrive') return;
          npcEl.classList.remove('sp-arrive');
          npcEl.removeEventListener('animationend',h);
          npcEl.style.transform='translate3d('+x+'px,'+y+'px,0)';
        });
        setTimeout(function(){   // 兜底：动画被 prefers-reduced-motion 关掉时也要归位
          if(npcEl.classList.contains('sp-arrive')){
            npcEl.classList.remove('sp-arrive');
            npcEl.style.transform='translate3d('+x+'px,'+y+'px,0)';
          }
        },1600);
        /* 点小头 → 整只探头出来（3.2s 或点别处自动缩回）；已在探头态则先缩回 */
        let peekTimer=0;
        function placePeek(open){
          document.body.classList.toggle('npc-peek-open',!!open);
          const w2=open?(npcEl.offsetWidth||132):52, h2=open?(npcEl.offsetHeight||224):62;
          x=innerWidth-w2-(open?6:4); y=Math.max(70,Math.round((innerHeight-h2)/2));
          npcEl.style.transform='translate3d('+x+'px,'+y+'px,0)';
          clearTimeout(peekTimer);
          if(open) peekTimer=setTimeout(function(){ placePeek(false); },3200);
          placeTalk();
        }
        window.__npcPlacePeek=placePeek;
        document.addEventListener('pointerdown',function(e){
          if(document.body.classList.contains('npc-peek-open')&&!npcEl.contains(e.target)) placePeek(false);
        },true);
      } else {
        engine=true;
        x=innerWidth-w-22; y=innerHeight-npcEl.offsetHeight-4;
        npcEl.style.transform='translate3d('+x+'px,'+y+'px,0)';
      }
      /* 视口跨过 900px 时切换形态：窄屏用探头（不遮正文），宽屏用自由抛掷 */
      narrowView.addEventListener('change',function(e){
        const nowCompact=e.matches;
        document.body.classList.toggle('npc-docked',nowCompact);
        document.body.classList.toggle('npc-peek',nowCompact);
        document.body.classList.remove('npc-peek-open');
        engine=!nowCompact;
        if(nowCompact){
          npcEl.style.width=Math.min(npcEl.offsetWidth||132,132)+'px'; measureNpc();
          x=innerWidth-52-4; y=Math.max(70,Math.round((innerHeight-62)/2));
          npcEl.style.transform='translate3d('+x+'px,'+y+'px,0)';
          talkEl.classList.remove('show');
        }else{
          npcEl.style.width=Math.min(npcEl.offsetWidth||170,170)+'px'; measureNpc();
          x=innerWidth-170-22; y=innerHeight-npcEl.offsetHeight-4;
          npcEl.style.transform='translate3d('+x+'px,'+y+'px,0)';
        }
      });
    });
    /* 2D-first：不再让 Three.js/GLB 阻塞首屏，保留相同交互接口。 */

    const gl3d={ready:false,pose:function(){},spinNow:function(){},party:function(){},stats:function(){return null;}};
    /* 尺寸缓存：避免 rAF 每帧强制同步布局（layout thrashing），250ms 节流 + 事件即时重测 */
    let npcW=132,npcH=224,lastMeasure=-1e9;
    function measureNpc(){ npcW=npcEl.offsetWidth||132; npcH=npcEl.offsetHeight||224; }
    (function frame(t){
      requestAnimationFrame(frame);
      if(document.visibilityState!=='visible')return;
      if(lowPowerNpc&&t-lastNpcFrame<32)return;
      lastNpcFrame=t;
      const dt=Math.min(.032,(t-lastT)/1000)||.016; lastT=t;
      if(t-lastMeasure>250){ measureNpc(); lastMeasure=t; }
      const w=npcW, h=npcH, groundY=H-h-4;
      if(engine){
        if(state==='air'){ vy+=2500*dt; x+=vx*dt; y+=vy*dt;
          if(x<4){x=4;vx=Math.abs(vx)*.5;}
          if(x>W-w-4){x=W-w-4;vx=-Math.abs(vx)*.5;}
          if(y<6){y=6;vy=Math.abs(vy)*.3;}
          if(y>=groundY){ y=groundY;
            const iv=vy;
            if(Math.abs(vy)>340){ vy=-vy*.42; vx*=.72; landT=t; sfx.land(); fx('poof',2,.7,.95); }
            else{ vy=0; vx=0; state='idle'; npcEl.classList.remove('air'); landT=t;
              if(Math.abs(iv)>820){ setMood('dizzy',1800); fx('star',5); talk(pick(L().dizzy)||'',2400); }
              if(walkTarget==null&&patT<0&&Math.random()<.35)talk(L().land,1800); } } }
        if(state==='idle'){
          var coast=Math.exp(-2.8*dt); vx*=coast; vy*=coast;
          if(Math.hypot(vx,vy)>2){ x+=vx*dt; y+=vy*dt; }
          else { vx=vy=0; y+=(groundY-y)*.035; }
          rotTarget*=.92;
        }
        rot+=((state==='grab'?Math.max(-14,Math.min(14,vel.x*.012)):(state==='air'?Math.max(-16,Math.min(16,vx*.014)):rotTarget))-rot)*.15;
        let sx=1,sy=1,p;
        p=(t-landT)/320; if(p>=0&&p<1){ const k=1-p; sy=1-.18*k*k; sx=1+.14*k*k; }
        p=(t-patT)/300; if(p>=0&&p<1){ const k=1-p; sy=1+.1*k; sx=1-.08*k; }
        const glOn=gl3d&&gl3d.ready;
        /* 表演层：舞蹈节拍 / 挥手 / 点头 / 情绪姿态（视频级动作语言） */
        let dYw=0,dZ=0,dP=0,dSx=1,dSy=1,dB2=0;
        if(danceEnd>0){
          if(t<danceEnd){ const p=t-danceStart, beat=Math.floor(p/500)%8, bp=(p%500)/500, env=Math.sin(Math.PI*bp);
            if(beat!==lastBeat){ lastBeat=beat; if(beat%2===0)sfx.beat(); if(beat===0||beat===4)fx('note',2); }
            dSy=1-.09*env; dSx=1+.05*env; dB2=8*env;
            dYw=(beat===1?-22:beat===3?22:0)*env+(beat===5?Math.sin(bp*Math.PI*2)*26:0);
            dZ=(beat===2?-12:beat===7?12:0)*env;
          } else { danceEnd=0; npcEl.classList.remove('party'); if(gl3d)gl3d.party(false); } }
        if(waveT>0&&t-waveT<2000){ const wp=(t-waveT)/1000; dYw+=Math.sin(wp*Math.PI*3)*13; dZ+=Math.sin(wp*Math.PI*3)*9; }
        if(nodT>0&&t-nodT<1400){ const np=(t-nodT)/1400; dP=Math.sin(np*Math.PI*2)*9; }
        if(mood&&t>moodT){ mood=''; }
        let mSx=1,mSy=1,mZ=0;
        if(mood==='shy'){ mZ=8; mSx=.982; }
        else if(mood==='angry'){ mZ=Math.sin(t*.055)*2.5; }
        else if(mood==='dizzy'){ dYw+=Math.sin(t*.008)*15; dZ+=Math.sin(t*.013)*5; }
        npcEl.style.transform='translate3d('+x+'px,'+(y-(dB2||0))+'px,0) rotate('+((glOn?0:rot)+dYw+dZ+(mZ||0)).toFixed(2)+'deg) scale('+((sx*dSx*mSx)).toFixed(3)+','+((sy*dSy*mSy)).toFixed(3)+')';
        const airH=Math.max(0,groundY-y);
        if(glOn){ gl3d.pose(((rot+dYw+dZ+(mZ||0))*(Math.PI/180)), (state==='air'?Math.max(-.3,Math.min(.3,-vy*.00035)):0)+dP*(Math.PI/180));
          if(mirrorEl) mirrorEl.style.opacity=0;
          if(backlightEl) backlightEl.style.opacity=0; }
        else if(mirrorEl) mirrorEl.style.opacity=Math.max(.08,.3-airH/2600).toFixed(2);
        if(talkEl.classList.contains('show'))placeTalk();
      }
      if(stageEl){ let lean;
        if(state==='grab'||state==='air') lean=Math.max(-26,Math.min(26,(state==='grab'?vel.x:vx)*0.02));
        else if(engine) lean=0;
        else { stCur+=(stTurn-stCur)*.08; lean=stCur; }
        if(gl3d&&gl3d.ready&&!engine) gl3d.pose(stCur*(Math.PI/180),0);
        stageEl.style.transform='rotateX('+(-3-Math.abs(lean)*0.1).toFixed(1)+'deg) rotateY('+lean.toFixed(1)+'deg)'; }
    })(performance.now());
    setTimeout(function(){ const t=L();
      let line=(brain.d.visits>1&&t.hiBack)?t.hiBack.replace('{n}',brain.d.visits):pick(t.hi);
      if(line)talk(line,4600); },1200);
  }
})();
