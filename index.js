

const clientInfo={
dubreuil:{title:"Group Dubreuil — Retail search & tagging",body:"Implemented a retail search catalog using BigQuery and set up server-side tagging infrastructure with Cloud Run.",stack:"BIGQUERY · CLOUD RUN · SEARCH CATALOG · SERVER-SIDE TAGGING"},
elis:{title:"ELIS — Legacy data platform evolution",body:"Analyzed and gained expertise in a legacy data platform built on Azure Synapse, while maintaining and evolving the solution using dbt.",stack:"AZURE SYNAPSE · DBT"},
chanel:{title:"Chanel — Fabric CI/CD & ETL automation",body:"Implemented CI/CD pipelines on Microsoft Fabric to synchronize workspaces and Git branches through APIs. Streamlined ETL workflows from workspace initialization through parameterization and deployment.",stack:"MICROSOFT FABRIC · PYTHON · PYSPARK · AZURE PIPELINES · POWERSHELL"},
sonepar:{title:"Sonepar — Databricks transformation & quality",body:"Designed scalable data transformation pipelines across the Databricks medallion architecture, with technical and business-oriented data quality frameworks.",stack:"DATABRICKS · APACHE SPARK · SCALA · MEDALLION ARCHITECTURE"},
lcl:{title:"LCL — Real-time online banking backbone",body:"Building the data backbone of an online banking application for real-time operations such as card payments and bank transfers. Work spans architecture, conception and implementation.",stack:"CONFLUENT CLOUD · KAFKA · FLINK · SCHEMA REGISTRY · JAVA · KUBERNETES · GCP · GITLAB"},
hdh:{title:"Health Data Hub — Provisioning & compute",body:"Designed HDHOperations, a Python package for end-to-end data provisioning and dynamic validation. Designed Spark-on-Kubernetes workloads and contributed to SNDS OMOP-CDM standardization.",stack:"PYTHON · APACHE SPARK · KUBERNETES · DBT · POSTGRESQL · AZURE STORAGE"},
casino:{title:"Casino — Hadoop analytics platform",body:"Designed and deployed Hadoop clusters across development, pre-production and production on MapR and Outscale. Implemented secure access controls and analytical workspaces.",stack:"MAPR · OUTSCALE · OPENVPN · OPENLDAP · MFA · JUPYTERHUB · SPARK"},
camaieu:{title:"Camaïeu — Event-driven cloud migration",body:"Migrated a brand discount application to Google Cloud using an event-driven architecture to trigger and process files automatically.",stack:"GOOGLE CLOUD STORAGE · PUB/SUB · CLOUD FUNCTIONS"},
ccfa:{title:"CCFA — Identity resolution",body:"Designed an individual ID system to link people across automotive-related events using address, street name and date-of-birth attributes, with connected-components algorithms.",stack:"APACHE SPARK GRAPHX · ENTITY RESOLUTION"}
};
document.querySelectorAll('.client').forEach(btn=>btn.addEventListener('click',()=>{
 const d=clientInfo[btn.dataset.client]; if(!d)return;
 document.querySelectorAll('.client').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
 document.getElementById('clienttitle').textContent=d.title;
 document.getElementById('clientbody').textContent=d.body;
 document.getElementById('clientstack').textContent=d.stack;
 const panel=document.getElementById('clientdetail');panel.classList.add('open');
 if(window.innerWidth<700)panel.scrollIntoView({behavior:'smooth',block:'nearest'});
}));
const nodeInfo={
events:{kind:'01 / EVENT SOURCE',title:'Banking events',desc:'The application produces events for financial operations such as card payments and bank transfers. These events form the input to the real-time data backbone.',stack:'CARD PAYMENTS · BANK TRANSFERS'},
kafka:{kind:'02 / EVENT STREAM',title:'Kafka & Confluent Cloud',desc:'The event streaming layer transports banking events between producers and downstream consumers. Kafka is the backbone technology identified in the LCL engagement.',stack:'KAFKA · CONFLUENT CLOUD'},
schema:{kind:'03 / CONTRACTS',title:'Schema Registry',desc:'Schema Registry supports governed event contracts and consistent serialization between producers and consumers.',stack:'SCHEMA REGISTRY · EVENT SCHEMAS'},
services:{kind:'04 / APPLICATION',title:'Java services',desc:'Java is part of the implementation stack used for the online banking data backbone and its real-time financial operations.',stack:'JAVA · GITLAB'},
flink:{kind:'05 / STREAM PROCESSING',title:'Apache Flink',desc:'Flink provides stream-processing capabilities for continuously handling event data in real time.',stack:'APACHE FLINK · STREAM PROCESSING'},
runtime:{kind:'06 / PLATFORM',title:'Kubernetes & GCP',desc:'The runtime and platform technologies in the CV include Kubernetes and Google Cloud Platform, alongside GitLab delivery workflows.',stack:'KUBERNETES · GCP · GITLAB'}
};
document.querySelectorAll('.diagram-node').forEach(node=>{
 const activate=()=>{const d=nodeInfo[node.dataset.node];if(!d)return;
 document.querySelectorAll('.diagram-node').forEach(n=>n.classList.toggle('selected',n===node));
 document.getElementById('nodekind').textContent=d.kind;document.getElementById('nodetitle').textContent=d.title;document.getElementById('nodedesc').textContent=d.desc;document.getElementById('nodestack').textContent=d.stack;};
 node.addEventListener('click',activate);node.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate();}});
});


