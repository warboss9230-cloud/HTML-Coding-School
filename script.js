'use strict';
/* =====================================================
   HTML Coding School — vanilla JS, no dependencies
   ===================================================== */

/* ---------- Persistent state (localStorage) ---------- */
const KEY = 'hcs-v1';
let S = { done: [], bm: [], scores: {}, recent: [], lang: 'en', theme: 'dark' };
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const log = m => { S.recent.unshift({ m, t: Date.now() }); S.recent = S.recent.slice(0, 8); save(); };

/* ---------- UI text (English / Hindi) ---------- */
const T = {
  en: { home:'Home', courses:'Courses', play:'Playground', proj:'Projects', quiz:'Quiz', saved:'Bookmarks', welcome:'Welcome back, Coder', total:'Total lessons', done:'Completed', prog:'Progress', quizzes:'Quizzes taken', cont:'Continue Learning', recent:'Recent activities', none:'No activity yet — start a lesson!', exp:'Explanation', syn:'Syntax', ex:'Example', out:'Output', task:'Practice exercise', try:'Try in editor', prev:'Previous', next:'Next', mark:'Mark as Completed', marked:'Completed ✓', run:'Run Code', reset:'Reset', clear:'Clear Output', live:'Live Preview', retry:'Retry Quiz', score:'Score', best:'Best', start:'Start Quiz', nxt:'Next question', open:'Open in editor', path:'Learning path', tag:'Beginner to Advanced — HTML, CSS and JavaScript' },
  hi: { home:'होम', courses:'कोर्स', play:'कोड एडिटर', proj:'प्रोजेक्ट', quiz:'क्विज़', saved:'बुकमार्क', welcome:'वापसी पर स्वागत है', total:'कुल पाठ', done:'पूरे हुए', prog:'प्रगति', quizzes:'क्विज़ दिए', cont:'पढ़ाई जारी रखें', recent:'हाल की गतिविधि', none:'अभी कोई गतिविधि नहीं', exp:'व्याख्या', syn:'सिंटैक्स', ex:'उदाहरण', out:'आउटपुट', task:'अभ्यास', try:'एडिटर में आज़माएँ', prev:'पिछला', next:'अगला', mark:'पूरा हुआ चिह्नित करें', marked:'पूरा ✓', run:'कोड चलाएँ', reset:'रीसेट', clear:'आउटपुट साफ़ करें', live:'लाइव प्रीव्यू', retry:'क्विज़ फिर दें', score:'स्कोर', best:'सर्वश्रेष्ठ', start:'क्विज़ शुरू करें', nxt:'अगला प्रश्न', open:'एडिटर में खोलें', path:'लर्निंग पाथ', tag:'शुरुआत से एडवांस तक — HTML, CSS और JavaScript' }
};
const t = k => (T[S.lang] || T.en)[k] || T.en[k];

/* ---------- Lesson data ----------
   Row format: title|English|Hindi|syntax|example code (~ = newline)|practice task */
