const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
// [Arabic, English]
const T = {
  jnS1:['مبنى بواجهة حجرية','Stone-clad building'], jiS1:['تركيب سلالم وأرضيات خارجية','Exterior steps and paving'],
  jnS2:['مدخل فيلا','Villa entrance'], jiS2:['رخام وباب خشب وإضاءة','Marble, wooden door and lighting'],
  jnS3:['محطة وقود','Fuel station'], jiS3:['مظلة وأرضيات وإضاءة','Canopy, paving and lighting'],
  jnS4:['محطة ومبنى خدمات','Terminal and services building'], jiS4:['أرضيات إنترلوك وواجهات','Interlock paving and facades'],
  jnS5:['قواطيع حمامات','Toilet cubicles'], jiS5:['قواطيع وتشطيبات','Partitions and finishes'],
  jnS6:['تشطيب دورة مياه','Washroom fit-out'], jiS6:['سيراميك وقواطيع وإضاءة','Tiling, partitions and lighting'],
  jnS7:['تكسية واجهة بالحجر','Stone facade cladding'], jiS7:['أعمال حجر أثناء التنفيذ','Stonework in progress'],
  jnR1:['درابزين زجاج واستانلس','Glass and stainless railing'], jiR1:['سلم داخلي','Interior staircase'],
  jnR2:['فيلا الجوهرة','Al Gawhara Villa'], jiR2:['درابزين استانلس لسلم دائري','Curved stainless stair railing'],
  jnR3:['مستشفى 150','Hospital 150'], jiR3:['درابزين سلم استانلس','Stainless stair railing'],
  jnR4:['سلم رخام دائري','Curved marble staircase'], jiR4:['درابزين استانلس','Stainless railing'],
  jnR5:['درابزين سلم متعدد الأدوار','Multi-floor stair railing'], jiR5:['استانلس وزجاج','Stainless steel and glass'],
  jnR6:['درابزين بتصميم مموج','Wave-pattern railing'], jiR6:['استانلس مشغول','Custom stainless work'],
  jnR7:['الآثاريين','Al Athariyin'], jiR7:['درابزين استانلس للمدخل الخارجي','Stainless entrance railing'],
  allD:['المزيد من التصميمات','More Designs'], less:['عرض أقل','Show Less'],
  dsT:['أفكار تصميمات معمارية','Architectural design ideas'], dsP:['صور استرشادية وليست من تنفيذنا','Reference images, not our own work'],
  jnSt:['ستاد رياضي','Sports stadium'], jiSt:['المدرجات والملعب ومضمار الجري','Stands, pitch and running track'],
  allP:['المزيد من المشاريع','More Projects'],
  jn4:['واجهات مجمع مباني','Building complex facades'], ji4:['زجاج وطوب وساحة خارجية','Glazing, brickwork and courtyard'],
  jn5:['ساحة داخلية للمجمع','Inner courtyard'], ji5:['أرضيات وسلالم ودرابزين','Paving, stairs and railings'],
  jn6:['حمام سباحة خارجي','Outdoor swimming pool'], ji6:['حمام سباحة وتشطيب المحيط','Pool and surrounding finishes'],
  jn7:['حمام سباحة مغطى','Indoor swimming pool'], ji7:['تبليط حمام سباحة أثناء التنفيذ','Pool tiling in progress'],
  jn8:['تنسيق حدائق','Landscaping'], ji8:['مسطحات خضراء وممرات','Green areas and walkways'],
  vd:['عرض التفاصيل','View Details'],
  cnYears:['سنة خبرة','Years of experience'],
  pbYears:['20 سنة','20 years'], pbJobs:['30 مشروع','30 projects'],
  callB:['اتصل دلوقتي','Call now'],
  jn9:['تشطيب شقة 10','Apartment finishing 10'], ji9:['الهرم، تشطيبات','Haram, finishing works'],
  jn10:['مبنى إداري 11','Office building 11'], ji10:['الهرم، توريدات عمومية','Haram, general supplies'],
  jn11:['ترميم مبنى 12','Building restoration 12'], ji11:['الهرم، ترميم وصيانة','Haram, restoration and maintenance'],
  jn12:['عمارة سكنية 13','Residential building 13'], ji12:['الدقي، مقاولات عامة','Dokki, general contracting'],
  jn13:['تشطيب شقة 14','Apartment finishing 14'], ji13:['الدقي، تشطيبات','Dokki, finishing works'],
  jn14:['مبنى إداري 15','Office building 15'], ji14:['الدقي، توريدات عمومية','Dokki, general supplies'],
  jn15:['ترميم مبنى 16','Building restoration 16'], ji15:['الدقي، ترميم وصيانة','Dokki, restoration and maintenance'],
  jn16:['عمارة سكنية 17','Residential building 17'], ji16:['المعادي، مقاولات عامة','Maadi, general contracting'],
  jn17:['تشطيب شقة 18','Apartment finishing 18'], ji17:['المعادي، تشطيبات','Maadi, finishing works'],
  jn18:['مبنى إداري 19','Office building 19'], ji18:['المعادي، توريدات عمومية','Maadi, general supplies'],
  jn19:['ترميم مبنى 20','Building restoration 20'], ji19:['المعادي، ترميم وصيانة','Maadi, restoration and maintenance'],
  bT:['رؤية في أرقام','Roaya at a glance'], b0:['الخبرة','Experience'], b1:['المشاريع المتسلمة','Projects delivered'], b2:['رضا العملاء','Client satisfaction'],
  jn0:['مبنى متعدد الأدوار','Multi-storey building'], ji0:['صالة داخلية بسقف معدني','Atrium with a steel roof'],
  jn1:['فيلا سكنية','Residential villa'], ji1:['واجهة خارجية وحديقة','Exterior facade and garden'],
  jn2:['مبنى تجاري','Commercial building'], ji2:['واجهات حجرية وبرجولة خشبية','Stone facades and a wooden pergola'],
  jn3:['ممشى بين مباني تعليمية وإدارية','Walkway between buildings'], ji3:['أرضيات ودرابزين وأحواض زرع','Paving, railings and planters'],
  nH:['الرئيسية','Home'], nA:['من نحن','About us'], nS:['خدماتنا','Services'], nJ:['مشاريعنا','Our projects'], jL:['نماذج من أعمالنا','Samples of our work'],
  pImg:['صورة المشروع','Project photo'], pName:['اسم المشروع','Project name'], pInfo:['المكان ونوع الشغل','Location and type of work'], nC:['تواصل معنا','Contact'],
  more:['كل الخدمات وخطوات العمل','All services and our process'], ctaT:['عندك مشروع؟ خلينا نتكلم','Have a project? Let’s talk'],
  aL:['رؤية للتوريدات العمومية والمقاولات','Roaya General Supplies & Contracting'], aT:['تعرّف على رؤية','Get to know Roaya'],
  aP1:['رؤية للتوريدات العمومية والمقاولات، مقرها المنيب بالجيزة، تعمل في المقاولات العامة والتشطيبات والتوريدات والترميم والصيانة.','Roaya General Supplies & Contracting, based in El Mounib, Giza, works in general contracting, finishing, supplies, restoration and maintenance.'],
  aP2:['نبدأ بمعاينة الموقع، ثم نقدم مقايسة واضحة، ونتابع التنفيذ حتى التسليم.','We start with a site visit, give you a clear quotation, and follow the work through to handover.'],
  vT:['ما نلتزم به','Our commitments'],
  v0:['وضوح الأسعار','Clear pricing'], w0:['بنود وأسعار واضحة قبل البدء.','Clear items and prices before we start.'],
  v1:['متابعة مستمرة','Close follow-up'], w1:['نتابع كل مرحلة من مراحل التنفيذ.','We follow up on every stage of the work.'],
  v2:['تسليم بعد المراجعة','Reviewed handover'], w2:['نراجع الأعمال معك قبل التسليم.','We review the work with you before handing it over.'],
  sL:['من الأساسات حتى تسليم المفتاح','From foundations to handover'],
  cL:['اتصل بنا أو زورنا في العنوان التالي','Call us or visit us at the address below'],
  addrT:['العنوان','Address'], waL:['ابعتلنا رسالة','Send us a message'], phoneT:['التليفون','Phone'], dir:['الاتجاهات على خرائط جوجل','Get directions'],
  addr:['شارع محمد السوهاجي، المنيب، الجيزة','Mohamed El Sohagy St., El Mounib, Giza'],
  h1:['نبني لك مكاناً تعتمد عليه','Building places you can rely on'], call:['اتصل بنا','Call us'], wa:['واتساب','WhatsApp'], waB:['افتح واتساب','Open WhatsApp'],
  lead:['رؤية للتوريدات العمومية والمقاولات: نبني ونشطّب ونورّد، من الأساسات حتى تسليم المفتاح.','Roaya General Supplies & Contracting: we build, finish and supply, from foundations to handover.'],
  cta:['ابدأ مشروعك','Start your project'],
  sT:['ما الذي نقدمه','What we do'], pT:['مشروعك خطوة بخطوة','Your project, step by step'],
  s0:['المقاولات العامة','General contracting'], d0:['تنفيذ المباني السكنية والتجارية من الأساسات حتى الواجهات.','Residential and commercial buildings, from foundations to façades.'],
  s1:['التشطيبات','Finishing works'], d1:['محارة ودهانات وأرضيات وكهرباء وسباكة.','Plastering, paint, flooring, electrical and plumbing.'],
  s2:['التوريدات العمومية','General supplies'], d2:['مواد البناء ومستلزمات المشروعات في موعدها.','Building materials and site supplies, delivered on time.'],
  s3:['الترميم والصيانة','Restoration & maintenance'], d3:['علاج الشروخ والرطوبة وتجديد المباني.','Fixing cracks and damp, and renewing older buildings.'],
  p0:['المعاينة','Site visit'], q0:['نزور الموقع ونفهم احتياجك.','We visit the site and learn what you need.'],
  p1:['المقايسة','Quotation'], q1:['بنود وأسعار واضحة قبل البدء.','Clear items and prices before we start.'],
  p2:['التنفيذ','Construction'], q2:['متابعة مستمرة لكل مرحلة.','Close follow-up at every stage.'],
  p3:['التسليم','Handover'], q3:['نراجع الأعمال معك ثم نسلّم.','We review the work with you, then hand it over.'],
  qT:['اطلب عرض سعر','Request a quote'], qL:['اختر ما تحتاجه، وسيصلنا طلبك جاهزاً على واتساب.','Pick what you need and your request reaches us on WhatsApp.'],
  owner:['تامر صلاح','Tamer Salah'],
  fN:['الاسم','Name'], fT:['نوع المشروع','Project type'], fS:['الخدمات المطلوبة','Services needed'], fD:['موعد المعاينة','Visit date'], fM:['تفاصيل إضافية','More details'],
  t0:['سكني','Residential'], t1:['تجاري','Commercial'], t2:['إداري','Office'], t3:['صناعي','Industrial'],
  pick:['اختر','Select'], none:['لا توجد اختيارات أخرى','No more options'],
  send:['إرسال على واتساب','Send on WhatsApp'], hi:['السلام عليكم، أريد عرض سعر','Hello, I would like a quote'],
  foot:['© رؤية للتوريدات العمومية والمقاولات','© Roaya General Supplies & Contracting']
};
const load = k => { try { return localStorage.getItem(k) } catch { return null } };
const save = (k, v) => { try { localStorage.setItem(k, v) } catch {} };
let L = load('lang') === 'en' ? 1 : 0, picker;
const sel = {};
const t = k => T[k]?.[L] ?? '';
const n = [0,1,2,3];

