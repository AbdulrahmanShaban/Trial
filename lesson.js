(function(){
var ICONS={
'🗣️':'comments','📘':'book-open','📗':'book-open','🎯':'bullseye','⏱️':'clock','⚡':'bolt','✏️':'pen-to-square','✨':'sparkles','👓':'glasses','🧱':'layer-group','📱':'mobile-screen-button','🎚️':'sliders','🔧':'wrench','🔮':'wand-magic-sparkles','✍':'pen','🏫':'school','🙋':'hand','🖌':'paintbrush','🌍':'globe','📝':'clipboard-list','💡':'lightbulb','💬':'comment-dots','📄':'file-lines','🏷':'tag','🔖':'bookmark','🔗':'link','🧠':'brain','📘':'book-open','📖':'book-open','🎮':'gamepad','🖼':'images','🎬':'film','🏆':'trophy','🧩':'puzzle-piece','🎨':'palette','📊':'chart-column','➡':'arrow-left','→':'arrow-left','▶':'play','🔊':'volume-high','🏅':'medal','🚀':'rocket','⭐':'star','🌟':'star','🔍':'magnifying-glass','📌':'thumbtack','💻':'laptop','🛠':'screwdriver-wrench','🔒':'lock','✅':'circle-check','❌':'circle-xmark','✔':'check','✖':'xmark'
};
function icons(s){Object.keys(ICONS).sort(function(a,b){return b.length-a.length}).forEach(function(e){s=s.split(e).join('<i class="fa-solid fa-'+ICONS[e]+' lesson-icon" aria-hidden="true"></i>')});return s}
var R={
cards:function(x){return'<div class="grid">'+x.items.map(function(i){return'<div class="card"><div class="i">'+i[0]+'</div><h3>'+i[1]+'</h3><p>'+i[2]+'</p></div>'}).join('')+'</div>'},
flip:function(x){return'<div class="grid">'+x.items.map(function(i){return'<button class="card flip"><div class="i">'+i[0]+'</div><h3>'+i[1]+'</h3><div class="h">اضغط لتعرف أكتر</div><div class="b">'+i[2]+'</div></button>'}).join('')+'</div>'},
steps:function(x){return'<div class="flow">'+x.items.map(function(i,n){return'<div class="step"><b>'+(n+1)+'</b><p>'+(i[0]?'<em>'+i[0]+':</em> ':'')+i[1]+'</p></div>'}).join('')+'</div>'},
acc:function(x){return x.items.map(function(i){return'<div class="acc"><button>'+i[0]+'</button><div class="in">'+i[1]+'</div></div>'}).join('')},
code:function(x){return(x.cap?'<div class="cap">'+x.cap+'</div>':'')+'<pre class="code">'+x.t+'</pre>'},
raw:function(x){return x.t},
text:function(x){return'<div class="card"><p>'+x.t+'</p></div>'},
act:function(x){return'<div class="tip'+(x.gold?' k':'')+'"><span class="act-label">'+(x.k||'نشاط جماعي')+'</span><span>'+x.t+'</span></div>'},
table:function(x){return'<div class="table-wrap"><table class="tbl"><tr>'+x.head.map(function(h){return'<th>'+h+'</th>'}).join('')+'</tr>'+x.rows.map(function(r){return'<tr>'+r.map(function(c){return'<td>'+c+'</td>'}).join('')+'</tr>'}).join('')+'</table></div>'},
image:function(x){return'<figure class="fig media-inline"><img src="'+(window.TLessonRoot||'../')+x.src+'" alt="'+x.alt+'" loading="lazy"><figcaption>'+x.cap+'</figcaption></figure>'},
lab:function(x){return'<section class="css-demo final-lab"><div class="demo-head"><div><h3>'+x.h+'</h3><p>'+x.t+'</p></div></div><div class="lab-controls"><label>لون الخلفية <select class="lab-color"><option value="#ffffff">أبيض</option><option value="#e5f5ff">أزرق فاتح</option><option value="#e7f7ed">أخضر فاتح</option><option value="#fff3d6">أصفر فاتح</option></select></label><label>حجم العنوان <input class="lab-size" type="range" min="18" max="40" value="28"><output class="lab-output">28px</output></label><button type="button" class="lab-apply">تطبيق التنسيق</button></div><div class="lab-preview"><span class="preview-label">معاينة صفحة المدرسة</span><h3 class="lab-title">مدرسة معرفتي الإعدادية</h3><p>أهلًا بكم في صفحة بيانات المدرسة.</p><span class="preview-chip">محتوى HTML</span></div><p class="demo-feedback lab-feedback" aria-live="polite">غيّر الإعدادات ثم اضغط تطبيق التنسيق.</p></section>'},
demo:function(x){return'<section class="css-demo"><div class="demo-head"><div><h3>'+x.h+'</h3><p>'+x.cap+'</p></div><button type="button" class="demo-toggle"><i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> تطبيق التنسيق</button></div><div class="demo-body"><pre class="code">'+x.code+'</pre><div class="demo-preview"><span class="preview-label">معاينة صفحة المدرسة</span><h4 class="preview-title">مدرسة معرفتي الإعدادية</h4><p class="preview-copy">مرحبًا بك في صفحة بيانات المدرسة.</p><span class="preview-chip">محتوى HTML</span></div></div><p class="demo-feedback" aria-live="polite">المعاينة قبل تطبيق CSS: تنسيق بسيط.</p></section>'}
};
window.TLesson={render:function(c){
 var root=c.root||'../';window.TLessonRoot=root;var boundaries=[0,7,14,21,25,32],endpoints=[7,14,21,25,32,c.sections.length],page=0,totalPages=6;try{page=Math.max(0,Math.min(totalPages-1,parseInt(new URLSearchParams(location.search).get('part')||'1',10)-1))}catch(e){};
 var h=page===0?'<section class="hero"><small>'+c.unit+'</small><h1>'+c.title+'</h1><p>'+c.intro+'</p><ul class="goals">'+c.goals.map(function(g){return'<li>'+g+'</li>'}).join('')+'</ul><a class="bk" href="'+c.pdf+'" target="_blank" rel="noopener"><i class="fa-solid fa-book-open lesson-icon" aria-hidden="true"></i> افتح الكتاب المدرسي • '+c.pages+'</a></section>':'<section class="part-hero"><small>'+c.unit+'</small><h1>'+c.title+'</h1><p>الجزء '+(page+1)+' من '+totalPages+' • تابع خطوة بخطوة</p></section>';
 if(page===0){h+='<figure class="fig media-inline hero-media"><img src="'+root+'assets/img/lesson-media/css-before-after.webp" alt="تحول صفحة ويب بسيطة إلى صفحة منسقة باستخدام CSS" loading="eager"><figcaption>HTML يقدّم محتوى الصفحة، وCSS يضيف إليه التنسيق والمظهر.</figcaption></figure>';if(c.key){var r=c.root||'';h+='<img class="ban" src="'+r+'assets/img/'+c.key+'.svg" alt="رسم توضيحي لموضوع الدرس">';if(c.say)h+='<div class="tch"><img src="'+r+'assets/teacher/'+c.key+'.jpg" onerror="this.onerror=null;this.src=\''+r+'assets/teacher/base.jpg\'" alt="مدرّسك"><div class="bub">'+c.say+'</div></div>'}}
 var pageSections=c.sections.slice(boundaries[page],endpoints[page]);pageSections.forEach(function(s){if(s.h)h+='<h2 class="s">'+s.h+'</h2>'+(s.l?'<p class="l">'+s.l+'</p>':'');h+=R[s.type](s)});
 if(page===0){h+='<h2 class="s">شاهد شكل صفحة ويب منسّقة</h2><figure class="fig media-inline"><img src="'+root+'assets/img/lesson-media/css-webpage-ui.webp" alt="تصور بصري لواجهة صفحة ويب بعد تنسيقها" loading="lazy"><figcaption>صورة توضيحية لفكرة تنظيم الصفحة باستخدام الألوان والعناوين والمساحات.</figcaption></figure>'}
 if(page===2){h+='<h2 class="s">تصوّر واجهة الدرس</h2><figure class="fig media-inline"><img src="'+root+'assets/img/lesson-media/css-lesson-interface.webp" alt="تصور بصري لدرس تفاعلي حول CSS" loading="lazy"><figcaption>مثال بصري على دمج الشرح والصورة والمعاينة داخل درس رقمي.</figcaption></figure><h2 class="s">فيديو إضافي للتوضيح</h2><div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/u9CUYogQi3w?start=35" title="شرح CSS بالعربية: طرق إضافة CSS وبنيتها الأساسية" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div><p class="video-note">فيديو إثرائي إضافي للمشاهدة، والشرح الأساسي المعتمد هو محتوى الدرس والكتاب المدرسي.</p>'}
 if(page===4){h+='<h2 class="s">مثال بصري لتطبيق التنسيق</h2><figure class="fig media-inline"><img src="'+root+'assets/img/lesson-media/css-webpage-ui.webp" alt="مثال بصري على تنسيق صفحة ويب" loading="lazy"><figcaption>لاحظ كيف يؤثر تنسيق CSS في تنظيم الصفحة وسهولة قراءة محتواها.</figcaption></figure>'}

 if(page===totalPages-1){h+='<h2 class="s">الخلاصة</h2><div class="card final-summary"><p>'+c.summary+'</p></div><div class="lesson-finish"><button type="button" class="btn p finish-lesson"><i class="fa-solid fa-check-circle" aria-hidden="true"></i> إنهاء الدرس</button><p class="finish-note" aria-live="polite">عند الضغط، سيتم حفظ إكمال الدرس في لوحة التحكم.</p><a class="btn p game-link" href="activity.html" hidden><i class="fa-solid fa-gamepad" aria-hidden="true"></i> ابدأ لعبة الدرس</a></div>'}
 var M=(window.TMEDIA||{})[c.key];if(M){h+='<h2 class="s">صور توضيحية</h2><div class="figs">'+(M.figs||[]).map(function(f){return'<figure class="fig"><img src="'+root+f.src+'" alt="'+f.cap+'" loading="lazy"><figcaption>'+f.cap+'</figcaption></figure>'}).join('')+'</div><h2 class="s">فيديو تعليمي</h2>'+(M.video?'<a class="vid" href="'+M.video.url+'" target="_blank" rel="noopener"><span class="pl"><i class="fa-solid fa-play" aria-hidden="true"></i></span><span><b>'+M.video.title+'</b><small>'+M.video.by+' • يفتح على يوتيوب</small></span></a>':'<div class="tip k">لا يتوفر حاليًا فيديو عربي موثوق ومرتبط بمحتوى هذا الدرس، فلم نضع رابطًا غير مؤكد. شاهد الشرح داخل الدرس وفي الكتاب المدرسي.</div>')}
 h+='<nav class="lesson-pager" aria-label="التنقل بين أجزاء الدرس"><a class="btn s pager-prev" href="?part='+page+'" '+(page===0?'hidden':'')+'><i class="fa-solid fa-arrow-right" aria-hidden="true"></i> السابق</a><span class="pager-count">الجزء '+(page+1)+' من '+totalPages+'</span>'+(page<totalPages-1?'<button type="button" class="btn p pager-next">الجزء التالي <i class="fa-solid fa-arrow-left" aria-hidden="true"></i></button>':'')+'</nav>';
 h+='<div class="page-progress"><span>موضعك في الدرس</span><div><i style="width:'+Math.round((page+1)/totalPages*100)+'%"></i></div><b>'+Math.round((page+1)/totalPages*100)+'%</b></div>';
 h+='<div class="lesson-page-content" data-page="'+page+'" data-total="'+totalPages+'"></div>';
 h=icons(h);
 var m=document.getElementById('app');m.innerHTML=h;
 // Reading accessibility controls
 var scale=1;try{scale=parseFloat(localStorage.getItem('marifatiTextScale')||'1')}catch(e){};function setScale(v){scale=Math.max(.85,Math.min(1.45,v));m.style.zoom=String(scale);try{localStorage.setItem('marifatiTextScale',String(scale))}catch(e){}}
 setScale(scale);var fd=document.getElementById('fontDown'),fu=document.getElementById('fontUp'),fr=document.getElementById('fontReset');if(fd)fd.onclick=function(){setScale(scale-.1)};if(fu)fu.onclick=function(){setScale(scale+.1)};if(fr)fr.onclick=function(){setScale(1)};
 // Read only the text the learner selects, not the entire lesson.
 var selectMode=document.getElementById('selectTextMode'),selectionBar=null,selectionHint=null,selectionMode=false,selectedText='';
 if(selectMode){
   selectionHint=document.createElement('div');selectionHint.className='selection-hint';selectionHint.setAttribute('role','status');selectionHint.setAttribute('aria-live','polite');selectionHint.hidden=true;selectionHint.textContent='ظلّل بإصبعك أو بالماوس الجملة التي تريد سماعها.';
   var tools=document.querySelector('.lesson-tools');if(tools)tools.insertAdjacentElement('afterend',selectionHint);
   selectionBar=document.createElement('div');selectionBar.className='selected-text-actions';selectionBar.hidden=true;selectionBar.innerHTML='<span class="selected-text-label">النص المحدد جاهز</span><button type="button" class="selected-speak"><i class="fa-solid fa-volume-high" aria-hidden="true"></i> استمع للنص المحدد</button><button type="button" class="selected-stop" hidden><i class="fa-solid fa-stop" aria-hidden="true"></i> إيقاف</button><button type="button" class="selected-clear" aria-label="إلغاء التحديد"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>';document.body.appendChild(selectionBar);
   var speakBtn=selectionBar.querySelector('.selected-speak'),stopBtn=selectionBar.querySelector('.selected-stop'),label=selectionBar.querySelector('.selected-text-label');
   function getSelected(){var sel=window.getSelection();if(sel&&sel.rangeCount&&sel.toString().trim()){var range=sel.getRangeAt(0),node=range.commonAncestorContainer,el=node.nodeType===1?node:node.parentElement;if(el&&m.contains(el)){selectedText=sel.toString().replace(/\s+/g,' ').trim().slice(0,1800)}}return selectedText}
   function updateSelection(){var txt=selectionMode?getSelected():'';selectionBar.hidden=!txt;if(txt&&!speechBusy)label.textContent='تم تحديد النص — '+txt.length+' حرفًا';}
   selectMode.onclick=function(){selectionMode=!selectionMode;m.classList.toggle('selection-reading',selectionMode);selectMode.setAttribute('aria-pressed',selectionMode?'true':'false');selectMode.classList.toggle('selection-active',selectionMode);selectMode.innerHTML=selectionMode?'<i class="fa-solid fa-highlighter" aria-hidden="true"></i> إيقاف التحديد':'<i class="fa-solid fa-highlighter" aria-hidden="true"></i> تحديد النص';selectionHint.hidden=!selectionMode;selectionBar.hidden=true;if(!selectionMode){selectedText='';window.getSelection().removeAllRanges();stopSpeaking()}};
   document.addEventListener('selectionchange',updateSelection);
   document.addEventListener('mouseup',updateSelection);document.addEventListener('touchend',function(){setTimeout(updateSelection,80)});
    // ===== القراءة الصوتية: عربي + إنجليزي معًا حسب لغة كل جزء من النص =====
    var speechToken=0,speechBusy=false,speechKeep=[],voiceCache=[];
    var LANG_TAG={ar:'ar-EG',en:'en-US'},RATE={ar:.9,en:.95};
    var AR_CH='\\u0600-\\u06FF\\u0750-\\u077F\\u08A0-\\u08FF\\uFB50-\\uFDFF\\uFE70-\\uFEFF';
    var AR_RUN=new RegExp('['+AR_CH+']+'),HAS_WORD=new RegExp('[A-Za-z0-9'+AR_CH+']'),
        TOKENS=new RegExp('['+AR_CH+']+|[A-Za-z]+(?:[\'’][A-Za-z]+)*|[^'+AR_CH+'A-Za-z]+','g');

    // المتصفحات (Chrome خصوصًا) بترجّع قائمة أصوات فاضية في أول طلب وبتحمّلها بعد لحظات،
    // فبنستنى حدث voiceschanged (أو نعيد السؤال) بدل ما نفترض إن الجهاز مفيهوش صوت عربي.
    function loadVoices(maxMs){return new Promise(function(resolve){
      var s=window.speechSynthesis,done=false,iv=0,to=0;
      function finish(){if(done)return;done=true;clearInterval(iv);clearTimeout(to);try{s.removeEventListener('voiceschanged',check)}catch(e){}voiceCache=s.getVoices()||[];resolve(voiceCache)}
      function check(){var v=s.getVoices();if(v&&v.length)finish()}
      try{s.addEventListener('voiceschanged',check)}catch(e){}
      check();if(done)return;
      iv=setInterval(check,120);to=setTimeout(finish,maxMs||2500)})}

    function normLang(l){return String(l||'').replace('_','-').toLowerCase()}
    function scoreVoice(v,lang){
      var l=normLang(v.lang),n=String(v.name||''),s=0;
      if(lang==='ar'){
        if(/^(ar|ara)(-|$)/.test(l)){s=50;if(l==='ar-eg')s+=60;else if(l==='ar-sa')s+=30}
        else if(/arab|عرب/i.test(n))s=40;
        else return -1}
      else{
        if(/^(en|eng)(-|$)/.test(l)){s=50;if(l==='en-us')s+=40;else if(l==='en-gb')s+=25}
        else return -1}
      if(/natural|neural|online|enhanced|premium/i.test(n))s+=15;
      if(/google/i.test(n))s+=5;
      return s}
    function pickVoice(voices,lang){var best=null,bs=-1;voices.forEach(function(v){var s=scoreVoice(v,lang);if(s>bs){bs=s;best=v}});return best}

    // تنظيف النص: إزالة الرموز والإيموجي اللي بتتقرا بشكل غريب أو بتقطع الجملة
    function cleanForSpeech(t){return String(t||'')
      .replace(/[\u{1F000}-\u{1FAFF}\u{2190}-\u{21FF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}️‍]/gu,' ')
      .replace(/[ـ‎‏‪-‮]/g,'')
      .replace(/[<>{}\[\]"“”«»`~^|\\=*_#\/]/g,' ')
      .replace(/\s+/g,' ').trim()}

    // يقسم النص إلى مقاطع متتالية: كل مقطع عربي أو إنجليزي. الأرقام والعلامات بتتبع اللغة اللي قبلها.
    function splitByLanguage(txt){
      var tokens=txt.match(TOKENS)||[],out=[],cur=null,lead='';
      tokens.forEach(function(t){
        var lang=AR_RUN.test(t)?'ar':(/[A-Za-z]/.test(t)?'en':null);
        if(!lang){if(cur)out[out.length-1].text+=t;else lead+=t;return}
        if(lang!==cur){out.push({lang:lang,text:lead});lead='';cur=lang}
        out[out.length-1].text+=t});
      if(!out.length&&lead)out.push({lang:'ar',text:lead});
      return out.filter(function(x){return HAS_WORD.test(x.text)})}

    // تقطيع المقاطع الطويلة عند علامات الوقف (المتصفحات بتقطع الجمل الطويلة بعد حوالي 15 ثانية)
    function chunkText(t,max){
      var out=[],s=t.trim();
      while(s.length>max){
        var win=s.slice(0,max),m=win.match(/[\s\S]*[.!?؟…؛;]\s/),cut;
        if(m)cut=m[0].length;else{m=win.match(/[\s\S]*[,،:]\s/);if(m)cut=m[0].length;else{cut=win.lastIndexOf(' ');if(cut<20)cut=max}}
        out.push(s.slice(0,cut).trim());s=s.slice(cut).trim()}
      if(s)out.push(s);
      return out.filter(function(x){return HAS_WORD.test(x)})}
    function buildQueue(txt){var q=[];splitByLanguage(cleanForSpeech(txt)).forEach(function(sg){chunkText(sg.text,170).forEach(function(c){q.push({lang:sg.lang,text:c})})});return q}

    function noArabicHelp(){var ua=navigator.userAgent||'';
      if(/android/i.test(ua))return 'لا يوجد صوت عربي على هذا الجهاز. من إعدادات أندرويد: إدارة عامة ← تحويل النص إلى كلام ← محرك Google ← تثبيت بيانات الصوت ← العربية، ثم أعد المحاولة.';
      if(/iphone|ipad|ipod/i.test(ua))return 'لا يوجد صوت عربي على هذا الجهاز. من الإعدادات ← تسهيلات الاستخدام ← المحتوى المنطوق ← الأصوات ← العربية، ثم نزّل صوتًا وأعد المحاولة.';
      return 'لا يوجد صوت عربي على هذا الجهاز/المتصفح. جرّب متصفح Microsoft Edge (فيه أصوات عربية جاهزة)، أو ثبّت الحزمة الصوتية العربية من إعدادات ويندوز ← الوقت واللغة ← اللغة ← العربية ← الكلام.'}
    function shortName(v){return v?String(v.name).replace(/^(Microsoft|Google)\s+/i,'').replace(/\s+-\s+.*$/,''):'افتراضي'}
    function resetSpeechUI(msg){speechBusy=false;stopBtn.hidden=true;speakBtn.hidden=false;if(msg)label.textContent=msg}
    function stopSpeaking(msg){speechToken++;try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch(e){}resetSpeechUI(msg)}

    // تشغيل مقطع واحد، مع حماية من حالات المتصفح اللي بتبلع الطلب أو ما بتبعتش onend
    function speakOne(item,ok,fail){
      var s=window.speechSynthesis,u=new SpeechSynthesisUtterance(item.text),finished=false,started=false,w1=0,w2=0;
      speechKeep.push(u);if(speechKeep.length>8)speechKeep.shift(); // منع Chrome من حذف الـ utterance قبل ما يخلّص
      u.lang=item.voice&&item.voice.lang?String(item.voice.lang).replace('_','-'):LANG_TAG[item.lang];
      if(item.voice)u.voice=item.voice;
      u.rate=RATE[item.lang];
      function done(good,err){if(finished)return;finished=true;clearTimeout(w1);clearTimeout(w2);good?ok():fail(err)}
      u.onstart=function(){started=true;clearTimeout(w1)};
      u.onend=function(){done(true)};
      u.onerror=function(e){var er=e&&e.error;if(er==='canceled'||er==='interrupted'){finished=true;clearTimeout(w1);clearTimeout(w2);return}done(false,er||'error')};
      w1=setTimeout(function(){if(!started&&!s.speaking)done(false,'no-start')},6000);
      w2=setTimeout(function(){done(true)},Math.max(8000,item.text.length*200/u.rate+5000));
      s.speak(u)}

    function playQueue(queue,token){
      var i=0;
      function next(){
        if(token!==speechToken)return;
        if(i>=queue.length){resetSpeechUI('انتهت قراءة النص المحدد');return}
        var item=queue[i++];
        speakOne(item,next,function(err){
          if(token!==speechToken)return;
          try{window.speechSynthesis.cancel()}catch(e){}
          speechToken++;
          console.warn('speech failed',err,item);
          if(err==='not-allowed')resetSpeechUI('المتصفح منع تشغيل الصوت. اضغط «استمع للنص المحدد» مرة أخرى.');
          else if(item.lang==='ar')resetSpeechUI(noArabicHelp());
          else resetSpeechUI('تعذّر تشغيل الصوت الإنجليزي. تأكد من أصوات اللغات في إعدادات الجهاز.')})}
      next()}

    // نبدأ تحميل الأصوات من أول ما الصفحة تفتح، عشان تكون جاهزة وقت الضغط
    if(window.speechSynthesis)loadVoices(6000);
    window.addEventListener('pagehide',function(){try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch(e){}});

    speakBtn.onclick=function(){
      var txt=selectedText||getSelected();
      if(!txt){selectionHint.hidden=false;selectionHint.textContent='حدّد النص أولًا، ثم اضغط «استمع للنص المحدد».';return}
      if(!('speechSynthesis'in window)||!window.SpeechSynthesisUtterance){label.textContent='ميزة الصوت غير مدعومة في هذا المتصفح. جرّب Chrome أو Edge أو Safari.';return}
      var queue=buildQueue(txt);
      if(!queue.length){label.textContent='لا يوجد نص قابل للقراءة في التحديد.';return}
      var token=++speechToken;speechBusy=true;speakBtn.hidden=true;stopBtn.hidden=false;label.textContent='جاري تجهيز الصوت…';
      try{window.speechSynthesis.cancel();if(window.speechSynthesis.paused)window.speechSynthesis.resume()}catch(e){}
      loadVoices(2500).then(function(voices){
        if(token!==speechToken)return;
        var arV=pickVoice(voices,'ar'),enV=pickVoice(voices,'en'),needsAr=queue.some(function(x){return x.lang==='ar'}),needsEn=queue.some(function(x){return x.lang==='en'});
        // القائمة اتحمّلت وفيها أصوات لكن مفيهاش عربي: نوضّح للمستخدم بدل ما نقرأ العربي بصوت غلط
        if(voices.length&&needsAr&&!arV){resetSpeechUI(noArabicHelp());return}
        queue.forEach(function(x){x.voice=x.lang==='ar'?arV:enV});
        var parts=[];if(needsAr)parts.push('العربية: '+shortName(arV));if(needsEn)parts.push('الإنجليزية: '+shortName(enV));
        label.textContent='جاري القراءة — '+parts.join(' • ');
        setTimeout(function(){if(token===speechToken)playQueue(queue,token)},80) // Chrome أحيانًا بيتجاهل speak() لو جه فورًا بعد cancel()
      })};
    stopBtn.onclick=function(){stopSpeaking('تم إيقاف القراءة')};
   selectionBar.querySelector('.selected-clear').onclick=function(){stopSpeaking();selectedText='';window.getSelection().removeAllRanges();selectionBar.hidden=true;selectionHint.hidden=true;label.textContent='حدّد نصًا من الدرس';};
 }

 var pager=m.querySelector('.pager-next');if(pager)pager.onclick=function(){pager.disabled=true;Promise.resolve(savePart(page+1)).then(function(ok){if(ok===false&&window.TData&&TData.toast)TData.toast('تعذّر حفظ التقدم الآن');location.href='?part='+(page+2)})};
 var prev=m.querySelector('.pager-prev');if(prev&&page>0)prev.href='?part='+page;
function savePart(n,done){var pid=c.lessonId||c.key;if(window.TData&&TData.saveLessonProgress&&pid)return TData.saveLessonProgress(pid,n,totalPages,!!done);return Promise.resolve(false)}
 
 var finish=m.querySelector('.finish-lesson');
 if(finish)finish.onclick=function(){
  if(finish.disabled)return;
  var note=m.querySelector('.finish-note'),RETRY='<i class="fa-solid fa-rotate" aria-hidden="true"></i> إعادة محاولة إنهاء الدرس';
  function failMsg(code){
   if(code==='permission-denied')return 'تعذّر الحفظ بسبب صلاحيات الحساب. سجّل الخروج ثم الدخول مرة أخرى وأعد المحاولة، وإن تكرر الأمر أبلغ المعلّم.';
   if(code==='timeout'||code==='unavailable'||!navigator.onLine)return 'تعذّر الاتصال بالإنترنت. تأكد من الاتصال ثم اضغط إعادة المحاولة.';
   if(code==='no-user')return 'لم يتم تسجيل الدخول. سجّل الدخول ثم أعد المحاولة.';
   if(code==='unknown-lesson')return 'تعذّر تحديد رقم الدرس. أبلغ المعلّم.';
   return 'لم يتم تأكيد الحفظ. تأكد من تسجيل الدخول والإنترنت، ثم اضغط إعادة المحاولة.'}
  function fail(code){finish.disabled=false;finish.innerHTML=RETRY;if(note)note.textContent=failMsg(code)}
  finish.disabled=true;finish.innerHTML='<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> جارٍ إنهاء الدرس…';
  if(note)note.textContent='جارٍ حفظ إكمال الدرس في لوحة التحكم…';
  var timer=new Promise(function(res){setTimeout(function(){res('timeout')},20000)});
  Promise.race([Promise.resolve().then(function(){return savePart(totalPages,true)}),timer]).then(function(ok){
   if(ok!==true){fail(ok==='timeout'?'timeout':((window.TData&&TData.lastSaveError&&TData.lastSaveError.code)||''));return}
   finish.hidden=true;var gl=m.querySelector('.game-link');
   if(gl){gl.hidden=false;try{gl.scrollIntoView({behavior:'smooth',block:'center'});gl.focus({preventScroll:true})}catch(e){}}
   if(note)note.textContent='أحسنت! تم حفظ إكمال الدرس في لوحة التحكم. يمكنك الآن الانتقال إلى اللعبة.';
   if(window.TData&&TData.toast)TData.toast('تم إكمال الدرس بنجاح')
  }).catch(function(e){console.warn('finish lesson failed',e);fail('')})};
 m.querySelectorAll('.lab-size').forEach(function(inp){var out=inp.parentNode.querySelector('.lab-output');inp.oninput=function(){out.textContent=inp.value+'px'}});m.querySelectorAll('.lab-apply').forEach(function(b){b.onclick=function(){var d=b.closest('.final-lab'),col=d.querySelector('.lab-color').value,sz=d.querySelector('.lab-size').value;d.querySelector('.lab-preview').style.background=col;d.querySelector('.lab-title').style.fontSize=sz+'px';d.querySelector('.lab-feedback').textContent='رائع! طبّقت CSS على المعاينة: تغيّر لون الخلفية إلى '+col+' وحجم العنوان إلى '+sz+'px.'}});

 m.querySelectorAll('.flip').forEach(function(b){b.onclick=function(){b.classList.toggle('open')}});
 m.querySelectorAll('.acc>button').forEach(function(b){b.onclick=function(){b.parentNode.classList.toggle('open')}});
 m.querySelectorAll('.demo-toggle').forEach(function(b){b.onclick=function(){var d=b.closest('.css-demo');var on=d.classList.toggle('applied');b.innerHTML=on?'<i class="fa-solid fa-rotate-left" aria-hidden="true"></i> إعادة المعاينة':'<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> تطبيق التنسيق';d.querySelector('.demo-feedback').textContent=on?'تم تطبيق قواعد CSS: تغيّر لون الخلفية والعنوان وحجم الخط.':'المعاينة قبل تطبيق CSS: تنسيق بسيط.';b.setAttribute('aria-pressed',on?'true':'false')}});
 }};
})();