const RAW = {
html: `Introduction to HTML|HTML is the markup language used to build web pages.|HTML वेब पेज बनाने की मार्कअप भाषा है।|<tag>content</tag>|<h1>Hello World</h1>~<p>My first web page</p>|Show your name in an h1.
HTML Basic Structure|Every page has doctype, html, head and body.|हर पेज में doctype, html, head और body होते हैं।|<html><head></head><body></body></html>|<!DOCTYPE html>~<html>~<head><title>My Page</title></head>~<body><p>Visible content</p></body>~</html>|Add a title and a paragraph.
Headings and Paragraphs|h1 to h6 make headings; p makes paragraphs.|h1 से h6 हेडिंग और p पैराग्राफ बनाते हैं।|<h1>…</h1> <p>…</p>|<h1>Big</h1>~<h3>Medium</h3>~<h6>Small</h6>~<p>A paragraph.</p>|Write one h2 and two paragraphs.
Text Formatting|Use b, i, u and mark to style text.|b, i, u और mark से टेक्स्ट को फॉर्मेट करें।|<b>bold</b> <i>italic</i>|<b>Bold</b> <i>Italic</i> <u>Underline</u> <mark>Highlight</mark>|Highlight one word.
Links|The a tag links pages using href.|a टैग href से पेजों को जोड़ता है।|<a href="URL">text</a>|<a href="https://developer.mozilla.org" target="_blank">Visit MDN</a>|Create a link to any website.
Images|The img tag shows pictures; always add alt text.|img टैग तस्वीर दिखाता है; alt टेक्स्ट ज़रूर लिखें।|<img src="file" alt="text">|<img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Ccircle cx='40' cy='40' r='36' fill='%238b5cf6'/%3E%3C/svg%3E" alt="Purple circle">|Set the width to 120.
Lists|ul is bulleted, ol is numbered.|ul बुलेट लिस्ट और ol नंबर वाली लिस्ट है।|<ul><li>item</li></ul>|<ul><li>HTML</li><li>CSS</li></ul>~<ol><li>Learn</li><li>Build</li></ol>|List three hobbies.
Tables|Tables use tr rows with th and td cells.|टेबल में tr पंक्ति और th/td सेल होते हैं।|<table><tr><td>…</td></tr></table>|<table border="1">~<tr><th>Name</th><th>Marks</th></tr>~<tr><td>Asha</td><td>90</td></tr>~</table>|Add one more student row.
Forms and Input|Forms collect user data with input tags.|फॉर्म input टैग से यूज़र का डेटा लेते हैं।|<form><input type="text"></form>|<form>~<label>Name <input type="text" placeholder="Your name"></label>~<input type="email" placeholder="Email">~<button>Send</button>~</form>|Add a password field.
Audio and Video|audio and video embed media with controls.|audio और video मीडिया को controls के साथ दिखाते हैं।|<audio controls src="file.mp3"></audio>|<audio controls></audio>~<video controls width="200"></video>|Add a src to the video.
Semantic HTML|Semantic tags describe the meaning of content.|सिमैंटिक टैग कंटेंट का अर्थ बताते हैं।|<header> <main> <footer>|<header><h1>My Site</h1></header>~<main><section><p>Content</p></section></main>~<footer>© 2026</footer>|Add a nav inside header.
Advanced HTML|details, progress and meter add rich widgets.|details, progress और meter उन्नत विजेट देते हैं।|<details><summary>…</summary></details>|<details><summary>Click me</summary>Hidden text</details>~<progress value="60" max="100"></progress>|Add a meter tag.
HTML Mini Projects|Combine headings, lists and links into a page.|हेडिंग, लिस्ट और लिंक मिलाकर पेज बनाएँ।|header + main + footer|<h1>My Profile</h1>~<ul><li>Student</li><li>Learner</li></ul>~<a href="#">Contact</a>|Build a profile page, then try the Projects tab.`,
css: `Introduction to CSS|CSS controls how HTML looks.|CSS बताता है कि HTML कैसा दिखेगा।|selector{property:value}|h1{color:#8b5cf6;text-align:center}|Change the h1 color.
CSS Selectors|Select by tag, .class or #id.|टैग, .class या #id से एलिमेंट चुनें।|p{} .box{} #id{}|p{color:teal}~.box{background:#fde68a}~button{font-weight:bold}|Style only the button.
Colors and Backgrounds|Use names, hex, rgb and gradients.|नाम, hex, rgb और ग्रेडिएंट इस्तेमाल करें।|background:linear-gradient(…)|.box{background:linear-gradient(90deg,#8b5cf6,#06b6d4);color:#fff}|Make a red gradient.
Fonts and Text|Control font, size, weight and alignment.|फॉन्ट, साइज़, वज़न और अलाइनमेंट बदलें।|font-family, font-size|h1{font-family:Georgia,serif;letter-spacing:2px}~p{font-size:20px;text-align:center}|Make paragraphs italic.
Box Model|Content, padding, border and margin form a box.|कंटेंट, पैडिंग, बॉर्डर और मार्जिन मिलकर बॉक्स बनाते हैं।|width, padding, border, margin|.box{width:200px;padding:16px;border:3px solid #8b5cf6;margin:10px}|Set the width to 300px.
Margin and Padding|Margin is outside space; padding is inside.|मार्जिन बाहर की और पैडिंग अंदर की जगह है।|margin:10px 20px|.box{margin:20px auto;padding:20px 40px;background:#e0e7ff;width:60%}|Change the margin to 0.
Borders and Shadows|border-radius and box-shadow add depth.|border-radius और box-shadow गहराई देते हैं।|box-shadow:x y blur color|.box{border-radius:16px;box-shadow:0 8px 20px rgba(0,0,0,.3)}|Make the box a pill shape.
Flexbox|display:flex arranges children in a row.|display:flex बच्चों को एक पंक्ति में सजाता है।|display:flex;gap:10px|.row{display:flex;gap:10px;justify-content:space-between}~.box{background:#a5f3fc}|Use align-items:center.
CSS Grid|display:grid builds rows and columns.|display:grid पंक्ति और कॉलम बनाता है।|grid-template-columns|.row{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}~.box{background:#fbcfe8}|Make it 2 columns.
Responsive Design|Media queries adapt layout to screen width.|मीडिया क्वेरी स्क्रीन के अनुसार लेआउट बदलती हैं।|@media(max-width:600px){}|.row{display:flex;gap:8px}~@media(max-width:400px){.row{flex-direction:column}}|Change the breakpoint.
Animations|@keyframes with animation create motion.|@keyframes और animation से गति बनती है।|animation:name 1s infinite|@keyframes pulse{50%{transform:scale(1.2)}}~.box{animation:pulse 1.5s infinite}|Change the duration.
Advanced CSS Projects|Use variables and transitions to build components.|वेरिएबल और ट्रांज़िशन से कॉम्पोनेंट बनाएँ।|:root{--c:#8b5cf6}|:root{--c:#8b5cf6}~button{background:var(--c);color:#fff;border:0;padding:10px 20px;border-radius:8px;transition:.3s}~button:hover{transform:scale(1.1)}|Build a hover card.`,
js: `Introduction to JavaScript|JavaScript makes web pages interactive.|JavaScript वेब पेज को इंटरैक्टिव बनाता है।|out(value)  // shows output here|out('Hello, JavaScript!');|Print your name.
Variables|let and const store values.|let और const वैल्यू स्टोर करते हैं।|let name = value;|let city='Delhi';~const year=2026;~out(city+' '+year);|Store your age.
Data Types|String, Number, Boolean, null, undefined.|String, Number, Boolean, null, undefined डेटा टाइप हैं।|typeof value|out(typeof 'hi');~out(typeof 42);~out(typeof true);|Check typeof null.
Operators|Arithmetic, comparison and logical operators.|गणितीय, तुलना और लॉजिकल ऑपरेटर।|+ - * / === &&|out(10+5*2);~out(5===5);~out(3>2 && 2>1);|Try the % operator.
Conditions|if/else runs code based on a condition.|if/else शर्त के अनुसार कोड चलाता है।|if(cond){…}else{…}|const m=72;~if(m>=40){out('Pass')}else{out('Fail')}|Add a message for 90+.
Loops|for repeats code several times.|for कोड को कई बार दोहराता है।|for(let i=0;i<n;i++){}|for(let i=1;i<=5;i++){out('Number '+i)}|Print the table of 2.
Functions|Functions are reusable blocks of code.|फंक्शन दोबारा इस्तेमाल होने वाला कोड ब्लॉक है।|function name(a){return a}|function add(a,b){return a+b}~out(add(2,3));|Write a multiply function.
Arrays|Arrays hold lists of values.|ऐरे वैल्यू की लिस्ट रखते हैं।|const a=[1,2,3]|const f=['apple','mango'];~f.push('kiwi');~f.forEach(x=>out(x));|Remove an item with pop().
Objects|Objects store key-value pairs.|ऑब्जेक्ट key-value जोड़े रखते हैं।|const o={key:value}|const s={name:'Asha',age:15};~out(s.name+' is '+s.age);|Add a city key.
DOM Manipulation|The DOM lets JavaScript change the page.|DOM से JavaScript पेज बदल सकता है।|document.querySelector(…)|const h=document.createElement('h2');~h.textContent='Created by JS';~document.body.append(h);|Change its color.
Events|Events react to clicks and typing.|इवेंट क्लिक और टाइपिंग पर प्रतिक्रिया देते हैं।|el.addEventListener(…)|const b=document.createElement('button');~b.textContent='Click me';~b.addEventListener('click',()=>out('Clicked!'));~document.body.append(b);|Count the clicks.
Mini Projects|Combine DOM, events and functions.|DOM, इवेंट और फंक्शन मिलाकर प्रोजेक्ट बनाएँ।|function + event + DOM|let n=0;~const b=document.createElement('button');~b.textContent='Count: 0';~b.onclick=()=>{b.textContent='Count: '+(++n)};~document.body.append(b);|Add a reset button.`
};
const NAMES = { html: 'HTML Course', css: 'CSS Course', js: 'JavaScript Course' };
const COURSES = {};
for (const k in RAW) COURSES[k] = RAW[k].split('\n').map((r, i) => {
  const [t, en, hi, sy, code, task] = r.split('|');
  return { id: k + i, c: k, i, t, en, hi, sy, code: code.replace(/~/g, '\n'), task };
});
const all = Object.values(COURSES).flat();
// Learning path: first lessons Beginner, middle Intermediate, last Advanced
const level = i => i < 4 ? 'Beginner' : i < 9 ? 'Intermediate' : 'Advanced';