if ($('.cards') && !$('.project')) $('.cards').innerHTML = n.map(i => `<article class="card"><div class="ph ph${i}"></div><div><h3 data-t="s${i}"></h3><p data-t="d${i}"></p></div></article>`).join('');
if ($('.steps')) $('.steps').innerHTML = n.map(i => `<li><h3 data-t="p${i}"></h3><p data-t="q${i}"></p></li>`).join('');

function selects() {
  if (!window.Choices || !$('#type')) return;
  [['type','t'],['serv','s']].forEach(([id, p]) => {
    const el = $('#' + id);
    const keep = sel[id] ? [].concat(sel[id].getValue(true)) : [];
    sel[id]?.destroy();
    el.innerHTML = n.map(i => `<option value="${p+i}" ${keep.includes(p+i) ? 'selected' : ''}>${t(p+i)}</option>`).join('');
    sel[id] = new Choices(el, { searchEnabled:false, shouldSort:false, itemSelectText:'', removeItemButton:el.multiple,
      placeholderValue:t('pick'), noChoicesText:t('none') });
  });
}

function render() {
  const root = document.documentElement;
  root.lang = L ? 'en' : 'ar';
  root.dir = L ? 'ltr' : 'rtl';
  $$('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
  const page = document.body.dataset.page;
  document.title = page === 'nH' ? (L ? 'Roaya General Supplies & Contracting' : 'رؤية للتوريدات العمومية والمقاولات') : `${t(page)} | ${L ? 'Roaya' : 'رؤية'}`;
  $('#lang').textContent = L ? 'ع' : 'EN';
  selects();
  if (window.flatpickr && $('#date')) {
    picker?.destroy();
    picker = flatpickr('#date', { minDate:'today', disableMobile:true, locale: L ? 'default' : 'ar' });
  }
  link();
}

function link() {
  if (!$('#send')) return;
  const val = id => $('#' + id).value;
  const services = [].concat(sel.serv?.getValue(true) || []).map(t).join(', ');
  const lines = [t('hi'), `${t('fN')}: ${val('name')}`, `${t('fT')}: ${t(val('type'))}`,
    `${t('fS')}: ${services}`, `${t('fD')}: ${val('date')}`, val('msg')];
  $('#send').href = 'https://wa.me/201011950992?text=' + encodeURIComponent(lines.join('\n'));
}
['input','change'].forEach(e => document.addEventListener(e, link));
$('#send')?.addEventListener('click', link);

// animated switch for language and theme (falls back to a plain fade on older browsers)
const calm = matchMedia('(prefers-reduced-motion: reduce)');
function animate(kind, button, change) {
  const root = document.documentElement;
  if (calm.matches) return change();
  if (!document.startViewTransition) {
    change();
    document.body.animate?.([{ opacity:0 }, { opacity:1 }], { duration:450, easing:'ease' });
    return;
  }
  const r = button.getBoundingClientRect();
  const x = r.left + r.width / 2, y = r.top + r.height / 2;
  root.style.setProperty('--x', x + 'px');
  root.style.setProperty('--y', y + 'px');
  root.style.setProperty('--r', Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 'px');
  root.dataset.vt = kind;
  const vt = document.startViewTransition(change);
  quiet(vt);
  vt.finished.finally(() => delete root.dataset.vt).catch(() => {});
}
// the browser may skip a transition (hidden tab, fast clicks, page opened as a local file).
// The page still changes normally, so ignore that rejection instead of printing an error
function quiet(vt) {
  [vt?.ready, vt?.finished, vt?.updateCallbackDone].forEach(p => p?.catch(() => {}));
}
addEventListener('pageswap', e => quiet(e.viewTransition));
addEventListener('pagereveal', e => quiet(e.viewTransition));
$('#lang').onclick = e => animate('lang', e.currentTarget, () => { L = 1 - L; save('lang', L ? 'en' : 'ar'); render(); });
const theme = v => { document.documentElement.dataset.theme = v; save('theme2', v); };
theme(load('theme2') || 'light');
$('#theme').onclick = e => animate('theme', e.currentTarget, () => theme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
$('#burger').innerHTML = '<i></i><i></i><i></i>';
const menu = open => {
  $('nav').classList.toggle('open', open);
  document.body.classList.toggle('menu-open', open);
  $('#burger').setAttribute('aria-expanded', open);
};
menu(false);
$('#burger').onclick = () => menu(!$('nav').classList.contains('open'));
document.addEventListener('click', e => { if (!e.target.closest('#burger') && (!e.target.closest('nav') || e.target.closest('nav a'))) menu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });

render();

// gentle fade-in on scroll
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(list => list.forEach(x => {
    if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); }
  }), { threshold:.1 });
  $$('.count, h2, .card, .steps li, .form, .values article, .tile').forEach(el => {
    el.style.setProperty('--d', [...el.parentNode.children].indexOf(el) % 4 * .12 + 's');
    if (!el.matches('.card, .steps li')) el.style.setProperty('--d', '0s');
    el.classList.add('reveal'); io.observe(el);
  });
}

