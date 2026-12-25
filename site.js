'use strict';
const $ = selector => document.querySelector(selector);
const dialog = $('#details');
const groups = {all:['全部','All'], agent:['智能体','Agents'], doc:['文档工具','Documents'], play:['交互实验','Experiments']};
const english = {
  home:'Home', projects:'Projects', about:'About', hello:'Hi, I’m',
  role:'AI applications & agent engineering',
  bio:'I started in GIS and digital twins. Today I build AI tools that check facts, from train times to the claims in a proposal. I want you to see the evidence and know what still needs checking.',
  see:'View projects', selected:'Selected work', top:'Back to top', source:'View source',
  story:'My background is in geographic information systems (GIS), digital twins, and projects for government and enterprise clients. I’ve worked on planning compliance tools and a Rust and Tauri desktop app for agricultural land-use optimization.',
  method:'Checking how a plot of land could be used meant comparing maps with planning rules. I’ve brought that habit into agent engineering. Tools retrieve the original data, models reason about it, and people resolve conflicts.'
};
const original = {};
document.querySelectorAll('[data-copy]').forEach(el => original[el.dataset.copy] = el.textContent);
let lang = Number(new URLSearchParams(location.search).get('lang') === 'en');
let group = 'all';
const base = 'https://github.com/Hugin-Z/';
const setArt = (el, i) => el.style.setProperty('--pos', (i%3*50)+'% '+(i>2?'100%':'0%'));
const txt = (el, str) => $(el).textContent = str;
const node = (type, cls, value) => {
  const el = document.createElement(type);
  el.className = cls;
  if(value) el.textContent = value;
  return el;
};

function list(){
  document.querySelectorAll('#filters button').forEach(btn => btn.setAttribute('aria-pressed', String(group === btn.dataset.group)));
  const list = $('#catalog');
  list.replaceChildren();
  projects.forEach((p,i) => {
    if (group !== 'all' && group !== p.group) return;
    const article = node('article','work');
    const anchor = node('a','work-link');
    anchor.href = '#work/' + p.slug;
    anchor.setAttribute('aria-haspopup','dialog');
    const cover = node('div','cover');
    setArt(cover,i);
    const heading = node('h3','',p.name[lang]);
    const plus = node('span','plus');
    plus.setAttribute('aria-hidden','true');
    heading.append(plus);
    anchor.append(cover,heading,node('p','',p.intro[lang]));
    anchor.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
      e.preventDefault();
      history.pushState({detail:true},'',anchor.href);
      route();
    });
    article.append(anchor);
    list.append(article);
  });
}
function route(){
  const i = projects.findIndex(p=>location.hash === '#work/'+p.slug);
  if(i<0){
    if(dialog.open) dialog.close();
    return;
  }
  const p = projects[i];
  setArt($('#detail-art'), i);
  txt('#area',p.label[lang]);
  txt('#work-name',p.name[lang]);
  txt('#question',p.question[lang]);
  txt('#answer',p.text[lang]);
  txt('#example',p.example[lang]);
  $('#source').href = base+p.slug;
  $('#extra').href = p.link.startsWith('https://') ? p.link : base+p.slug+'/'+p.link;
  txt('#extra',p.more[lang]);
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
function dismiss(){
  if(history.state?.detail) history.back();
  else {
    history.replaceState(null,'','#projects');
    dialog.close();
    $('#projects').scrollIntoView();
  }
}
function render(){
  document.documentElement.lang = lang?'en':'zh-CN';
  document.title = lang?'Hugin · AI Applications & Agent Engineering':'Hugin · AI 应用与 Agent 工程';
  document.querySelectorAll('[data-copy]').forEach(el=>el.textContent = (lang?english:original)[el.dataset.copy]);
  $('nav').setAttribute('aria-label',lang?'Main navigation':'主导航');
  $('#lang').setAttribute('aria-label',lang?'切换到中文':'Switch to English');
  txt('#lang span',lang?'中文':'EN');
  $('#close').setAttribute('aria-label',lang?'Close':'关闭');
  const filters=$('#filters');
  filters.setAttribute('aria-label',lang?'Filter projects':'筛选项目');
  filters.replaceChildren();
  for(const [key, labels] of Object.entries(groups)){
    const btn=node('button','filter',labels[lang]);
    btn.dataset.group=key;
    btn.onclick=()=>{group=key;list();};
    filters.append(btn);
  }
  list();
  route();
}
$('#lang').onclick=()=>{
  lang=1-lang;
  const url=new URL(location.href);
  if(lang) url.searchParams.set('lang','en');
  else url.searchParams.delete('lang');
  history.replaceState(history.state,'',url);
  render();
};
$('#close').onclick=dismiss;
dialog.addEventListener('click',e=>{if(e.target===dialog) dismiss();});
dialog.addEventListener('cancel',e=>{e.preventDefault();dismiss();});
window.addEventListener('hashchange',route);
window.addEventListener('popstate',()=>{
  const currentLang = Number(new URLSearchParams(location.search).get('lang') === 'en');
  if (lang !== currentLang) {lang = currentLang; render();}
  else route();
});
function activeNav(){
  const bottom=window.scrollY+innerHeight>=document.documentElement.scrollHeight-4;
  const current=bottom||$('#about').getBoundingClientRect().top < 160?'#about':$('#projects').getBoundingClientRect().top < 150?'#projects':'#home';
  document.querySelectorAll('nav a').forEach(a=>{
    if(a.hash===current) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
}
txt('#year',new Date().getFullYear());
render();
activeNav();
window.addEventListener('scroll',activeNav,{passive:true});
window.addEventListener('resize',activeNav);