/* ---------- Quiz data: question|A|B|C|D|correct index ---------- */
const QZ = { html: `What does HTML stand for?|Hyper Text Markup Language|High Tech Modern Language|Hyperlinks Text Mark Language|Home Tool Markup Language|0
Which tag creates the largest heading?|<h6>|<h1>|<head>|<header>|1
Which attribute gives an image alternate text?|title|src|alt|href|2
Which tag makes an ordered list?|<ul>|<li>|<dl>|<ol>|3`,
css: `Which property changes text color?|font-color|color|text-color|fg|1
Which display value enables Flexbox?|block|inline|flex|grid-flex|2
Which property adds space inside the border?|margin|padding|gap|outline|1
Which unit is relative to the viewport width?|px|em|vw|pt|2`,
js: `Which keyword declares a block-scoped variable?|var|let|dim|int|1
What does typeof "hi" return?|string|text|char|str|0
Which method adds an item to the end of an array?|push|pop|shift|add|0
Which method selects an element by id?|querySelectorAll|getElementById|getElement|findId|1` };
const QS = {};
for (const k in QZ) QS[k] = QZ[k].split('\n').map(r => { const p = r.split('|'); return { q: p[0], o: p.slice(1, 5), a: +p[5] }; });

/* ---------- Projects (each loads into the editor) ---------- */
const PR = [
 { n: 'Personal Portfolio Website', h: '<div class="card"><div class="av">H</div><h1>Your Name</h1><p>Web Developer</p><ul id="skills"><li>HTML</li><li>CSS</li><li>JavaScript</li></ul></div>', c: 'body{margin:0;display:grid;place-items:center;min-height:100vh;background:#1e1b4b;font-family:sans-serif}.card{background:#fff;padding:24px;border-radius:16px;text-align:center}.av{width:70px;height:70px;border-radius:50%;margin:auto;background:linear-gradient(135deg,#8b5cf6,#06b6d4);color:#fff;font:700 30px/70px sans-serif}', j: '' },
 { n: 'Calculator', h: '<input id="d" readonly><div id="g"></div><button onclick="d.value=\'\'">C</button>', c: 'input{width:100%;font-size:24px;padding:8px}#g{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:8px 0}button{padding:14px;font-size:18px}', j: "'789/456*123-0.=+'.split('').forEach(k=>{const b=document.createElement('button');b.textContent=k;b.onclick=()=>{if(k=='=')try{d.value=eval(d.value)}catch(e){d.value='Error'}else d.value+=k};g.append(b)});" },
 { n: 'Digital Clock', h: '<div id="c"></div>', c: '#c{font:700 14vw monospace;text-align:center;color:#06b6d4;background:#111;padding:20px;border-radius:12px}', j: 'const tick=()=>c.textContent=new Date().toLocaleTimeString();tick();setInterval(tick,1000);' },
 { n: 'Registration Form', h: '<form id="f"><input id="n" placeholder="Name" required><input id="e" type="email" placeholder="Email" required><input id="p" type="password" placeholder="Password (min 6)" required><button>Register</button><p id="m"></p></form>', c: 'form{display:grid;gap:8px;max-width:300px;margin:auto}input,button{padding:10px}', j: "f.onsubmit=e=>{e.preventDefault();m.textContent=p.value.length<6?'Password too short':'Welcome, '+n.value+'!'}" },
 { n: 'Landing Page', h: '<section class="hero"><h1>Learn. Build. Launch.</h1><p>Start your journey today.</p><a href="#">Get Started</a></section>', c: 'body{margin:0;padding:0!important}.hero{padding:60px 20px;text-align:center;color:#fff;background:linear-gradient(135deg,#8b5cf6,#06b6d4)}a{display:inline-block;margin-top:12px;padding:10px 22px;background:#fff;color:#6d28d9;border-radius:30px;text-decoration:none}', j: '' },
 { n: 'To-Do List', h: '<input id="i" placeholder="New task"><button id="a">Add</button><ul id="l"></ul>', c: 'li{cursor:pointer;margin:6px 0}.d{text-decoration:line-through;opacity:.5}', j: "a.onclick=()=>{if(!i.value)return;const li=document.createElement('li');li.textContent=i.value;li.onclick=()=>li.classList.toggle('d');const x=document.createElement('button');x.textContent='✕';x.onclick=e=>{e.stopPropagation();li.remove()};li.append(' ',x);l.append(li);i.value=''}" },
 { n: 'Simple Game (Guess the Number)', h: '<h2>Guess 1-20</h2><input id="g" type="number"><button id="b">Guess</button><p id="m"></p>', c: 'input,button{padding:8px}', j: "let s=Math.ceil(Math.random()*20),n=0;b.onclick=()=>{n++;const v=+g.value;m.textContent=v==s?'Correct in '+n+' tries! 🎉':v<s?'Too low':'Too high';if(v==s){s=Math.ceil(Math.random()*20);n=0}}" }
];