// header shrink + progress line
const onScroll = () => {
  const header = $('header');
  const max = document.documentElement.scrollHeight - innerHeight;
  header.classList.toggle('scrolled', scrollY > 40);
  header.style.setProperty('--sc', max > 0 ? scrollY / max : 0);
};
addEventListener('scroll', onScroll, { passive:true });
onScroll();
document.addEventListener('touchstart', () => {}, { passive:true });


// count up once, when each number scrolls into view
const counter = new IntersectionObserver(list => list.forEach(e => {
  if (!e.isIntersecting) return;
  counter.unobserve(e.target);
  const el = e.target, end = +el.dataset.n, start = performance.now();
  const tick = now => {
    const p = Math.min((now - start) / 1600, 1);
    el.textContent = Math.round(end * (1 - (1 - p) ** 3)) + el.dataset.s;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}), { threshold:.6 });
document.querySelectorAll('.count strong').forEach(el => counter.observe(el));

// project photo viewer
const shots = [...document.querySelectorAll('.project')];
if (shots.length) {
  const box = document.createElement('dialog');
  box.className = 'viewer';
  box.innerHTML = '<button class="vx" aria-label="Close">✕</button><img alt=""><p></p><div><button class="vp" aria-label="Previous">❮</button><button class="vn" aria-label="Next">❯</button></div>';
  document.body.append(box);
  let at = 0;
  // uses the card's <img> if there is one, otherwise its background photo
  const src = card => card.querySelector('img')?.src
    || (getComputedStyle(card.querySelector('.ph')).backgroundImage.match(/url\("?([^")]+)/) || [])[1] || '';
  const show = i => {
    // slide the new photo in from the side the user is moving towards (not on first open)
    if (box.open) {
      const from = i > at ? 60 : -60;
      box.querySelector('img').animate([{ opacity:0, transform:`translateX(${from}px) scale(.94)` }, { opacity:1, transform:'none' }], { duration:550, easing:'cubic-bezier(.2,.8,.2,1)' });
      box.querySelector('p').animate([{ opacity:0, transform:'translateY(10px)' }, { opacity:1, transform:'none' }], { duration:450, delay:120, fill:'backwards' });
    }
    at = (i + shots.length) % shots.length;
    box.querySelector('img').src = src(shots[at]);
    box.querySelector('p').innerHTML = '';
    box.querySelector('p').append(...[...shots[at].querySelectorAll('h3, h3 + p')].map(n => Object.assign(document.createElement('span'), { textContent:n.textContent })));
  };
  shots.forEach((card, i) => {
    const pic = card.querySelector('.ph, img');
    pic.tabIndex = 0;
    pic.setAttribute('role', 'button');
    const open = () => { show(i); box.showModal(); };
    pic.onclick = open;
    pic.onkeydown = e => { if (e.key === 'Enter') open(); };
  });
  box.querySelector('.vx').onclick = () => box.close();
  box.querySelector('.vp').onclick = () => show(at - 1);
  box.querySelector('.vn').onclick = () => show(at + 1);
  // only the X button closes the viewer (not taps outside it, not Esc)
  box.addEventListener('cancel', e => e.preventDefault());
  box.onkeydown = e => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); };
  let x = 0;
  box.addEventListener('touchstart', e => { x = e.touches[0].clientX; }, { passive:true });
  box.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x; if (Math.abs(d) > 50) show(at + (d < 0 ? 1 : -1)); });
}

