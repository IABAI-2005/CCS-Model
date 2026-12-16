/* ==========================================================================
   WEGHA CCS · Clinical Cancer Screening — Presentation Controller
   Generates 10 member intro + contribution slides, medical visuals,
   navigation, effects, and accent-reactive ambient bio-network canvas.
   ========================================================================== */
(function () {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const pad = n => String(n).padStart(2, '0');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const deck = $('#deck');
  const stage = $('#stage');
  const thanksSlide = $('.s-thanks');

  /* ------------------------------------------------------------- team data */
  const MEMBERS = [
    {
      slot: '01', name: 'Ismail Ahmed', short: 'Ismail', id: '4241627',
      role: 'Team Lead & ML System Architecture', accent: '#27d7e8',
      photo: 'assets/team/ismail-ahmed.jpg',
      tags: ['Architecture', 'Browser ML', 'Release'],
      quote: 'Clinical AI should be fast, transparent, and verified to the last decimal.',
      contributions: [
        'Architected the end-to-end WEGHA CCS pipeline connecting BreastCancer_NaiveBayes.ipynb directly to a zero-server web workspace.',
        'Designed the bit-exact model export bridge (Yeo-Johnson, Gaussian NB, Platt, LogReg) achieving max error 1.21e-13 vs scikit-learn.',
        'Unified seven diagnostic views into one offline-capable web app and published the live GitHub Pages deployment.',
        'Coordinated integration, code reviews, and final end-to-end clinical verification across all ten tracks.'
      ],
      modules: ['wegha_ccs.html', 'index.html', 'README.md'],
      metric: { value: '1.2e-13', label: 'max parity error vs Python' },
      notesId: 'قدّم إسماعيل كقائد الفريق ومهندس النظام. هو اللي صمم معمارية WEGHA CCS وربط النوتبوك مباشرة بواجهة الويب بدون سيرفر، بدقة مطابقة رياضية 1.2e-13 مع Python.',
      notesWork: 'اشرح كيف تم تصدير أوزان النماذج المدربة مباشرة للمتصفح وتوحيد الـ 7 صفحات ونشر المشروع أونلاين على GitHub Pages.'
    },
    {
      slot: '02', name: 'Omar Taha', short: 'Omar Taha', id: '4241324',
      role: 'Data Acquisition & Clinical EDA', accent: '#38e0a5',
      photo: 'assets/team/omar-taha.jpg',
      tags: ['Wisconsin FNA', 'Data Audit', 'EDA'],
      quote: 'Clean clinical decisions begin with clean, audited biopsy data.',
      contributions: [
        'Built the dual-source loader supporting both Kaggle data.csv and scikit-learn Wisconsin Diagnostic fallback.',
        'Audited dataset integrity across all 569 FNA biopsies confirming 0 missing values and 0 duplicate records.',
        'Mapped the clinical target encoding (Malignant = 1: 212 cases / 37.3%, Benign = 0: 357 cases / 62.7%).',
        'Profiled all 30 cell-nucleus features across Mean, Standard Error, and Worst morphological groups.'
      ],
      modules: ['load_data()', 'Cell 04–06'],
      metric: { value: '569', label: 'audited FNA biopsies' },
      notesId: 'عمر طه مسؤول عن تجهيز البيانات والتحليل الاستكشافي السريري لبيانات سرطان الثدي (Wisconsin Diagnostic — 569 خزعة و30 خاصية خلوية).',
      notesWork: 'ركّز على نظافة البيانات: صفر قيم مفقودة وصفر تكرارات، وتقسيم الحالات (212 خبيث و357 حميد) وتنظيم الـ 30 خاصية في 3 عائلات.'
    },
    {
      slot: '03', name: 'Mohamed Elsayed Kedis', short: 'Mohamed Kedis', id: '4241028',
      role: 'Feature Engineering & Normality Analysis', accent: '#f5b942',
      photo: 'assets/team/mohamed-elsayed-kedis.jpg',
      tags: ['Cohen’s d', 'RMSD', 'Yeo-Johnson'],
      quote: 'Fixing the distribution fixes the assumptions before touching the classifier.',
      contributions: [
        'Ranked all 30 morphological features by pooled Cohen’s d, identifying worst concave points (d = 2.60) and worst perimeter (d = 2.37) as top discriminators.',
        'Implemented the empirical CDF vs Normal CDF RMSD diagnostic to quantify Gaussian assumption violations.',
        'Integrated in-fold Yeo-Johnson PowerTransformer, cutting mean departure from normality by 52% (0.0478 → 0.0229).',
        'Demonstrated how normalizing skewed cell-area and concavity tails lifts both F1 and probability calibration.'
      ],
      modules: ['normal_rmsd()', 'PowerTransformer'],
      metric: { value: '−52%', label: 'normality RMSD reduction' },
      notesId: 'محمد السيد قديس مسؤول عن تحليل قوة الخصائص (Cohen’s d) وفحص التوزيع الطبيعي وتحويل Yeo-Johnson PowerTransformer.',
      notesWork: 'اذكر الرقم الأقوى: worst concave points فصلُه 2.60، وتحويل Power قلل انحراف التوزيع الطبيعي من 0.0478 إلى 0.0229 (تحسن 52%).'
    },
    {
      slot: '04', name: 'Fares Ahmed', short: 'Fares', id: '4241131',
      role: 'Gaussian Naive Bayes Core Implementation', accent: '#9b8cff',
      photo: 'assets/team/fares-ahmed.jpg',
      tags: ['From Scratch', 'Log-Odds', 'NumPy'],
      quote: 'When you build the math from scratch, nothing stays a black box.',
      contributions: [
        'Implemented GaussianNaiveBayes from scratch in pure NumPy with in-fold PowerTransformer fitting to prevent leakage.',
        'Formulated additive per-feature log-likelihood ratios via evidence(X), separating malignant vs benign votes.',
        'Added variance stabilization (+1e-12) and log-odds clipping (±500) to eliminate floating-point underflow.',
        'Lifted Naive Bayes diagnostic F1 from 90.8% (raw) to 93.1% (NB + Power) with 94.2% precision and 92.1% recall.'
      ],
      modules: ['GaussianNaiveBayes', 'evidence()'],
      metric: { value: '93.1%', label: 'NB + Power F1-Score' },
      notesId: 'فارس أحمد بنى خوارزمية Gaussian Naive Bayes من الصفر بـ NumPy مع دالة evidence() لحساب مساهمة كل خاصية في Log-Odds.',
      notesWork: 'ركّز إن البناء من الصفر سمح باستخراج مساهمة كل خاصية على حدة وبمنع التسريب عبر عمل fit للـ PowerTransformer داخل التدريب فقط.'
    },
    {
      slot: '05', name: 'Mohamed Khafagy', short: 'Mohamed Khafagy', id: '4241567',
      role: 'Nested Cross-Validation & Verification', accent: '#ff6b85',
      photo: 'assets/team/mohamed-khafagy.jpg',
      tags: ['Nested CV', '10 Seeds', 'Zero Leakage'],
      quote: 'A metric only counts if the threshold never saw the test fold.',
      contributions: [
        'Engineered the 10-seed × 5-fold Nested Stratified CV harness (50 evaluation folds) reporting mean ± std.',
        'Built inner-CV log-odds threshold selection across four clinical rules: t = 0.5, best F1, recall ≥ 0.90, and recall ≥ 0.95.',
        'Verified recall ≥ 0.90 rule achieves 96.0% ± 0.6% precision and 89.8% ± 0.6% recall out-of-fold.',
        'Generated the 4-panel confusion matrix suite confirming exact out-of-fold counts across all 569 biopsies.'
      ],
      modules: ['nested_cv()', 'pick_threshold()'],
      metric: { value: '50', label: 'nested stratified folds' },
      notesId: 'محمد خفاجي مسؤول عن التحقق المنهجي والـ Nested Cross-Validation على 10 بذور × 5 طيات (50 تجربة) بدون أي تسريب في اختيار العتبة.',
      notesWork: 'وضّح أهمية اختيار العتبة من inner CV على التدريب فقط، مع عرض الأربعة قواعد: 0.5 و best F1 و recall ≥ 0.90 و recall ≥ 0.95.'
    },
    {
      slot: '06', name: 'Mohamed Elgawiesh', short: 'Mohamed Elgawiesh', id: '4241177',
      role: 'Comparative Modeling (LogReg & RBF SVM)', accent: '#27d7e8',
      photo: 'assets/team/mohamed-elgawiesh.jpg',
      tags: ['Logistic Reg', 'RBF SVM', 'Benchmarks'],
      quote: 'Every model needs strong baselines to prove where its real ceiling lies.',
      contributions: [
        'Benchmarked StandardScaler + Logistic Regression and RBF-kernel SVM on the exact same 50 stratified folds.',
        'Achieved peak diagnostic performance with Logistic Regression: 98.3% precision, 96.3% recall, 97.3% F1, and 0.9940 PR-AUC.',
        'Validated RBF SVM closely behind at 97.6% precision, 96.2% recall, 96.9% F1, and 0.9936 PR-AUC.',
        'Quantified the exact accuracy vs interpretability trade-off between generative Naive Bayes and discriminative models.'
      ],
      modules: ['LogisticRegression', 'SVC (RBF)'],
      metric: { value: '99.4%', label: 'Logistic Reg PR-AUC' },
      notesId: 'محمد الجاويش مسؤول عن مقارنة النماذج المرجعية القوية (Logistic Regression و SVM بنواة RBF) على نفس الطيات بالضبط.',
      notesWork: 'اعرض القفزة في الأداء: Logistic Regression وصلت لـ 98.3% Precision و 96.3% Recall و 97.3% F1، وده بيحدد السقف الحقيقي للبيانات.'
    },
    {
      slot: '07', name: 'Mahmoud Elshafey', short: 'Mahmoud', id: '4241396',
      role: 'UI/UX & Clinical Workspace Design', accent: '#f5b942',
      photo: 'assets/team/mahmoud-elshafey.jpg',
      tags: ['Clinical UI', 'Design System', 'Responsive'],
      quote: 'Clarity in a clinical interface is a safety feature, not decoration.',
      contributions: [
        'Designed the dark clinical glass workspace of WEGHA CCS across 7 cohesive views and responsive breakpoints.',
        'Organized 30 intimidating cellular inputs into 4 clean tabs (Top 10 Cohen’s d, Mean, Error, Worst) with valid range hints.',
        'Crafted the calibrated risk rail with live decision-threshold markers and unmistakable Malignant / Borderline / Benign badges.',
        'Unified typography, tabular numerals, and motion cues across both the live web app and this presentation deck.'
      ],
      modules: ['wegha_ccs.html', 'presentation.css'],
      metric: { value: '7', label: 'clinical workspace views' },
      notesId: 'محمود الشافعي مسؤول عن تصميم الواجهة وتجربة المستخدم (UI/UX) لـ WEGHA CCS وتبسيط إدخال الـ 30 خاصية طبية في 4 تبويبات واضحة.',
      notesWork: 'ركّز إن التصميم السريري يبرز الاحتمال المعاير وعتبة القرار ومستوى الخطورة بوضوح فوري على كل أحجام الشاشات.'
    },
    {
      slot: '08', name: 'Omar Talaat', short: 'Omar Talaat', id: '4241210',
      role: 'Probability Calibration & Bayes Cost Theory', accent: '#38e0a5',
      photo: 'assets/team/omar-talaat.jpg',
      tags: ['Platt Scaling', 'Brier Score', 'Bayes Risk'],
      quote: 'A calibrated 80% means eight in ten — anything else misleads the clinician.',
      contributions: [
        'Implemented nested out-of-fold Platt Scaling (logistic regression on raw log-odds) to cure Naive Bayes overconfidence.',
        'Reduced Brier Score from 0.0632 (raw NB) down to 0.0411 (calibrated NB + Power) across all 10 CV repeats.',
        'Operationalized Bayes minimum-risk thresholds t = 1/(1 + r) for clinical cost ratios r = 1, 3, 5, and 10.',
        'Demonstrated cutting missed malignancies (FN) from 20 down to 5 (97.6% recall) when FN costs 10× a false alarm.'
      ],
      modules: ['fit_platt()', 'Bayes Cost Lab'],
      metric: { value: '0.0411', label: 'calibrated Brier score' },
      notesId: 'عمر طلعت مسؤول عن معايرة الاحتمالات (Platt Scaling) ونظرية القرار المبني على تكلفة الخطأ الطبي (Bayes Risk).',
      notesWork: 'اشرح كيف خفّضت المعايرة الـ Brier Score إلى 0.0411، وكيف خفضت عتبة r=10 الحالات الخبيثة الفائتة من 20 إلى 5 فقط (Recall 97.6%).'
    },
    {
      slot: '09', name: 'Mohamed Wagde', short: 'Mohamed Wagde', id: '4241027',
      role: 'Explainable AI & Diagnostic Visualizations', accent: '#9b8cff',
      photo: 'assets/team/mohamed-wagde.jpg',
      tags: ['Explainability', 'PR / Cal SVG', 'Case #385'],
      quote: 'Doctors don’t just ask what the model predicts — they ask why.',
      contributions: [
        'Designed the diverging Top-10 Log-Odds Evidence Waterfall exposing malignant-pushing vs benign-pushing cell features.',
        'Analyzed the cohort’s hardest borderline case (Case #385, true Malignant) showing why compactness vs texture split Naive Bayes.',
        'Built interactive SVG Precision–Recall and Reliability Calibration curves with a live threshold tracker dot.',
        'Added the 4-model consensus panel comparing NB+Power, Raw NB, and Logistic Regression side-by-side on any biopsy.'
      ],
      modules: ['Case #385 Waterfall', 'PR/Cal SVGs'],
      metric: { value: '30', label: 'explainable cell markers' },
      notesId: 'محمد وجدي مسؤول عن قابلية التفسير (Explainable AI) وبناء شلال الأدلة السريرية ومنحنيات PR و Calibration التفاعلية.',
      notesWork: 'اضرب مثال الحالة #385 (الأكثر حيرة في البيانات): شلال الأدلة بيوضح فوراً إن الـ texture و concave points دفعوا نحو الخبيث بينما الـ compactness شد ناحية الحميد.'
    },
    {
      slot: '10', name: 'Mohamed Ahmed', short: 'Mohamed Ahmed', id: '4231365',
      role: 'Browser Inference Engine, Reports & QA', accent: '#ff6b85',
      photo: 'assets/team/mohamed-ahmed.jpg',
      tags: ['Client JS ML', 'CSV / PDF', 'QA Audit'],
      quote: 'Zero servers, zero syntax errors, zero approximations.',
      contributions: [
        'Ported Yeo-Johnson PowerTransformer, Gaussian NB, Platt Calibration, and Logistic Regression into zero-dependency browser JS.',
        'Verified numerical parity across real biopsy cases against Python scikit-learn with automated Node.js test suites.',
        'Validated 114 DOM bindings, zero JS syntax errors, and zero stale dataset leftovers before production release.',
        'Built one-click CSV exports (CV tables, cost analysis, biopsy registry) and printable PDF clinical summary reports.'
      ],
      modules: ['yeoJohnson()', 'Reports & QA'],
      metric: { value: '100%', label: 'offline browser inference' },
      notesId: 'محمد أحمد مسؤول عن تحويل المعادلات الرياضية لـ JavaScript شغالة أوفلاين في المتصفح وبناء التقارير (CSV/PDF) وفحص الجودة.',
      notesWork: 'أكد إن المتصفح بيحسب Yeo-Johnson و Naive Bayes و Platt و Logistic Regression لحظياً محلياً بدون سيرفر، مع فحص آلي لصفر أخطاء.'
    }
  ];

  /* --------------------------------------------------- build medical visuals */
  function buildBioWheel() {
    const outer = $('#wheelOuter'), inner = $('#wheelInner');
    if (!outer || !inner) return;
    const outerTokens = [
      'N = 569', 'PR-AUC 0.994', 'CONCAVE PTS', 'YEO-JOHNSON',
      'PLATT CAL', 'BRIER 0.041', '30 FEATURES', 'RECALL 97.6%',
      'COHEN d 2.60', 'LOG-ODDS', 'BAYES RISK', 'F1 97.3%'
    ];
    const innerTokens = [
      'RADIUS', 'TEXTURE', 'PERIMETER', 'AREA', 'SMOOTHNESS',
      'COMPACT', 'CONCAVITY', 'SYMMETRY', 'FRACTAL', 'NESTED CV'
    ];
    outerTokens.forEach((txt, i) => {
      const span = document.createElement('span');
      span.textContent = txt;
      span.style.transform = 'rotate(' + (i * (360 / outerTokens.length)) + 'deg) translateY(-238px)';
      outer.appendChild(span);
    });
    innerTokens.forEach((txt, i) => {
      const span = document.createElement('span');
      span.textContent = txt;
      span.style.transform = 'rotate(' + (i * (360 / innerTokens.length) + 18) + 'deg) translateY(-168px)';
      inner.appendChild(span);
    });
  }

  function buildFiftyDots() {
    const wrap = $('#verifyDots');
    if (!wrap) return;
    for (let i = 0; i < 50; i++) {
      const d = document.createElement('span');
      d.className = 'vdot';
      d.style.setProperty('--i', i);
      d.title = 'Seed ' + Math.floor(i / 5) + ' · Fold ' + ((i % 5) + 1);
      wrap.appendChild(d);
    }
  }

  /* ------------------------------------------------------- build members */
  const memberSlides = [];
  const TOTAL_MEMBERS = pad(MEMBERS.length);

  function nameSpans(name) {
    let idx = 0;
    return name.split(' ').map(word =>
      '<span class="word">' + Array.from(word).map(ch =>
        '<span class="ch" style="--i:' + (idx++) + '">' + ch + '</span>'
      ).join('') + '</span>'
    ).join(' ');
  }

  function identitySlide(m) {
    const el = document.createElement('section');
    el.className = 'slide member-id';
    el.style.setProperty('--ac', m.accent);
    el.dataset.accent = m.accent;
    el.dataset.title = m.name;
    el.dataset.section = 'PROFILE ' + m.slot;
    el.dataset.notes = m.notesId;
    el.innerHTML =
      '<div class="m-ghost">' + m.slot + '</div>' +
      '<div class="member-grid">' +
        '<div class="portrait-wrap">' +
          '<div class="portrait-frame"><img src="' + m.photo + '" alt="' + m.name + '" />' +
            '<span class="portrait-scan"></span></div>' +
          '<div class="portrait-label"><span>' + m.slot + '</span><b>' + m.role + '</b></div>' +
        '</div>' +
        '<div class="member-copy">' +
          '<div class="kicker reveal" style="--d:120ms">WEGHA CCS TEAM · ' + m.slot + ' / ' + TOTAL_MEMBERS + '</div>' +
          '<h1 class="member-name">' + nameSpans(m.name) + '</h1>' +
          '<div class="member-role reveal" style="--d:420ms">' + m.role + '</div>' +
          '<div class="member-meta reveal" style="--d:500ms">' +
            '<span class="id-chip">ID ' + m.id + '</span>' +
            '<span>WEGHA CCS · Breast Cancer Diagnostic AI</span>' +
          '</div>' +
          '<p class="member-quote reveal" style="--d:580ms">“' + m.quote + '”</p>' +
          '<div class="tagrow reveal" style="--d:660ms">' +
            m.tags.map(t => '<span class="tag">' + t + '</span>').join('') +
          '</div>' +
        '</div>' +
      '</div>';
    return el;
  }

  function workSlide(m) {
    const el = document.createElement('section');
    el.className = 'slide member-work';
    el.style.setProperty('--ac', m.accent);
    el.dataset.accent = m.accent;
    el.dataset.title = m.name + ' — Contribution';
    el.dataset.section = 'CONTRIBUTION ' + m.slot;
    el.dataset.notes = m.notesWork;
    const icons = ['◈', '⚙', '✦', '◎'];
    el.innerHTML =
      '<header class="s-head compact">' +
        '<span class="kicker">CONTRIBUTION · ' + m.slot + ' / ' + TOTAL_MEMBERS + '</span>' +
        '<h2 class="s-title work-title">' + m.short + '’s <span>contribution</span></h2>' +
        '<p class="s-lead">' + m.role + '</p>' +
      '</header>' +
      '<div class="work-grid">' +
        '<ul class="work-list">' +
          m.contributions.map((c, i) =>
            '<li class="reveal" style="--d:' + (120 + i * 90) + 'ms">' +
              '<span class="w-ico">' + (icons[i] || '•') + '</span><p>' + c + '</p></li>'
          ).join('') +
        '</ul>' +
        '<aside class="work-side">' +
          '<div class="metric-card reveal" style="--d:180ms">' +
            '<span class="metric-value">' + m.metric.value + '</span>' +
            '<span class="metric-label">' + m.metric.label + '</span></div>' +
          '<div class="side-block reveal" style="--d:280ms">' +
            '<div class="side-label">FOCUS MODULES</div>' +
            '<div class="tagrow">' + m.modules.map(x => '<span class="tag mono">' + x + '</span>').join('') + '</div>' +
          '</div>' +
          '<div class="terminal reveal" style="--d:380ms">' +
            '<div class="term-bar"><i></i><i></i><i></i><span>' + m.modules[0] + '</span></div>' +
            '<pre>owner  : ' + m.name + ' (' + m.id + ')\nrole   : ' + m.role + '\nstatus : verified · 10x5 CV\nmetric : ' + m.metric.value + ' ' + m.metric.label + '</pre>' +
          '</div>' +
        '</aside>' +
      '</div>';
    return el;
  }

  function buildMembers() {
    MEMBERS.forEach(m => {
      const a = identitySlide(m);
      const b = workSlide(m);
      memberSlides.push(a, b);
      deck.insertBefore(a, thanksSlide);
      deck.insertBefore(b, thanksSlide);
    });
  }

  function buildTeam() {
    const row = $('#teamRow');
    if (!row) return;
    MEMBERS.forEach((m, i) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'team-card reveal';
      card.style.setProperty('--d', (100 + i * 55) + 'ms');
      card.style.setProperty('--ac', m.accent);
      card.dataset.member = String(i);
      card.innerHTML =
        '<span class="tc-slot">' + m.slot + '</span>' +
        '<span class="tc-id">' + m.id + '</span>' +
        '<img src="' + m.photo + '" alt="' + m.name + '" loading="lazy" />' +
        '<strong>' + m.name + '</strong>' +
        '<span class="tc-role">' + m.role + '</span>' +
        '<span class="tc-arrow">→</span>';
      row.appendChild(card);
    });
  }

  function buildThanksTeam() {
    const wrap = $('#thanksTeam');
    if (!wrap) return;
    wrap.innerHTML = MEMBERS.map(m => '<span>' + m.short + '</span>').join('');
  }

  buildBioWheel();
  buildFiftyDots();
  buildMembers();
  buildTeam();
  buildThanksTeam();

  /* ------------------------------------------------------------- slides */
  const slides = $$('.slide', deck);
  const total = slides.length;
  let current = -1;

  const memberIndex = new Map();
  MEMBERS.forEach((m, i) => memberIndex.set(i, slides.indexOf(memberSlides[i * 2])));

  $$('.team-card').forEach(card => {
    card.addEventListener('click', () => {
      const i = Number(card.dataset.member);
      if (memberIndex.has(i)) show(memberIndex.get(i));
    });
  });

  /* ------------------------------------------------------------- helpers */
  function animateCount(el) {
    const target = parseFloat(el.dataset.count || '0');
    const dec = parseInt(el.dataset.decimals || '0', 10);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const fmt = v => dec > 0 ? v.toFixed(dec) : String(Math.round(v));
    if (reduce.matches) { el.textContent = prefix + fmt(target) + suffix; return; }
    const start = performance.now();
    const dur = 980;
    function step(now) {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + fmt(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function scramble(el) {
    const final = el.dataset.scramble || el.textContent;
    if (reduce.matches) { el.textContent = final; return; }
    const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789%+-=.';
    const frames = 30;
    let frame = 0;
    if (el._raf) cancelAnimationFrame(el._raf);
    (function tick() {
      frame++;
      const reveal = Math.floor((frame / frames) * final.length);
      let out = '';
      for (let i = 0; i < final.length; i++) {
        const c = final[i];
        if (c === ' ') { out += ' '; continue; }
        out += i < reveal ? c : glyphs[Math.floor(Math.random() * glyphs.length)];
      }
      el.textContent = out;
      if (frame < frames) el._raf = requestAnimationFrame(tick);
      else { el.textContent = final; el._raf = null; }
    })();
  }

  function updateNotes(slide) {
    $('#notesTitle').textContent = pad(current + 1) + ' · ' + (slide.dataset.title || '');
    $('#notesBody').textContent = slide.dataset.notes || 'لا توجد ملاحظات لهذه الشريحة.';
  }

  function updateOverview() {
    $$('.ov-card').forEach(card => {
      card.classList.toggle('current', Number(card.dataset.index) === current);
    });
  }

  function show(index, forcedDir) {
    index = Math.max(0, Math.min(total - 1, index));
    if (index === current) { updateNotes(slides[current]); return; }
    const dir = forcedDir || (index >= current ? 'next' : 'prev');
    stage.dataset.dir = dir;

    if (current >= 0) {
      const out = slides[current];
      out.classList.remove('is-active');
      out.classList.add(dir === 'next' ? 'is-out-next' : 'is-out-prev');
      window.setTimeout(() => out.classList.remove('is-out-next', 'is-out-prev'), 760);
    }

    current = index;
    const slide = slides[current];
    slide.classList.remove('is-out-next', 'is-out-prev');
    void slide.offsetWidth;
    slide.classList.add('is-active');

    const accent = slide.dataset.accent || '#38e0a5';
    document.documentElement.style.setProperty('--ac', accent);
    $('#sectionLabel').textContent = slide.dataset.section || '';
    $('#slideCounter').textContent = pad(current + 1) + ' / ' + pad(total);
    $('#progressBar').style.width = ((current + 1) / total * 100).toFixed(2) + '%';

    $$('[data-count]', slide).forEach(animateCount);
    $$('[data-scramble]', slide).forEach(scramble);

    ambient.setAccent(accent);
    updateNotes(slide);
    updateOverview();

    try { history.replaceState(null, '', '#' + (current + 1)); } catch (e) {}
  }

  function next() { if (current < total - 1) show(current + 1, 'next'); }
  function prev() { if (current > 0) show(current - 1, 'prev'); }

  /* --------------------------------------------------------- overview UI */
  function buildOverview() {
    const grid = $('#ovGrid');
    if (!grid) return;
    slides.forEach((slide, i) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'ov-card';
      card.dataset.index = String(i);
      card.style.setProperty('--ac', slide.dataset.accent || '#38e0a5');
      card.innerHTML =
        '<span class="ov-num">' + pad(i + 1) + '</span>' +
        '<div class="ov-title">' + (slide.dataset.title || 'Slide ' + (i + 1)) + '</div>' +
        '<div class="ov-sec">' + (slide.dataset.section || '') + '</div>';
      card.addEventListener('click', () => { closeAll(); show(i); });
      grid.appendChild(card);
    });
  }

  function openOverview() { closeAll(); $('#overview').classList.add('open'); updateOverview(); }
  function toggleOverview() { $('#overview').classList.contains('open') ? closeAll() : openOverview(); }
  function toggleNotes() { $('#notes').classList.toggle('open'); }
  function toggleHelp() { closeAll(); $('#help').classList.add('open'); }
  function closeAll() { ['#overview', '#notes', '#help'].forEach(s => $(s).classList.remove('open')); }

  $$('#chrome [data-act]').forEach(btn => {
    btn.addEventListener('click', () => {
      const act = btn.dataset.act;
      if (act === 'notes') toggleNotes();
      else if (act === 'overview') toggleOverview();
      else if (act === 'full') toggleFull();
      else if (act === 'help') toggleHelp();
    });
  });
  $$('[data-close]').forEach(btn => btn.addEventListener('click', closeAll));
  $$('.overlay').forEach(ov => ov.addEventListener('click', e => { if (e.target === ov) closeAll(); }));

  function toggleFull() {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  }

  /* --------------------------------------------------------- keyboard */
  document.addEventListener('keydown', e => {
    const open = ['#overview', '#notes', '#help'].some(s => $(s).classList.contains('open'));
    if (e.key === 'Escape') { closeAll(); return; }
    if (e.target.matches('input, textarea, select')) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    switch (e.key) {
      case 'ArrowRight': case 'PageDown': case ' ': case 'Spacebar':
        e.preventDefault(); next(); break;
      case 'ArrowLeft': case 'PageUp':
        e.preventDefault(); prev(); break;
      case 'Home': e.preventDefault(); show(0, 'prev'); break;
      case 'End': e.preventDefault(); show(total - 1, 'next'); break;
      case 'o': case 'O': e.preventDefault(); toggleOverview(); break;
      case 'n': case 'N': e.preventDefault(); toggleNotes(); break;
      case 'f': case 'F': e.preventDefault(); toggleFull(); break;
      case '?': case 'h': case 'H': e.preventDefault(); toggleHelp(); break;
      case 'Enter': if (open) { e.preventDefault(); closeAll(); } break;
    }
  });

  /* ------------------------------------------------------------- touch */
  let tx = 0, ty = 0;
  document.addEventListener('touchstart', e => {
    tx = e.changedTouches[0].clientX; ty = e.changedTouches[0].clientY;
  }, { passive: true });
  document.addEventListener('touchend', e => {
    if ($('#overview').classList.contains('open') || $('#help').classList.contains('open')) return;
    const dx = e.changedTouches[0].clientX - tx;
    const dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) { dx < 0 ? next() : prev(); }
  }, { passive: true });

  /* --------------------------------------------------------- stage scale */
  const W = 1600, H = 900;
  function fit() {
    const s = Math.min(window.innerWidth / W, window.innerHeight / H);
    stage.style.transform = 'scale(' + s + ')';
    stage.style.left = ((window.innerWidth - W * s) / 2) + 'px';
    stage.style.top = ((window.innerHeight - H * s) / 2) + 'px';
  }
  window.addEventListener('resize', fit);
  document.addEventListener('fullscreenchange', () => setTimeout(fit, 60));
  fit();

  /* ------------------------------------------------------- portrait tilt */
  function bindTilt() {
    if (reduce.matches) return;
    $$('.portrait-frame').forEach(frame => {
      frame.addEventListener('mousemove', e => {
        const r = frame.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        frame.style.transform = 'perspective(900px) rotateY(' + (x * 9).toFixed(2) + 'deg) rotateX(' + (-y * 9).toFixed(2) + 'deg) translateZ(0)';
      });
      frame.addEventListener('mouseleave', () => { frame.style.transform = ''; });
    });
  }
  bindTilt();

  /* ----------------------------------------------------------- spotlight */
  if (!reduce.matches) {
    document.addEventListener('pointermove', e => {
      document.documentElement.style.setProperty('--mx', e.clientX + 'px');
      document.documentElement.style.setProperty('--my', e.clientY + 'px');
    }, { passive: true });
  }

  /* ------------------------------------------------------ ambient canvas */
  const ambient = (function () {
    const canvas = $('#ambient');
    if (!canvas) return { setAccent() {} };
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, dpr = 1, parts = [], rgb = [56, 224, 165];
    const pointer = { x: -9999, y: -9999 };

    function hexToRgb(hex) {
      const v = hex.replace('#', '');
      const n = v.length === 3 ? v.split('').map(c => c + c).join('') : v;
      return [parseInt(n.slice(0, 2), 16), parseInt(n.slice(2, 4), 16), parseInt(n.slice(4, 6), 16)];
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(84, Math.max(30, Math.floor((w * h) / 24000)));
      parts = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.16, vy: (Math.random() - 0.5) * 0.16,
        r: Math.random() * 1.6 + 0.5
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const c = 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',';
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < -20) p.x = w + 20; if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20; if (p.y > h + 20) p.y = -20;

        const dxm = p.x - pointer.x, dym = p.y - pointer.y;
        const dm = Math.hypot(dxm, dym);
        if (dm < 120) { p.x += (dxm / (dm || 1)) * 0.4; p.y += (dym / (dm || 1)) * 0.4; }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = c + '0.55)';
        ctx.fill();

        for (let j = i + 1; j < parts.length; j++) {
          const q = parts[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 128) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = c + ((1 - d / 128) * 0.16).toFixed(3) + ')';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    }

    let raf = 0;
    function start() {
      if (reduce.matches) return;
      resize();
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    }
    window.addEventListener('resize', () => { if (!reduce.matches) resize(); });
    window.addEventListener('pointermove', e => { pointer.x = e.clientX; pointer.y = e.clientY; }, { passive: true });
    start();

    return {
      setAccent(hex) { try { rgb = hexToRgb(hex); } catch (e) {} }
    };
  })();

  /* --------------------------------------------------------------- init */
  buildOverview();
  const fromHash = /#(\d+)/.exec(location.hash);
  const startIndex = fromHash ? Math.max(0, Math.min(total - 1, Number(fromHash[1]) - 1)) : 0;
  show(startIndex, 'next');
})();