/* ---------- Helpers ---------- */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pct = c => Math.round(COURSES[c].filter(l => S.done.includes(l.id)).length / COURSES[c].length * 100);
const find = id => all.find(l => l.id === id);

// Build the sandboxed preview document. out() prints text for JS examples.
function doc(h, css, js) {
  return '<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:sans-serif;padding:12px;color:#111;background:#fff}' + css +
    '</style></head><body>' + h + '<script>const out=t=>document.body.insertAdjacentHTML("beforeend","<p>"+t+"</p>");try{' + js +
    '}catch(e){out("Error: "+e.message)}<\/script></body></html>';
}
const DEMO = '<h1>Title</h1><p>Paragraph text</p><div class="box">Box</div><div class="row"><div class="box">1</div><div class="box">2</div><div class="box">3</div></div><button>Button</button>';
// Splits a lesson example into editor panes depending on its course
const parts = l => l.c === 'html' ? { html: l.code, css: '', js: '' } : l.c === 'css' ? { html: DEMO, css: l.code, js: '' } : { html: '', css: '', js: l.code };

/* ---------- Editor state ---------- */
const DEF = () => ({ html: '<h1>Hello, Coder!</h1>\n<button id="b">Click me</button>', css: 'h1{color:#8b5cf6}', js: "b.onclick=()=>out('Clicked!');", last: '' });
let ed = DEF();
let cur = { view: 'home', lesson: null, tab: 'html', quiz: null };