// "More / Show less" buttons: reveal the hidden items one after another, then hide them again
function moreLess(btn, items, hidden, frames, duration, gap) {
  if (!btn) return;
  const key = btn.dataset.t;
  let open = false;
  btn.onclick = () => {
    open = !open;
    items.forEach((el, i) => {
      el.classList.toggle(hidden, !open);
      if (open) el.animate(frames, { duration, delay:i * gap, easing:'cubic-bezier(.2,.8,.2,1)', fill:'backwards' });
    });
    // data-t keeps the label right when the language changes
    btn.dataset.t = open ? 'less' : key;
    btn.textContent = T[btn.dataset.t][L];
    // after collapsing, keep the button on screen
    if (!open) btn.scrollIntoView({ block:'center' });
  };
}
moreLess(document.querySelector('.all:not(.alld)'), document.querySelectorAll('.project.more'), 'more', [
  { opacity:0, transform:'perspective(900px) translateY(120px) rotateX(-70deg) scale(.6)', filter:'blur(10px)' },
  { opacity:1, transform:'perspective(900px) translateY(-14px) rotateX(10deg) scale(1.04)', filter:'blur(0)', offset:.7 },
  { opacity:1, transform:'none', filter:'blur(0)' }
], 1100, 130);
moreLess(document.querySelector('.alld'), document.querySelectorAll('.dgrid .hid'), 'hid',
  [{ opacity:0, transform:'translateY(80px) scale(.7)', filter:'blur(8px)' }, { opacity:1, transform:'none', filter:'blur(0)' }], 900, 110);

// contact page map: Google sizes the map once, when it loads, so load it only after the box has its
// final size, and load it again if that size changes (for example when the phone is rotated)
const mapFrame = document.querySelector('.map iframe');
if (mapFrame) addEventListener('load', () => {
  let size = '', timer;
  new ResizeObserver(() => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const box = mapFrame.parentElement, now = box.clientWidth + 'x' + Math.round(box.clientHeight / 100);
      if (box.clientWidth && now !== size) { size = now; mapFrame.src = mapFrame.dataset.src; }
    }, 300);
  }).observe(mapFrame.parentElement);
});