const themeToggle=document.getElementById('themeToggle');
const setTheme=(light)=>{
 document.body.classList.toggle('light',light);
 themeToggle.innerHTML=light?'☾ <span>Dark</span>':'☼ <span>Light</span>';
 themeToggle.setAttribute('aria-label',light?'Switch to dark theme':'Switch to light theme');
 themeToggle.title=light?'Switch to dark theme':'Switch to light theme';
};
themeToggle.addEventListener('click',()=>setTheme(!document.body.classList.contains('light')));

document.getElementById('year').textContent=new Date().getFullYear();
const siteDomain=document.getElementById('siteDomain');
if(window.location.hostname && window.location.hostname!=='localhost') siteDomain.textContent=window.location.hostname;
const menu=document.getElementById('menu'),links=document.getElementById('links');
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));
const sections=[...document.querySelectorAll('main section[id]')];
const navlinks=[...links.querySelectorAll('a')];
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){const activeId=entry.target.id==='home-focus'?'home':entry.target.id;navlinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+activeId));}}),{rootMargin:'-35% 0px -55% 0px'});
sections.forEach(s=>observer.observe(s));



(() => {
  const bank = document.getElementById('contentBank');
  const output = document.getElementById('termOutput');
  const log = document.getElementById('termLog');
  const input = document.getElementById('commandInput');
  const form = document.getElementById('commandForm');
  const path = document.getElementById('currentPath');
  const nav = document.getElementById('links');
  const allContent = [...bank.children];
  const byId = id => allContent.find(el => el.id === id);
  const hero = allContent.find(el => el.classList && el.classList.contains('hero'));
  const marquee = allContent.find(el => el.classList && el.classList.contains('marquee'));
  const pages = {
    home: [hero, marquee, byId('home-focus')].filter(Boolean),
    about: [byId('about')], portfolio: [byId('portfolio')], writing: [byId('writing')],
    lab: [byId('lab')], garden: [byId('garden')], resources: [byId('resources')],
    now: [byId('now')], beyond: [byId('beyond')], connect: [byId('connect')]
  };
  const descriptions = {
    home: 'Opening the homepage and current focus.', about: 'Loading story, values and professional timeline.',
    portfolio: 'Loading client case studies and independent projects.', writing: 'Loading articles and opinions.',
    lab: 'Opening experiments and interactive technical playgrounds.',
    garden: 'Opening the living knowledge index.', resources: 'Loading tools, technologies and useful links.',
    now: 'Loading current activities and areas of focus.', beyond: 'Loading learning, certifications and community contributions.',
    connect: 'Opening contact details and social links.'
  };
  const aliases = { whoami:'about', profile:'about', work:'portfolio', projects:'portfolio', clients:'portfolio', articles:'writing', notes:'garden', toolbox:'resources', cv:'resources', resume:'resources', contact:'connect', socials:'connect', current:'now' };
  const commands = ['home','about','portfolio','writing','lab','garden','resources','now','beyond','connect','help','ls','whoami','projects','clients','cv','clear','theme'];
  let history = [], historyIndex = 0;
  const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function logLine(command, message, error=false) {
    const line = document.createElement('div');
    line.className = 'log-command';
    line.innerHTML = `<span class="log-user">gilles@essoki</span>:<span>~</span>$ <span class="log-cmd">${escapeHtml(command)}</span>`;
    log.appendChild(line);
    if (message) {
      const msg = document.createElement('div'); msg.className = 'log-message' + (error ? ' log-error' : '');
      msg.textContent = message; log.appendChild(msg);
    }
    while (log.children.length > 21) log.removeChild(log.children[3]);
    log.scrollTop = log.scrollHeight;
  }
  function updateActive(key) {
    document.querySelectorAll('[data-command]').forEach(el => el.classList.toggle('active', el.dataset.command === key));
    path.textContent = key === 'home' ? '~' : `~/${key}`;
  }
  function renderPage(key) {
    allContent.forEach(el => bank.appendChild(el));
    output.replaceChildren();
    const chosen = pages[key] || [];
    chosen.forEach(el => { if (el) output.appendChild(el); });
    updateActive(key);
  }
  function showHelp() {
    output.innerHTML = `<div class="command-response"><strong>AVAILABLE COMMANDS</strong><br><span class="command-description">Navigate the portfolio by entering a command.</span><div class="command-chip-row">${['home','about','portfolio','writing','lab','garden','resources','now','beyond','connect'].map(c=>`<button class="command-chip" data-run="${c}">${c}</button>`).join('')}</div><br><strong>UTILITY</strong><div class="command-chip-row">${['help','ls','whoami','cv','theme','clear'].map(c=>`<button class="command-chip" data-run="${c}">${c}</button>`).join('')}</div><span class="command-description">Aliases: <code>work</code> → portfolio · <code>articles</code> → writing · <code>contact</code> → connect · <code>projects</code> → portfolio.</span><br><br><span class="command-description">External links: <code>open github</code>, <code>open linkedin</code>, <code>open medium</code>, <code>open email</code>.</span></div>`;
  }
  function run(command, quiet=false) {
    const raw = command.trim(); if (!raw) return;
    const cmd = raw.toLowerCase();
    if (!quiet) logLine(raw);
    const tokens = cmd.split(/\s+/);
    const first = tokens[0];
    if (first === 'clear') { log.innerHTML = '<div class="boot-line muted-line">Terminal cleared. Type <code>help</code> to continue.</div>'; output.replaceChildren(); path.textContent='~'; return; }
    if (first === 'help' || first === '--help') { showHelp(); path.textContent='~/help'; return; }
    if (first === 'ls' || first === 'dir') { output.innerHTML = `<div class="command-response"><strong>./</strong><br>${Object.keys(pages).map(k=>`<div>drwxr-xr-x&nbsp; <span style="color:var(--term-green)">${k}/</span></div>`).join('')}<br><span class="command-description">10 sections · 3 independent projects · 9 client engagements · 3 Medium articles</span></div>`; path.textContent='~'; return; }
    if (first === 'open') {
      const target = tokens[1]; const urls = {github:'https://github.com/robertoNdams', linkedin:'https://www.linkedin.com/in/gillesessoki', medium:'https://medium.com/@robsz_dams', email:'mailto:robertondame@gmail.com'};
      if (urls[target]) { window.open(urls[target], target === 'email' ? '_self' : '_blank', 'noopener'); return; }
      logLine('', 'Usage: open github | linkedin | medium | email', true); return;
    }
    if (first === 'download' && (tokens[1] === 'cv' || tokens[1] === 'resume')) { const a=document.createElement('a');a.href='Gilles_Essoki_CV.pdf';a.download='Gilles_Essoki_CV.pdf';document.body.appendChild(a);a.click();a.remove();return; }
    if (first === 'cv' || first === 'resume') {
      renderPage('resources');
      const note = document.createElement('div'); note.className='command-response'; note.innerHTML='<strong>CV / RESUME</strong><br><span class="command-description">The two-page PDF is available in the Resources section. Use the Download CV link below, or type <code>download cv</code>.</span>';
      output.prepend(note); return;
    }
    if (first === 'theme') { document.getElementById('themeToggle').click(); return; }
    if (first === 'whoami') {
      output.innerHTML='<div class="command-response"><strong>GILLES ESSOKI</strong><br>Tech Lead Data Engineer · Paris, France<br><br>Working across data platforms, distributed systems, real-time processing and developer tooling.<br><span class="command-description">Type <code>about</code> for the full story.</span></div>';path.textContent='~/whoami';return;
    }
    const key = pages[first] ? first : aliases[first];
    if (key) { renderPage(key); if (!quiet) { const msg=document.createElement('div');msg.className='command-response';msg.innerHTML=`<span class="command-description">${escapeHtml(descriptions[key] || '')}</span>`;output.prepend(msg); } return; }
    logLine('', `command not found: ${first}. Type "help" to list available commands.`, true);
  }
  form.addEventListener('submit', e => { e.preventDefault(); const value=input.value; if(value.trim()){history.push(value);historyIndex=history.length;run(value);input.value='';} });
  input.addEventListener('keydown', e => {
    if(e.key==='ArrowUp'){e.preventDefault();if(historyIndex>0){historyIndex--;input.value=history[historyIndex]||'';}}
    else if(e.key==='ArrowDown'){e.preventDefault();if(historyIndex<history.length-1){historyIndex++;input.value=history[historyIndex]||'';}else{historyIndex=history.length;input.value='';}}
    else if(e.key==='Tab'){e.preventDefault();const q=input.value.toLowerCase();const found=commands.find(c=>c.startsWith(q));if(found)input.value=found;}
  });
  document.addEventListener('click', e => {
    const shortcut=e.target.closest('[data-command]');
    if(shortcut){e.preventDefault();run(shortcut.dataset.command);input.focus();}
    const chip=e.target.closest('[data-run]');
    if(chip){run(chip.dataset.run);input.focus();}
  });
  const menu=document.getElementById('menu');
  menu.addEventListener('click',()=>{nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(nav.classList.contains('open')));});
  // Re-run links inside original content as terminal commands instead of scrolling to hidden sections.
  output.addEventListener('click', e => {
    const a=e.target.closest('a[href^="#"]'); if(!a)return;
    const id=a.getAttribute('href').slice(1);
    const targetMap={'home':'home','home-focus':'home','about':'about','portfolio':'portfolio','writing':'writing','lab':'lab','garden':'garden','resources':'resources','now':'now','beyond':'beyond','connect':'connect'};
    if(targetMap[id]){e.preventDefault();run(targetMap[id]);}
  });
  const avatarImg = document.querySelector('.hero-portrait img');
  if(avatarImg) document.getElementById('sidebarAvatar').appendChild(avatarImg.cloneNode(true));
  const siteDomain=document.getElementById('siteDomain');
  if(window.location.hostname && window.location.hostname!=='localhost')siteDomain.textContent=window.location.hostname;
  const year=new Date().getFullYear();
  document.getElementById('year').textContent=year;
  document.getElementById('footerYear').textContent=year;
  run('home', true);
  input.focus({preventScroll:true});
})();