/* ---------- Views ---------- */
const stat = (v, l) => `<div class="card"><b>${v}</b><span class="muted">${l}</span></div>`;
const rowL = l => `<div class="lesson" data-a="lesson" data-v="${l.id}"><span>${S.done.includes(l.id) ? '✅' : '⬜'} ${l.i + 1}. ${esc(l.t)}</span><span><span class="tag">${level(l.i)}</span> ${S.bm.includes(l.id) ? '⭐' : ''}</span></div>`;

const VIEWS = {
  home() {
    const tot = all.length, dn = all.filter(l => S.done.includes(l.id)).length, nx = all.find(l => !S.done.includes(l.id));
    const p = Math.round(dn / tot * 100);
    return `<h2>${t('welcome')} 👋</h2><p class="muted">${t('tag')}</p>
    <div class="stats">${stat(tot, t('total'))}${stat(dn, t('done'))}${stat(p + '%', t('prog'))}${stat(Object.keys(S.scores).length, t('quizzes'))}${stat(S.bm.length, t('saved'))}</div>
    <div class="bar"><i style="width:${p}%"></i></div>
    ${nx ? `<button class="btn" data-a="lesson" data-v="${nx.id}">${t('cont')} → ${esc(nx.t)}</button>` : '<p>🎉 All lessons completed!</p>'}
    <h3>${t('courses')}</h3><div class="grid">${Object.keys(COURSES).map(c => `<div class="card"><b>${NAMES[c]}</b><span class="muted">${pct(c)}%</span><div class="bar"><i style="width:${pct(c)}%"></i></div><button class="btn alt" data-a="view" data-v="courses">${t('courses')}</button></div>`).join('')}</div>
    <h3>${t('recent')}</h3>${S.recent.length ? `<ul class="list">${S.recent.map(r => `<li>${esc(r.m)} <span class="muted">· ${new Date(r.t).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}</span></li>`).join('')}</ul>` : `<p class="muted">${t('none')}</p>`}`;
  },
  courses() {
    return `<h2>${t('courses')}</h2>` + Object.keys(COURSES).map(c => `<h3>${NAMES[c]} <small class="muted">${pct(c)}%</small></h3><div class="bar"><i style="width:${pct(c)}%"></i></div>${COURSES[c].map(rowL).join('')}`).join('');
  },
  lesson() {
    const l = find(cur.lesson), cs = COURSES[l.c], p = cs[l.i - 1], n = cs[l.i + 1], d = S.done.includes(l.id), pt = parts(l);
    const ex = S.lang === 'hi' ? [['हिं', l.hi], ['EN', l.en]] : [['EN', l.en], ['हिं', l.hi]];
    return `<p class="muted">${NAMES[l.c]} · ${t('path')}: <span class="tag">${level(l.i)}</span></p><h2>${l.i + 1}. ${esc(l.t)}</h2>
    <button class="btn alt" data-a="bm" data-v="${l.id}">${S.bm.includes(l.id) ? '⭐ Bookmarked' : '☆ Bookmark'}</button>
    <h3>${t('exp')}</h3><div class="card">${ex.map(e => `<p><b>${e[0]}</b> ${esc(e[1])}</p>`).join('')}</div>
    <h3>${t('syn')}</h3><pre>${esc(l.sy)}</pre>
    <h3>${t('ex')}</h3><pre>${esc(l.code)}</pre><button class="btn" data-a="try" data-v="${l.id}">${t('try')}</button>
    <h3>${t('out')}</h3><iframe sandbox="allow-scripts" srcdoc="${esc(doc(pt.html, pt.css, pt.js))}"></iframe>
    <h3>${t('task')}</h3><div class="card">✍️ ${esc(l.task)}</div><br>
    <div class="row"><button class="btn alt" ${p ? `data-a="lesson" data-v="${p.id}"` : 'disabled'}>← ${t('prev')}</button>
    <button class="btn" data-a="done" data-v="${l.id}">${d ? t('marked') : t('mark')}</button>
    ${n ? `<button class="btn alt" data-a="lesson" data-v="${n.id}">${t('next')} →</button>` : `<button class="btn alt" data-a="qstart" data-v="${l.c}">${t('quiz')} →</button>`}</div>`;
  },
  play() {
    return `<h2>${t('play')}</h2><div class="row">${['html', 'css', 'js'].map(x => `<button class="btn${cur.tab === x ? '' : ' alt'}" data-a="tab" data-v="${x}">${x.toUpperCase()}</button>`).join('')}</div>
    <textarea id="code" spellcheck="false" autocapitalize="off" autocomplete="off">${esc(ed[cur.tab])}</textarea>
    <div class="row"><button class="btn" data-a="run">▶ ${t('run')}</button><button class="btn alt" data-a="reset">${t('reset')}</button><button class="btn alt" data-a="clear">${t('clear')}</button></div>
    <h3>${t('live')}</h3><iframe id="prev" sandbox="allow-scripts" srcdoc="${esc(ed.last)}"></iframe>`;
  },
  proj() {
    return `<h2>${t('proj')}</h2><div class="grid">${PR.map((p, i) => `<div class="card"><b style="font-size:1.1rem">${esc(p.n)}</b><br><button class="btn" data-a="proj" data-v="${i}">${t('open')}</button></div>`).join('')}</div>`;
  },
  quiz() {
    const q = cur.quiz;
    if (!q) return `<h2>${t('quiz')}</h2><div class="grid">${Object.keys(COURSES).map(c => `<div class="card"><b style="font-size:1.1rem">${NAMES[c]}</b><span class="muted">${t('best')}: ${S.scores[c] !== undefined ? S.scores[c] + '/' + QS[c].length : '–'}</span><br><button class="btn" data-a="qstart" data-v="${c}">${t('start')}</button></div>`).join('')}</div>`;
    const Q = QS[q.c];
    if (q.i >= Q.length) return `<h2>${t('quiz')}: ${NAMES[q.c]}</h2><div class="card"><b>${t('score')}: ${q.s}/${Q.length}</b><p>${q.s === Q.length ? '🏆 Perfect!' : q.s >= Q.length / 2 ? '👍 Good job!' : '📖 Keep practising!'}</p></div><button class="btn" data-a="qstart" data-v="${q.c}">${t('retry')}</button><button class="btn alt" data-a="qexit">${t('quiz')}</button>`;
    const cu = Q[q.i];
    return `<h2>${t('quiz')} ${q.i + 1}/${Q.length}</h2><div class="card"><p><b>${esc(cu.q)}</b></p>${cu.o.map((o, k) => `<button class="opt${q.a === null ? '' : k === cu.a ? ' ok' : k === q.a ? ' bad' : ''}" data-a="ans" data-v="${k}">${esc(o)}</button>`).join('')}
    ${q.a === null ? '' : `<p>${q.a === cu.a ? '✅ Correct!' : '❌ Correct answer: ' + esc(cu.o[cu.a])}</p><button class="btn" data-a="qnext">${t('nxt')}</button>`}</div>`;
  },
  saved() {
    const b = all.filter(l => S.bm.includes(l.id));
    return `<h2>${t('saved')}</h2>${b.length ? b.map(rowL).join('') : '<p class="muted">☆</p>'}`;
  },
  search() {
    const q = cur.q.toLowerCase(), r = all.filter(l => (l.t + l.en + l.hi).toLowerCase().includes(q));
    return `<h2>🔍 “${esc(cur.q)}”</h2>${r.length ? r.map(rowL).join('') : '<p class="muted">No lessons found.</p>'}`;
  }
};

