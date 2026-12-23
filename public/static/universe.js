(function () {
  'use strict';
  const profile = {
    name: 'Harsh Mishra',
    email: 'mishraharsh4353@gmail.com',
    github: 'https://github.com/harshmishra048',
    linkedin: 'https://www.linkedin.com/in/mishraharsh4353',
    resume: '/static/Harsh_Resume.pdf',
    location: 'Satna, Madhya Pradesh, India',
    degree: 'B.Tech. Computer Science & Engineering',
    university: 'A.K.S. University',
    graduation: 'Expected June 2027',
    cgpa: '8.08 / 10'
  };
  const projects = [
    { id:'medample', name:'MedAmple', category:'Full Stack', type:'Healthcare & diagnostics platform', subtitle:'Healthcare services, brought together.', description:'A smart healthcare platform for medicine services and diagnostic booking, designed to make essential services easier to access.', contribution:'Full-stack development for a freelance client project, including application workflows, authentication, integrations and deployment.', tags:['React','Node.js','Express','MongoDB','Cashfree','Cloudinary'], features:['Medicine services and diagnostic booking','Role-based access and secure authentication','Cashfree payment integration and invoices','Cloudinary media handling','Responsive user experience'] },
    { id:'legacysphere', name:'LegacySphere', category:'Full Stack', type:'University community platform', subtitle:'Connections that go further.', description:'An alumni ecosystem connecting students, alumni, professors, recruiters and the university through mentorship and shared opportunities.', contribution:'Product design and frontend development, with a Supabase and PostgreSQL data model, authentication and row-level security.', tags:['React','Vite','Tailwind CSS','Supabase','PostgreSQL'], features:['Role-based community spaces','Mentorship, events and opportunities','Profiles, announcements and messaging','Badges and engagement features','Supabase authentication and row-level security'] },
    { id:'suri', name:'SURI', category:'AI & ML', type:'Assistive technology concept', subtitle:'A world beyond words.', description:'An accessibility-focused concept exploring AI and computer vision to support sign-language-based communication.', contribution:'Concept development and application work focused on assistive technology and accessible communication.', tags:['AI','Computer Vision','Accessibility'], features:['Sign-language communication concept','AI and computer-vision exploration','Accessibility-first product direction'] },
    { id:'expressions', name:'Face Expression Recognition', category:'AI & ML', type:'Machine-learning application', subtitle:'Understanding expressions.', description:'A computer-vision application exploring facial-expression detection and classification.', contribution:'Application development and machine-learning experimentation using Python and computer-vision concepts.', tags:['Python','Machine Learning','Computer Vision'], features:['Facial-expression detection','Expression classification','Computer-vision processing'] }
  ];
  const skills = {
    'Frontend':['React.js','Vite','JavaScript','TypeScript','HTML5','CSS3','Tailwind CSS','Bootstrap','Framer Motion','React Native','Angular'],
    'Backend':['Node.js','Express.js','REST APIs','Authentication','Middleware','CORS','Mongoose','PHP','Laravel'],
    'Data & storage':['MongoDB','SQL','MySQL','SQL Server','PostgreSQL','Supabase'],
    'AI & automation':['AI API Integration','Python','Machine Learning Fundamentals','Computer Vision','Prompt Engineering','Workflow Automation'],
    'Tools & platforms':['Git','GitHub','Postman','Cloudinary','Vercel','Render','WordPress','Shopify','Figma','Canva','SEO']
  };
  const experience = [
    { role:'Full Stack Developer Intern', company:'IBM SkillsBuild', duration:'2 months', description:'Worked across frontend and backend components for web applications, including interface development, API integration, application logic and testing.', tags:['JavaScript','API integration','Full stack'] },
    { role:'WordPress & Shopify Developer', company:'DevelopersLife.in', duration:'6 months', description:'Built and customized responsive WordPress and Shopify websites, with attention to integrations, performance and SEO-friendly structure.', tags:['WordPress','Shopify','SEO'] },
    { role:'Freelance Web Developer & Graphic Designer', company:'Independent', duration:'Freelance', description:'Delivered web and design work for client needs, covering requirements, UI development, integrations, optimization and deployment.', tags:['Web development','UI/UX','Graphic design'] }
  ];
  const achievements = ['4th Rank — National Conference Poster Presentation','Campus Mantri — GeeksforGeeks','Research paper published — IJAIRRE','Participant — Smart India Hackathon','Leadership Award — Team Management'];
  const certifications = ['Python & Data Structures — Udemy, Hitesh Choudhary','Full-Stack Web Development — University Certification','Microsoft Certification Program — University'];
  const root = document.getElementById('root');
  if (!root) return;
  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c];
    });
  }
  function tags(items) {
    return items.map(function (item) { return '<span class="u-tag">' + esc(item) + '</span>'; }).join('');
  }
  function projectCard(p, i) {
    return '<article class="u-project-card reveal" data-category="' + esc(p.category) + '" style="--i:' + i + '">' +
      '<button class="u-project-open" type="button" data-project="' + esc(p.id) + '">' +
      '<span class="u-project-art art-' + esc(p.id) + '"><i class="u-art-ring ring-a"></i><i class="u-art-ring ring-b"></i><b>' + esc(p.name === 'Face Expression Recognition' ? 'FX' : p.name.slice(0,2).toUpperCase()) + '</b><small>' + (p.category === 'AI & ML' ? 'INTELLIGENCE SYSTEM' : 'PRODUCT ENGINEERING') + '</small></span>' +
      '<span class="u-project-info"><small>' + esc(p.type) + '</small><strong>' + esc(p.name) + '<i>↗</i></strong><span>' + esc(p.description) + '</span><span class="u-tags">' + tags(p.tags.slice(0,4)) + '</span></span></button></article>';
  }
  root.innerHTML = [
    '<div class="u-shell">',
    '<header class="u-header"><a class="u-brand" href="#top"><span class="u-mark">H<span>.</span>M</span><span>HARSH MISHRA<small>DEVELOPER UNIVERSE</small></span></a>',
    '<button class="u-menu" type="button" aria-label="Toggle navigation" aria-expanded="false"><i></i><i></i></button>',
    '<nav class="u-nav" aria-label="Main navigation"><a href="#about">About</a><a href="#work">Projects</a><a href="#stack">Tech stack</a><a href="#journey">Journey</a><a href="#contact">Contact</a></nav>',
    '<div class="u-head-actions"><button class="u-theme" type="button" title="Switch colour theme" aria-label="Switch colour theme">☼</button><a class="u-head-cta" href="#contact">Let’s talk <span>↗</span></a></div></header>',
    '<main id="top">',
    '<section class="u-hero"><div class="u-hero-copy"><div class="u-status"><i></i> OPEN TO INTERNSHIP & ENTRY-LEVEL OPPORTUNITIES</div><p class="u-eyebrow">FULL-STACK DEVELOPER <span>•</span> COMPUTER SCIENCE ENGINEERING</p><h1>Turning ideas into <em>digital worlds.</em></h1><p class="u-intro">I’m Harsh — a developer who enjoys building useful products, thoughtful interfaces and technology that solves real problems.</p><div class="u-actions"><a class="u-button primary" href="#work">Explore my work <span>↘</span></a><a class="u-button quiet" href="' + profile.resume + '" target="_blank" rel="noopener">View resume <span>↗</span></a></div><div class="u-meta"><span><i></i>' + esc(profile.location) + '</span><span>AVAILABLE FOR THE NEXT CHALLENGE</span></div></div>',
    '<div class="u-visual" aria-label="Interactive 3D planet and orbital paths"><div class="u-visual-grid"></div><div class="u-visual-glow"></div><div class="u-fallback-globe"></div><canvas id="u-canvas" aria-hidden="true"></canvas><div class="u-orbit-label one"><small>01 / BUILD</small><b>Ideas into products</b></div><div class="u-orbit-label two"><small>02 / CONNECT</small><b>People & technology</b></div><div class="u-visual-caption"><span>INTERACTIVE WEBGL SCENE</span><span>MOVE POINTER TO EXPLORE</span></div></div><div class="u-hero-index"><span>SCROLL TO EXPLORE</span><i></i><span>01 — 07</span></div></section>',
    '<section class="u-section" id="about"><div class="u-label"><span>01</span> THE PERSON BEHIND THE PIXELS</div><div class="u-about-grid"><div class="reveal"><p class="u-eyebrow">A LITTLE ABOUT ME</p><h2>Curiosity is my compass.<br><em>Building is my language.</em></h2></div><div class="u-about-copy reveal"><p>I’m a Computer Science & Engineering student at A.K.S. University and a full-stack developer focused on the MERN ecosystem. I enjoy taking an idea from its first sketch to a working, deployed experience.</p><p>Alongside web development, I explore AI integrations, automation and accessible technology. I value clear thinking, steady learning and building things that are genuinely useful.</p><div class="u-facts"><div><small>BASED IN</small><b>' + esc(profile.location) + '</b></div><div><small>EDUCATION</small><b>' + esc(profile.degree) + '</b></div><div><small>GRADUATION</small><b>' + esc(profile.graduation) + '</b></div></div></div></div></section>',
    '<section class="u-section u-work" id="work"><div class="u-label"><span>02</span> SELECTED WORK & EXPERIMENTS</div><div class="u-section-heading reveal"><div><p class="u-eyebrow">MADE WITH PURPOSE</p><h2>Projects from my <em>universe.</em></h2></div><p>Products, experiments and concepts shaped by curiosity, problem-solving and a little persistence.</p></div><div class="u-filters" role="group" aria-label="Filter projects"><button class="active" data-filter="All" type="button">All projects <span>04</span></button><button data-filter="Full Stack" type="button">Full stack</button><button data-filter="AI & ML" type="button">AI & ML</button></div><div class="u-project-grid">' + projects.map(projectCard).join('') + '</div><div class="u-work-note"><b>↗</b><p>Project-specific demo and repository links are not listed unless verified. Visit my GitHub profile to explore available public repositories.</p><a href="' + profile.github + '" target="_blank" rel="noopener">GitHub profile ↗</a></div></section>',
    '<section class="u-section" id="stack"><div class="u-label"><span>03</span> TOOLS I WORK WITH</div><div class="u-section-heading reveal"><div><p class="u-eyebrow">THE DEVELOPER TOOLKIT</p><h2>My stack, <em>still evolving.</em></h2></div><p>Tools are only part of the process. I focus on understanding the problem, choosing a sensible approach and learning what the product needs.</p></div><div class="u-skills">' + Object.entries(skills).map(function (entry, i) {
      return '<article class="u-skill-group reveal"><div><small>' + String(i+1).padStart(2,'0') + '</small><h3>' + esc(entry[0]) + '</h3></div><p>' + tags(entry[1]) + '</p></article>';
    }).join('') + '</div></section>',
    '<section class="u-section u-journey" id="journey"><div class="u-label"><span>04</span> EXPERIENCE & LEARNING</div><div class="u-journey-grid"><div class="u-journey-intro reveal"><p class="u-eyebrow">THE PATH SO FAR</p><h2>Every build adds <em>a new perspective.</em></h2><p>From structured internship work to client projects, each experience has taught me to think beyond just writing code.</p><div class="u-education"><span>EDU</span><div><small>EDUCATION</small><b>' + esc(profile.degree) + '</b><p>' + esc(profile.university) + ' · ' + esc(profile.graduation) + '</p></div><strong>' + esc(profile.cgpa) + '</strong></div></div><div class="u-timeline">' + experience.map(function (item, i) {
      return '<article class="u-timeline-item reveal"><span class="u-timeline-number">' + String(i+1).padStart(2,'0') + '</span><div class="u-timeline-meta"><span>' + esc(item.company) + '</span><span>' + esc(item.duration) + '</span></div><h3>' + esc(item.role) + '</h3><p>' + esc(item.description) + '</p><div class="u-tags">' + tags(item.tags) + '</div></article>';
    }).join('') + '</div></div></section>',
    '<section class="u-section u-credentials"><div class="u-credential-grid"><div class="reveal"><div class="u-label"><span>05</span> CERTIFICATIONS</div><h2>Learning that <em>keeps moving.</em></h2><div class="u-credential-list">' + certifications.map(function (x) { return '<div><i>↗</i><p>' + esc(x) + '</p></div>'; }).join('') + '</div></div><div class="reveal"><div class="u-label"><span>06</span> HIGHLIGHTS</div><h2>Small milestones.<br><em>Meaningful momentum.</em></h2><div class="u-credential-list">' + achievements.map(function (x) { return '<div><i>✳</i><p>' + esc(x) + '</p></div>'; }).join('') + '</div></div></div></section>',
    '<section class="u-contact" id="contact"><div class="u-contact-orbit"></div><div class="u-label"><span>07</span> THE NEXT CONNECTION</div><div class="u-contact-content reveal"><p class="u-eyebrow">HAVE A PROJECT OR OPPORTUNITY?</p><h2>Let’s make something <em>meaningful.</em></h2><p>I’m open to internships, entry-level roles, freelance projects and conversations with people building useful things.</p><div class="u-actions"><a class="u-button primary" href="mailto:' + profile.email + '?subject=Let%27s%20connect">Start a conversation <span>↗</span></a><button class="u-button outline" type="button" data-copy-email>Copy email <span>⧉</span></button></div><small class="u-copy-feedback" role="status" aria-live="polite"></small></div><div class="u-contact-links"><a href="' + profile.github + '" target="_blank" rel="noopener">GitHub ↗</a><a href="' + profile.linkedin + '" target="_blank" rel="noopener">LinkedIn ↗</a><a href="mailto:' + profile.email + '">' + profile.email + '</a></div></section>',
    '</main><footer class="u-footer"><a href="#top">HM<span>.</span></a><span>DESIGNED & BUILT WITH CURIOSITY.</span><span>© <b id="u-year"></b> HARSH MISHRA</span><a href="#top">BACK TO TOP ↑</a></footer>',
    '<dialog class="u-dialog" id="u-dialog"><form method="dialog"><button class="u-dialog-close" aria-label="Close project details">×</button></form><div id="u-dialog-content"></div></dialog></div>'
  ].join('');

  document.getElementById('u-year').textContent = new Date().getFullYear();
  const nav = document.querySelector('.u-nav');
  const menu = document.querySelector('.u-menu');
  menu.addEventListener('click', function () {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  });
  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      menu.setAttribute('aria-expanded', 'false');
      nav.classList.remove('open');
    });
  });

  const themeButton = document.querySelector('.u-theme');
  let theme = 'dark';
  try { theme = localStorage.getItem('harsh-universe-theme') || 'dark'; } catch (error) {}
  document.documentElement.setAttribute('data-universe-theme', theme);
  themeButton.addEventListener('click', function () {
    theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-universe-theme', theme);
    themeButton.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    try { localStorage.setItem('harsh-universe-theme', theme); } catch (error) {}
  });

  document.querySelectorAll('[data-filter]').forEach(function (button) {
    button.addEventListener('click', function () {
      const filter = button.getAttribute('data-filter');
      document.querySelectorAll('[data-filter]').forEach(function (other) { other.classList.toggle('active', other === button); });
      document.querySelectorAll('.u-project-card').forEach(function (card) {
        card.hidden = !(filter === 'All' || card.getAttribute('data-category') === filter);
      });
    });
  });

  const dialog = document.getElementById('u-dialog');
  const dialogContent = document.getElementById('u-dialog-content');
  dialogContent.className = 'u-dialog-content';
  document.querySelectorAll('[data-project]').forEach(function (button) {
    button.addEventListener('click', function () {
      const project = projects.find(function (p) { return p.id === button.getAttribute('data-project'); });
      if (!project) return;
      dialogContent.innerHTML = '<p class="u-eyebrow">' + esc(project.type) + '</p><h2>' + esc(project.name) + '</h2><p class="u-dialog-subtitle">' + esc(project.subtitle) + '</p><p class="u-dialog-copy">' + esc(project.description) + '</p><h3>My contribution</h3><p class="u-dialog-copy">' + esc(project.contribution) + '</p><h3>What it includes</h3><ul>' + project.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul><div class="u-tags">' + tags(project.tags) + '</div><a class="u-button primary" href="' + profile.github + '" target="_blank" rel="noopener">Explore GitHub profile ↗</a>';
      if (dialog.showModal) dialog.showModal(); else dialog.setAttribute('open', '');
    });
  });
  dialog.addEventListener('click', function (event) { if (event.target === dialog && dialog.close) dialog.close(); });

  const copy = document.querySelector('[data-copy-email]');
  const feedback = document.querySelector('.u-copy-feedback');
  copy.addEventListener('click', async function () {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(profile.email);
      } else {
        const input = document.createElement('textarea');
        input.value = profile.email;
        input.setAttribute('readonly', '');
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        const ok = document.execCommand('copy');
        input.remove();
        if (!ok) throw new Error('Clipboard unavailable');
      }
      feedback.textContent = 'Email address copied.';
    } catch (error) { feedback.textContent = 'Email me at ' + profile.email; }
  });

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(function (item) { observer.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add('visible'); });
  }

  init3DScene();

  function init3DScene() {
    const canvas = document.getElementById('u-canvas');
    const visual = document.querySelector('.u-visual');
    if (!canvas || !visual) return;
    let gl;
    try {
      gl = canvas.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'low-power' }) || canvas.getContext('experimental-webgl');
    } catch (error) { gl = null; }
    if (!gl) { visual.classList.add('no-webgl'); return; }

    const vs = [
      'attribute vec3 aPosition;', 'attribute vec3 aNormal;', 'attribute vec3 aColor;',
      'uniform mat4 uMvp;', 'uniform mat4 uModel;', 'uniform float uPointSize;',
      'varying vec3 vNormal;', 'varying vec3 vColor;',
      'void main(void){ gl_Position=uMvp*vec4(aPosition,1.0); gl_PointSize=uPointSize; vNormal=normalize((uModel*vec4(aNormal,0.0)).xyz); vColor=aColor; }'
    ].join('\n');
    const fs = [
      'precision mediump float;', 'uniform float uPointMode;', 'varying vec3 vNormal;', 'varying vec3 vColor;',
      'void main(void){',
      'if(uPointMode>0.5){ vec2 p=gl_PointCoord-vec2(0.5); float a=1.0-smoothstep(0.12,0.5,length(p)); gl_FragColor=vec4(vColor,a); }',
      'else { vec3 n=normalize(vNormal); vec3 l=normalize(vec3(-0.55,0.72,1.0)); float d=max(dot(n,l),0.0); float rim=pow(1.0-max(dot(n,vec3(0.0,0.0,1.0)),0.0),2.5); vec3 c=vColor*(0.34+d*0.88)+vec3(0.035,0.24,0.42)*rim*0.72; gl_FragColor=vec4(c,1.0); }',
      '}'
    ].join('\n');

    function shader(type, source) {
      const item = gl.createShader(type);
      gl.shaderSource(item, source);
      gl.compileShader(item);
      if (!gl.getShaderParameter(item, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(item) || 'Shader compile failed');
      return item;
    }
    let program;
    try {
      program = gl.createProgram();
      gl.attachShader(program, shader(gl.VERTEX_SHADER, vs));
      gl.attachShader(program, shader(gl.FRAGMENT_SHADER, fs));
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) || 'Program link failed');
    } catch (error) { visual.classList.add('no-webgl'); return; }
    gl.useProgram(program);

    const loc = {
      p:gl.getAttribLocation(program,'aPosition'), n:gl.getAttribLocation(program,'aNormal'),
      c:gl.getAttribLocation(program,'aColor'), mvp:gl.getUniformLocation(program,'uMvp'),
      model:gl.getUniformLocation(program,'uModel'), point:gl.getUniformLocation(program,'uPointSize'),
      mode:gl.getUniformLocation(program,'uPointMode')
    };
    function geometry(pos,norm,col,mode) {
      function buffer(data) {
        const b = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER,b);
        gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);
        return b;
      }
      return {pos:buffer(pos),norm:buffer(norm),col:buffer(col),count:pos.length/3,mode:mode};
    }
    function planetMesh(rows,cols) {
      const pos=[],norm=[],col=[];
      function vertex(lat,lon) {
        const x=Math.cos(lat)*Math.cos(lon), y=Math.sin(lat), z=Math.cos(lat)*Math.sin(lon);
        pos.push(x,y,z); norm.push(x,y,z);
        const terrain=Math.sin(lon*2.75+Math.sin(lat*5.1))*0.44+Math.cos(lon*4.4-lat*2.8)*0.31+Math.sin(lon*7.2+lat*8)*0.16;
        const land=terrain>0.23 && Math.abs(lat)<1.28;
        if(land) col.push(0.35+Math.max(0,terrain)*0.13,0.73+Math.max(0,terrain)*0.12,0.76+Math.max(0,terrain)*0.11);
        else { const depth=Math.max(0,Math.cos(lat)); col.push(0.035+depth*0.035,0.21+depth*0.15,0.39+depth*0.24); }
      }
      for(let r=0;r<rows;r++){
        const a=-Math.PI/2+Math.PI*r/rows, b=-Math.PI/2+Math.PI*(r+1)/rows;
        for(let c=0;c<cols;c++){
          const x=Math.PI*2*c/cols, y=Math.PI*2*(c+1)/cols;
          vertex(a,x);vertex(b,x);vertex(a,y);vertex(a,y);vertex(b,x);vertex(b,y);
        }
      }
      return geometry(pos,norm,col,gl.TRIANGLES);
    }
    function ringMesh(radius,count) {
      const pos=[],norm=[],col=[];
      for(let i=0;i<=count;i++){const a=Math.PI*2*i/count;pos.push(Math.cos(a)*radius,Math.sin(a)*radius,0);norm.push(0,0,1);col.push(0.23,0.78,0.88);}
      return geometry(pos,norm,col,gl.LINE_STRIP);
    }
    function starMesh(count) {
      const pos=[],norm=[],col=[]; let seed=98431;
      function rand(){seed=(seed*16807)%2147483647;return(seed-1)/2147483646;}
      for(let i=0;i<count;i++){const a=rand()*Math.PI*2,z=rand()*2-1,r=4.2+rand()*6.2,s=Math.sqrt(1-z*z);pos.push(Math.cos(a)*s*r,z*r,Math.sin(a)*s*r);norm.push(0,0,1);const c=rand();col.push(0.62+c*0.35,0.76+c*0.22,0.88+c*0.12);}
      return geometry(pos,norm,col,gl.POINTS);
    }
    function identity(){return [1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];}
    function mul(a,b){
      const out=new Array(16);
      for(let c=0;c<4;c++)for(let r=0;r<4;r++)out[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];
      return out;
    }
    function rx(a){const c=Math.cos(a),s=Math.sin(a);return[1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1];}
    function ry(a){const c=Math.cos(a),s=Math.sin(a);return[c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1];}
    function move(x,y,z){return[1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1];}
    function perspective(fov,aspect,near,far){
      const f=1/Math.tan(fov/2),range=1/(near-far);
      return[f/aspect,0,0,0,0,f,0,0,0,0,(near+far)*range,-1,0,0,near*far*2*range,0];
    }
    const planet=planetMesh(46,88), backRing=ringMesh(1.38,220), frontRing=ringMesh(1.49,220), stars=starMesh(440);
    const moon=geometry([0,0,0],[0,0,1],[0.68,0.92,1],gl.POINTS);
    function draw(mesh,mvp,model,pointMode,size){
      gl.bindBuffer(gl.ARRAY_BUFFER,mesh.pos);gl.enableVertexAttribArray(loc.p);gl.vertexAttribPointer(loc.p,3,gl.FLOAT,false,0,0);
      gl.bindBuffer(gl.ARRAY_BUFFER,mesh.norm);gl.enableVertexAttribArray(loc.n);gl.vertexAttribPointer(loc.n,3,gl.FLOAT,false,0,0);
      gl.bindBuffer(gl.ARRAY_BUFFER,mesh.col);gl.enableVertexAttribArray(loc.c);gl.vertexAttribPointer(loc.c,3,gl.FLOAT,false,0,0);
      gl.uniformMatrix4fv(loc.mvp,false,new Float32Array(mvp));gl.uniformMatrix4fv(loc.model,false,new Float32Array(model));
      gl.uniform1f(loc.mode,pointMode?1:0);gl.uniform1f(loc.point,size||2);gl.drawArrays(mesh.mode,0,mesh.count);
    }
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let px=0,py=0,frame=0,start=performance.now(),w=0,h=0;
    function resize(){
      const rect=visual.getBoundingClientRect(), ratio=Math.min(window.devicePixelRatio||1,1.5);
      w=Math.max(1,Math.floor(rect.width*ratio));h=Math.max(1,Math.floor(rect.height*ratio));
      if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h);}
    }
    visual.addEventListener('pointermove',function(e){const r=visual.getBoundingClientRect();px=((e.clientX-r.left)/r.width-0.5)*2;py=((e.clientY-r.top)/r.height-0.5)*2;},{passive:true});
    visual.addEventListener('pointerleave',function(){px=0;py=0;});
    function render(now){
      resize();
      const t=reduced?0:(now-start)/1000;
      const model=mul(ry(t*0.16+px*0.32),rx(0.24+py*0.16));
      const view=move(0,0,-4.35);
      const proj=perspective(Math.PI/3.1,w/Math.max(h,1),0.1,60);
      const vp=mul(proj,view), tilt=mul(model,rx(0.82));
      gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.useProgram(program);
      draw(stars,vp,identity(),true,2.1);
      draw(backRing,mul(vp,tilt),tilt,false,1);
      draw(planet,mul(vp,model),model,false,1);
      draw(frontRing,mul(vp,tilt),tilt,false,1);
      const a=t*0.42, moonModel=mul(model,move(Math.cos(a)*1.72,Math.sin(a)*0.28,Math.sin(a)*1.25));
      draw(moon,mul(vp,moonModel),moonModel,true,6);
      if(!reduced)frame=window.requestAnimationFrame(render);
    }
    visual.classList.add('webgl-ready');
    frame=window.requestAnimationFrame(render);
    document.addEventListener('visibilitychange',function(){
      if(document.hidden&&frame){window.cancelAnimationFrame(frame);frame=0;}
      else if(!document.hidden&&!reduced&&!frame)frame=window.requestAnimationFrame(render);
    });
    window.addEventListener('resize',function(){resize();if(reduced)render(performance.now());},{passive:true});
    canvas.addEventListener('webglcontextlost',function(event){event.preventDefault();window.cancelAnimationFrame(frame);visual.classList.add('no-webgl');});
  }
})();