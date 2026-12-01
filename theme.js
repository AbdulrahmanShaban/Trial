/* معرفتي — نظام السمات: أزرق وأخضر أكاديمي، فاتح وداكن */
(function(){
var T={
 marifati:{n:'معرفتي — فاتح',v:{"--bg": "#f5faff", "--panel": "#eaf4fb", "--panel2": "#ffffff", "--green": "#167c61", "--mint": "#22b98b", "--accent": "#176fa8", "--text": "#142b3a", "--soft": "#31566b", "--muted": "#607c8d", "--line": "rgba(23,111,168,.16)", "--line2": "#d7e8f2", "--gold": "#c58b22", "--bad": "#c0392b", "--on-green": "#ffffff", "--on-gold": "#ffffff", "--glow": "#e0f2ff", "--hero1": "#eaf4fb", "--hero2": "rgba(34,185,139,.16)", "--codebg": "#eaf2f8"}},
 'marifati-dark':{n:'معرفتي — داكن',v:{"--bg": "#0d1722", "--panel": "#142434", "--panel2": "#1a2d40", "--green": "#55d5ad", "--mint": "#7ce7c5", "--accent": "#83cfff", "--text": "#f1f8fc", "--soft": "#d2e6f2", "--muted": "#a3bfd0", "--line": "rgba(131,207,255,.22)", "--line2": "#2b455b", "--gold": "#f0c565", "--bad": "#ff8a8a", "--on-green": "#0d352b", "--on-gold": "#2a2412", "--glow": "#16344a", "--hero1": "#142434", "--hero2": "rgba(34,185,139,.18)", "--codebg": "#0a1420"}}
};
var KEY='techora_theme',DEF='marifati',cur=DEF;
try{var s=localStorage.getItem(KEY);if(s&&T[s])cur=s}catch(e){}
var st=document.createElement('style');st.id='cmat-vars';
function css(n){var v=T[n].v,o=':root{color-scheme:'+(n==='marifati'?'light':'dark')+';';for(var k in v)o+=k+':'+v[k]+';';return o+'}'+
 'body{background:radial-gradient(ellipse at 80% 0,var(--glow) 0,transparent 36%),var(--bg)!important;color:var(--text)}'+
 'img.lg{border-radius:14px}[data-theme=marifati] img.lg{mix-blend-mode:multiply}[data-theme=marifati-dark] img.lg{background:#fff}'+
 '#cmatFab{position:fixed;left:14px;bottom:14px;z-index:9998;font-family:Cairo,system-ui,sans-serif}'+
 '#cmatFab>button{width:46px;height:46px;border-radius:50%;border:1px solid var(--line);background:var(--panel);color:var(--text);font-size:20px;cursor:pointer;box-shadow:0 6px 22px rgba(0,0,0,.3)}'+
 '#cmatPanel{display:none;position:absolute;left:0;bottom:56px;width:236px;padding:12px;border-radius:16px;border:1px solid var(--line);background:var(--panel);box-shadow:0 14px 40px rgba(0,0,0,.35)}'+
 '#cmatPanel.on{display:block}#cmatPanel h4{margin:0 0 8px;font-size:13px;color:var(--muted);font-weight:700}'+
 '#cmatPanel .o{display:flex;align-items:center;gap:10px;width:100%;margin:0 0 6px;padding:9px 10px;border-radius:12px;border:1px solid var(--line);background:transparent;color:var(--text);font:inherit;font-size:14px;font-weight:700;cursor:pointer;text-align:right}'+
 '#cmatPanel .o.sel{border-color:var(--green);background:color-mix(in srgb,var(--green) 16%,transparent)}'+
 '#cmatPanel .sw{display:flex;flex:none}#cmatPanel .sw i{width:14px;height:22px;display:block}#cmatPanel .sw i:first-child{border-radius:0 6px 6px 0}#cmatPanel .sw i:last-child{border-radius:6px 0 0 6px}'+
 '#cmatPanel a{display:block;margin-top:4px;padding:9px 10px;border-radius:12px;background:var(--green);color:var(--on-green);text-align:center;font-weight:800;text-decoration:none;font-size:14px}'}
function apply(n){cur=n;document.documentElement.setAttribute('data-theme',n);st.textContent=css(n);
 var m=document.querySelector('meta[name=theme-color]');if(!m){m=document.createElement('meta');m.name='theme-color';document.head&&document.head.appendChild(m)}m.content=T[n].v['--bg'];
 var p=document.getElementById('cmatPanel');if(p)[].forEach.call(p.querySelectorAll('.o'),function(b){b.classList.toggle('sel',b.dataset.t===n)})}
document.documentElement.appendChild(st);apply(cur);
var TT=window.TTheme={list:T,get:function(){return cur},
 set:function(n,save){if(!T[n])return;apply(n);try{localStorage.setItem(KEY,n)}catch(e){}
  if(save!==false&&window.TData&&TData.saveTheme)TData.saveTheme(n)},
 fromCloud:function(n){if(T[n]&&n!==cur){apply(n);try{localStorage.setItem(KEY,n)}catch(e){}}}};
function ui(){if(document.getElementById('cmatFab')||!document.body)return;
 var d=document.createElement('div');d.id='cmatFab';
 var h='<div id="cmatPanel"><h4><i class="fa-solid fa-palette"></i> اختر السمة</h4>';
 for(var k in T){var v=T[k].v;h+='<button class="o'+(k===cur?' sel':'')+'" data-t="'+k+'"><span class="sw"><i style="background:'+v['--bg']+';border:1px solid #8886"></i><i style="background:'+v['--green']+'"></i><i style="background:'+v['--gold']+'"></i></span>'+T[k].n+'</button>'}
 var root=(document.querySelector('script[src*="assets/theme.js"]').getAttribute('src')||'').replace('assets/theme.js','');
 var tr=false;try{tr=localStorage.getItem('techora_role')==='teacher'}catch(e){}
 h+='<a href="'+root+(tr?'teacher.html':'dashboard.html')+'"><i class="fa-solid fa-chart-column"></i> '+(tr?'لوحة المدرّس':'لوحة التحكم')+'</a></div><button id="cmatBtn" aria-label="السمات"><i class="fa-solid fa-palette"></i></button>';
 d.innerHTML=h;document.body.appendChild(d);
 document.getElementById('cmatBtn').onclick=function(e){e.stopPropagation();document.getElementById('cmatPanel').classList.toggle('on')};
 [].forEach.call(d.querySelectorAll('.o'),function(b){b.onclick=function(){TT.set(b.dataset.t)}});
 document.addEventListener('click',function(e){if(!d.contains(e.target))document.getElementById('cmatPanel').classList.remove('on')})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ui);else ui();
})();