/* ---------- Rendering ---------- */
const NAV = [['home', '🏠'], ['courses', '📚'], ['play', '💻'], ['proj', '🛠'], ['quiz', '📝'], ['saved', '⭐']];
function render() {
  document.documentElement.dataset.theme = S.theme;
  $('themeBtn').textContent = S.theme === 'dark' ? '🌙' : '☀️';
  $('nav').innerHTML = NAV.map(n => `<button class="${cur.view === n[0] ? 'on' : ''}" data-a="view" data-v="${n[0]}">${n[1]} ${t(n[0])}</button>`).join('');
  $('nav').classList.remove('open');
  $('app').innerHTML = VIEWS[cur.view]();
  window.scrollTo(0, 0);
}
const go = v => { if (v !== 'quiz') cur.quiz = null; cur.view = v; render(); };
const openLesson = id => { cur.lesson = id; cur.view = 'lesson'; render(); };

/* ---------- Actions (single delegated click handler) ---------- */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]'); if (!el) return;
  const a = el.dataset.a, v = el.dataset.v;
  if (a === 'view') return go(v);
  if (a === 'lesson') return openLesson(v);
  if (a === 'done') {
    const k = S.done.indexOf(v);
    if (k < 0) { S.done.push(v); log('Completed: ' + find(v).t); } else S.done.splice(k, 1);
    save(); return render();
  }
  if (a === 'bm') { const k = S.bm.indexOf(v); k < 0 ? S.bm.push(v) : S.bm.splice(k, 1); save(); return render(); }
  if (a === 'try') { const p = parts(find(v)); ed = { ...DEF(), ...p }; cur.tab = find(v).c; log('Practised: ' + find(v).t); return go('play'); }
  if (a === 'tab') { cur.tab = v; return render(); }
  if (a === 'run') { ed.last = doc(ed.html, ed.css, ed.js); $('prev').srcdoc = ed.last; return; }
  if (a === 'clear') { ed.last = ''; $('prev').srcdoc = ''; return; }
  if (a === 'reset') { ed = DEF(); cur.tab = 'html'; return render(); }
  if (a === 'proj') { const p = PR[v]; ed = { html: p.h, css: p.c, js: p.j, last: '' }; cur.tab = 'html'; log('Opened project: ' + p.n); go('play'); return $('prev').srcdoc = (ed.last = doc(p.h, p.c, p.j)); }
  if (a === 'qstart') { cur.quiz = { c: v, i: 0, s: 0, a: null }; cur.view = 'quiz'; return render(); }
  if (a === 'qexit') return go('quiz');
  if (a === 'ans') {
    const q = cur.quiz; if (q.a !== null) return;
    q.a = +v; if (q.a === QS[q.c][q.i].a) q.s++; return render();
  }
  if (a === 'qnext') {
    const q = cur.quiz; q.i++; q.a = null;
    if (q.i >= QS[q.c].length) { S.scores[q.c] = Math.max(S.scores[q.c] || 0, q.s); log(`Quiz ${NAMES[q.c]}: ${q.s}/${QS[q.c].length}`); }
    render();
  }
});

/* ---------- Editor typing, Tab key ---------- */
document.addEventListener('input', e => { if (e.target.id === 'code') ed[cur.tab] = e.target.value; });
document.addEventListener('keydown', e => {
  if (e.target.id === 'code' && e.key === 'Tab') {
    e.preventDefault(); const x = e.target;
    x.setRangeText('  ', x.selectionStart, x.selectionEnd, 'end'); ed[cur.tab] = x.value;
  }
});

/* ---------- Header controls ---------- */
$('menuBtn').onclick = () => $('nav').classList.toggle('open');
$('themeBtn').onclick = () => { S.theme = S.theme === 'dark' ? 'light' : 'dark'; save(); render(); };
$('langBtn').onclick = () => { S.lang = S.lang === 'en' ? 'hi' : 'en'; save(); render(); };
$('search').oninput = e => {
  cur.q = e.target.value.trim();
  if (cur.q) { cur.view = 'search'; render(); } else go('home');
};

render();
