/* ==========================================================================
   WEGHA CCS · Breast Cancer Diagnostic Intelligence — Presentation Engine
   Builds bio-telemetry visuals, interactive clinical widgets, all 10 team
   profile & contribution slides, navigation, 3D tilt, and ambient canvas.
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

  /* ------------------------------------------------------------------ TEAM DATA (10 MEMBERS) */
  const MEMBERS = [
    {
      slot: '01',
      name: 'Ismail Ahmed',
      short: 'Ismail',
      id: '4241627',
      isLead: true,
      track: 'Leadership & Integration · القيادة والتكامل',
      role: 'Team Leader · Project & Integration Lead',
      accent: '#38e0a5',
      photo: 'assets/team/ismail-ahmed.jpg',
      tags: ['Project Lead', 'ML Protocol', 'Parity Audit', 'GitHub Pages'],
      quote: 'Every number on screen must trace back to a verified notebook cell.',
      contributions: [
        'Architected the 5-track project roadmap, milestone gates, and delivery schedule across all 10 specialists.',
        'Defined oncology evaluation criteria (Precision / Recall for malignancy) and enforced zero-leakage nested CV standards.',
        'Reviewed every track’s code, equations, and outputs to guarantee 100% numerical parity between the notebook and web app.',
        'Directed cross-track integration, final acceptance sign-off, GitHub repository governance, and live GitHub Pages deployment.'
      ],
      modules: ['wegha_ccs.html', 'GitHub Pages', 'roadmap'],
      metric: { value: '5 / 5', label: 'clinical tracks unified & verified' },
      notesId: 'نقدم إسماعيل أحمد — قائد الفريق (Team Leader) ومهندس التكامل. هو المسؤول عن تخطيط المهام عبر المحاور الخمسة، اعتماد المنهجية ومعايير النجاح الطبية، ومراجعة الكود وتطابق كل الأرقام مع النوتبوك حتى النشر النهائي على GitHub Pages.',
      notesWork: 'ملخص مساهمة إسماعيل: قيادة الفريق وإزالة العقبات، وضع بوابات القبول الستة، المراجعة النهائية لتطابق الأرقام (569 عينة، 96.0%، 95.1%، 0.9867)، وإدارة الدمج والنشر العام للمستودع والموقع الحي.'
    },
    {
      slot: '02',
      name: 'Omar Taha',
      short: 'Omar Taha',
      id: '4241324',
      track: 'Data & Analysis · البيانات والتحليل',
      role: 'Data Engineering & Quality',
      accent: '#27d7e8',
      photo: 'assets/team/omar-taha.jpg',
      tags: ['WDBC 569×30', 'Data QA', 'Dataset View', 'CSV Export'],
      quote: 'Clean, audited biopsy cohorts are the foundation of trustworthy clinical AI.',
      contributions: [
        'Engineered the load_data() pipeline ingesting Breast Cancer Wisconsin Diagnostic (data.csv / load_breast_cancer) and dropping id & Unnamed: 32.',
        'Encoded binary oncology targets (y = 1 malignant, y = 0 benign) and audited the 357 vs 212 (62.7% / 37.3%) class imbalance.',
        'Executed automated cohort integrity audits verifying 569 × 30 shape, 0 missing cells, and 0 duplicate biopsy rows.',
        'Built the Dataset workspace view with full 30-feature X.head() & X.describe().T statistics, live group filtering (mean/error/worst), and CSV export.'
      ],
      modules: ['Dataset', 'data.js', 'notebook §2–§3'],
      metric: { value: '569×30', label: 'clean biopsies · 0 missing · 0 dup' },
      notesId: 'عمر طه — مسؤول هندسة وجودة البيانات. هو الذي جهّز مجموعة بيانات سرطان الثدي (569 عينة × 30 خاصية) وتأكد من خلوها تماماً من القيم الناقصة والتكرارات، وبنى صفحة Dataset بالكامل.',
      notesWork: 'مساهمة عمر طه: تحميل وتوحيد البيانات، تعريف الفئة الموجبة (خبيث = 1)، فحوصات الجودة الشاملة، وعرض جدول الإحصاءات الوصفية للـ 30 خاصية مع البحث والفلترة وتصدير CSV.'
    },
    {
      slot: '03',
      name: 'Mohamed Khafagy',
      short: 'Khafagy',
      id: '4241567',
      track: 'Data & Analysis · البيانات والتحليل',
      role: 'EDA & Feature Analysis',
      accent: '#f5b942',
      photo: 'assets/team/mohamed-khafagy.jpg',
      tags: ["Cohen's d", 'RMSD Normality', 'Histograms', 'Features View'],
      quote: 'Let cellular morphology prove its signal before fitting a single weight.',
      contributions: [
        'Computed univariate Cohen’s d across all 30 morphological biomarkers, ranking top 10 discriminators led by worst concave points (d = 2.60).',
        'Generated class-conditional Benign vs Malignant distribution histograms for the top 6 biomarkers (all exceeding |d| > 2.0).',
        'Quantified Gaussian CDF normality via RMSD before and after Yeo-Johnson transformation, proving a 52.1% global drop (0.0478 → 0.0229).',
        'Authored the exploratory conclusions and integrated all biomarker separation charts into the interactive Features page.'
      ],
      modules: ['Features', 'fig_histograms', 'notebook §4–§5'],
      metric: { value: '−52.1%', label: 'mean RMSD drop (d = 2.60 max)' },
      notesId: 'محمد خفاجي — مسؤول التحليل الاستكشافي وهندسة الخصائص (EDA). حسب قوة الفصل الأحادي Cohen\'s d لكل خاصية، وفحص الطبيعية بمؤشر RMSD قبل وبعد التحويل الأسي Yeo-Johnson.',
      notesWork: 'مساهمة محمد خفاجي: اكتشاف أن 6 خصائص تتجاوز |d| = 2.0 على رأسها worst concave points (2.60)، إنتاج رسومات التوزيعات الشرطية، وإثبات انخفاض الانحراف عن الطبيعية بنسبة 52.1% في صفحة Features.'
    },
    {
      slot: '04',
      name: 'Mohamed Elsayed Kedis',
      short: 'Kedis',
      id: '4241028',
      track: 'Modeling & Validation · النمذجة والتحقق',
      role: 'Naive Bayes Modeling',
      accent: '#9b8cff',
      photo: 'assets/team/mohamed-elsayed-kedis.jpg',
      tags: ['Gaussian NB', 'Yeo-Johnson', 'Log-Odds Math', 'Weight Export'],
      quote: 'Write the probabilistic engine from scratch to own every log-likelihood.',
      contributions: [
        'Implemented GaussianNaiveBayes completely from scratch (fit, evidence, log_odds, predict_proba) with 1e-12 numerical variance smoothing.',
        'Integrated Yeo-Johnson PowerTransformer + StandardScaler strictly inside each training fold to eliminate feature-scaling leakage.',
        'Verified closed-form Gaussian log-likelihoods, class log-priors, and sigmoid posterior probabilities against analytical derivations.',
        'Exported final model parameters (30 λ exponents, per-class μ/σ, priors) into data.js for exact zero-backend browser execution.'
      ],
      modules: ['GaussianNB', 'data.js', 'notebook §6–§7'],
      metric: { value: '30', label: 'biomarker likelihoods · Δ ≤ 1.21e-13' },
      notesId: 'محمد السيد قديس — مهندس نمذجة Gaussian Naive Bayes. بنى الخوارزمية بالكامل من الصفر (fit و evidence و log_odds و predict_proba) ودمج محوّل Yeo-Johnson داخل التدريب فقط لمنع التسريب.',
      notesWork: 'مساهمة محمد السيد: تنفيذ المعادلات الرياضية بدقة عالية مع تنعيم تباين 1e-12، دمج PowerTransformer، والتحقق من دقة المعاملات المصدّرة لملف data.js لتشغيل المحاكي الحي في المتصفح.'
    },
    {
      slot: '05',
      name: 'Mohamed Elgawiesh',
      short: 'Elgawiesh',
      id: '4241177',
      track: 'Modeling & Validation · النمذجة والتحقق',
      role: 'Validation & Metrics',
      accent: '#ff6b85',
      photo: 'assets/team/mohamed-elgawiesh.jpg',
      tags: ['10×5 Nested CV', 'OOF Thresholds', 'Confusion Matrix', 'Evaluation'],
      quote: 'Leak-free nested folds separate real diagnostic signal from lucky splits.',
      contributions: [
        'Designed and executed the 10 seeds × 5-fold StratifiedKFold validation protocol (50 stratified evaluations) for rock-solid variance bounds.',
        'Implemented leak-free nested threshold selection using training-only Out-Of-Fold (OOF) log-odds before scoring held-out folds.',
        'Evaluated 8 full configurations (NB vs NB + power across threshold 0.5, best F1, recall ≥ 0.90, and recall ≥ 0.95) with Mean ± Std.',
        'Built the Evaluation view featuring the 8-row metrics table, Seed-0 Confusion Matrix explorer (TN/FP/FN/TP), and Accuracy/Specificity readouts.'
      ],
      modules: ['Evaluation', 'fig_confusion', 'notebook §8 & §10'],
      metric: { value: '50', label: 'stratified folds · 95.1% peak recall' },
      notesId: 'محمد الجاويش — مسؤول التحقق والمقاييس (Validation & Metrics). صمّم بروتوكول التقييم المتقاطع المتداخل (10 تكرارات × 5 طيات = 50 طية) مع اختيار العتبة من OOF log-odds على التدريب فقط.',
      notesWork: 'مساهمة محمد الجاويش: تقييم التكوينات الثمانية بمتوسط ± انحراف معياري (أفضل Precision 96.0% وأفضل Recall 95.1% وأفضل F1 93.1%)، وتجهيز مصفوفات الارتباك ومستكشف صفحة Evaluation.'
    },
    {
      slot: '06',
      name: 'Mohamed Wagde',
      short: 'Wagde',
      id: '4241027',
      track: 'Calibration & Analysis · المعايرة والتحليل',
      role: 'Calibration & Cost Analysis',
      accent: '#38e0a5',
      photo: 'assets/team/mohamed-wagde.jpg',
      tags: ['Platt Scaling', 'Brier 0.0411', 'Bayes Cost', 'Insights View'],
      quote: 'In oncology triage, calibrated probability quality is as vital as ranking.',
      contributions: [
        'Applied Platt scaling (LogisticRegression fitted inside training folds on log-odds) to recalibrate extreme Naive Bayes posteriors.',
        'Evaluated discrimination & probability quality: ROC-AUC (0.9867 / 0.9859), PR-AUC (0.9810), and Raw vs Calibrated Brier (0.0493 → 0.0411).',
        'Formulated the clinical Bayes cost-sensitive decision table t*(r) = 1/(1+r) for r ∈ {1, 3, 5, 10}, balancing Cost = FP + r·FN.',
        'Produced the Precision-Recall & Platt Calibration plots and built the Insights analytics view.'
      ],
      modules: ['Insights', 'fig_pr_cal', 'notebook §9 & §11–§12'],
      metric: { value: '0.0411', label: 'calibrated Brier · Cost 32 @ r=1' },
      notesId: 'محمد وجدي — مسؤول المعايرة وتحليل التكلفة السريرية. طبّق معايرة Platt لتحويل log-odds إلى احتمالات موثوقة خفّضت Brier Score إلى 0.0411، وبنى جدول قرار بايز حسب تكلفة تفويت الحالة الخبيثة.',
      notesWork: 'مساهمة محمد وجدي: قياس ROC-AUC و PR-AUC و Brier قبل وبعد المعايرة، حساب عتبة بايز 1/(r+1) لقيم التكلفة 1 و 3 و 5 و 10 (حتى Recall 97.6% عند r=10)، وإنتاج منحنيات صفحة Insights.'
    },
    {
      slot: '07',
      name: 'Mohamed Ahmed',
      short: 'Mohamed Ahmed',
      id: '4231365',
      track: 'Calibration & Analysis · المعايرة والتحليل',
      role: 'Benchmarking & Case Study',
      accent: '#27d7e8',
      photo: 'assets/team/mohamed-ahmed.jpg',
      tags: ['LR & RBF-SVM', 'Case #385 XAI', 'Evidence Bars', 'Assessment'],
      quote: 'Benchmark against strong baselines, then explain the hardest borderline case.',
      contributions: [
        'Benchmarked NB & NB + power head-to-head against Logistic Regression (F1 0.973) and SVM-RBF (F1 0.969) on identical 10×5 folds.',
        'Trained the final reference GaussianNaiveBayes(power=True) model on all 569 biopsies strictly for explainability and case inspection.',
        'Identified and dissected Borderline Case #385 — the closest sample to the decision boundary (log-odds = +0.2593, P = 0.564, true malignant).',
        'Mapped the top 10 positive & negative biomarker evidence bars (−1.808 mean compactness vs +1.084 worst texture) for the Assessment page.'
      ],
      modules: ['Assessment', 'fig_evidence', 'notebook §13–§14'],
      metric: { value: '0.564', label: 'Case #385 P(malignant) · Top 10 XAI' },
      notesId: 'محمد أحمد — مسؤول المقارنة المرجعية ودراسة الحالة التوضيحية. قارن نموذجنا مع Logistic Regression و SVM على نفس الطيات، وحلّل أصعب حالة في الداتا (الحالة 385) لتفسير قرار النموذج خاصية بخاصية.',
      notesWork: 'مساهمة محمد أحمد: جدول مقارنة النماذج الأربعة، اعتماد النموذج النهائي للعرض والتفسير، واستخراج أقوى 10 مساهمات في قرار الحالة 385 (موجب يدفع للخبيث وسالب للحميد) وشرحها في صفحة Assessment.'
    },
    {
      slot: '08',
      name: 'Fares Ahmed',
      short: 'Fares',
      id: '4241131',
      track: 'Product & Quality · المنتج والجودة',
      role: 'Frontend & Visualization',
      accent: '#f5b942',
      photo: 'assets/team/fares-ahmed.jpg',
      tags: ['Cardioscope UI', 'SVG Charts', 'Lightbox', 'Responsive SPA'],
      quote: 'Medical intelligence deserves an interface as clear as a diagnostic monitor.',
      contributions: [
        'Crafted the dark Cardioscope-inspired clinical shell (index.html, styles.css): sticky sidebar, KPI tiles, glass panels, Lightbox, and Toast alerts.',
        'Built crisp custom SVG data visualizations (grouped metrics bar chart with 90% reference line, cohort donut, Cohen’s d & evidence bars).',
        'Wired all 8 interactive SPA views with #hash routing (#dashboard…#settings) and localStorage state persistence without external frameworks.',
        'Engineered responsive mobile breakpoints (< 650px) and full prefers-reduced-motion accessibility support.'
      ],
      modules: ['index.html', 'styles.css', 'app.js'],
      metric: { value: '8', label: 'interactive clinical views · 0 CDN' },
      notesId: 'فارس أحمد — مهندس الواجهة والتصوير البياني (Frontend & Visualization). صمّم ونفّذ الواجهة الداكنة المستوحاة من Cardioscope والرسوم التفاعلية SVG بدون أي مكتبات خارجية أو CDN.',
      notesWork: 'مساهمة فارس أحمد: بناء الصفحات الثمانية المترابطة عبر hash routing، نظام الـ Lightbox والـ Toast، بطاقات KPI والرسوم البيانية التفاعلية، والتجاوب الكامل مع الشاشات الصغيرة وإعدادات الوصول.'
    },
    {
      slot: '09',
      name: 'Mahmoud Elshafey',
      short: 'Elshafey',
      id: '4241396',
      track: 'Product & Quality · المنتج والجودة',
      role: 'Live Inference Engine & Simulator',
      accent: '#9b8cff',
      photo: 'assets/team/mahmoud-elshafey.jpg',
      tags: ['Client-Side ML', '30D Simulator', 'Case #385 Replay', 'Offline Math'],
      quote: 'Zero-server ML means anyone can replay a biopsy instantly, anywhere.',
      contributions: [
        'Ported Yeo-Johnson power transformation, StandardScaler, and Gaussian Naive Bayes log-odds inference to pure client-side JavaScript.',
        'Engineered the 30-biomarker live Assessment simulator computing real-time per-feature evidence waterfalls and risk probabilities on every keystroke.',
        'Built one-click clinical presets (Borderline Case #385, Benign & Malignant cohort means) reproducing exact P(malignant) = 0.564 locally.',
        'Verified numerical parity between the browser ML engine and Python scikit-learn outputs within 1.21e-13 maximum floating-point delta.'
      ],
      modules: ['Assessment', 'app.js', 'data.js'],
      metric: { value: '30D', label: 'live browser ML · 0ms server' },
      notesId: 'محمود الشافعي — مهندس محرك الاستدلال الحي والمحاكي السريري. نقل معادلات Yeo-Johnson و Gaussian Naive Bayes لتعمل لحظياً داخل المتصفح بـ JavaScript صافي بدون أي خادم خلفي.',
      notesWork: 'مساهمة محمود الشافعي: بناء محاكي الـ 30 خاصية الحي في صفحة Assessment، أزرار تحميل الحالة 385 ومتوسطات الفئات، وتحديث أشرطة الـ Evidence لحظياً بدقة مطابقة لـ scikit-learn حتى 1.21e-13.'
    },
    {
      slot: '10',
      name: 'Omar Talaat',
      short: 'Omar Talaat',
      id: '4241210',
      track: 'Product & Quality · المنتج والجودة',
      role: 'QA, Reports & Clean Notebook',
      accent: '#ff6b85',
      photo: 'assets/team/omar-talaat.jpg',
      tags: ['E2E QA', '9 UTF-8 CSVs', 'Clean .ipynb', 'Documentation'],
      quote: 'Reproducibility is proven when every CSV, cell, and live route passes audit.',
      contributions: [
        'Executed full end-to-end QA across all 8 views, search/filters, Lightbox previews, and audited every rendered metric against notebook outputs.',
        'Built the Reports export hub generating 9 Excel-ready UTF-8 CSV datasets plus a complete printable HTML clinical summary (9 tables).',
        'Produced the clean downloadable wegha_ccs_notebook.ipynb (29 cells: 14 code + 15 markdown, 0 code comments) with Python token-parity verification.',
        'Authored README.md documentation and verified HTTP 200 status for every asset and route after GitHub Pages publication.'
      ],
      modules: ['Reports', 'wegha_ccs_notebook.ipynb', 'README.md'],
      metric: { value: '9 CSVs', label: '+ 29-cell token-verified .ipynb' },
      notesId: 'عمر طلعت — مسؤول ضمان الجودة والتقارير والتوثيق (QA & Reports). اختبر كل الصفحات والأزرار وطابق كل رقم بالنوتبوك، وجهّز 9 ملفات CSV والتقرير المطبوع والنسخة النظيفة من النوتبوك.',
      notesWork: 'مساهمة عمر طلعت: فحص شامل للجودة (0 أخطاء Console)، توليد 9 ملفات CSV بترميز UTF-8 وتقرير HTML للطباعة، تنظيف النوتبوك (29 خلية / 0 كومنتات مع تطابق الـ tokens)، وتوثيق README وفحص روابط GitHub Pages.'
    }
  ];

  /* ------------------------------------------------------------------ BUILD SLIDE VISUALS */
  function buildBioCore() {
    const outer = $('#bioOuter'), inner = $('#bioInner');
    if (!outer || !inner) return;
    const outerItems = [
      'CONCAVE PTS', 'WORST PERIM', 'WORST RAD', 'MEAN AREA',
      'COMPACTNESS', 'TEXTURE', 'SYMMETRY', 'FRACTAL DIM',
      'YEO-JOHNSON', 'PLATT CAL', 'BAYES COST', 'LOG-ODDS'
    ];
    const innerItems = [
      'ROC .9867', 'PR .9810', 'F1 93.1%', 'REC 95.1%',
      'PREC 96.0%', 'BRIER .0411', 'N=569', 'D=30',
      '10×5 CV', 'CASE #385'
    ];
    const make = (ring, items, radius) => {
      items.forEach((txt, i) => {
        const span = document.createElement('span');
        span.textContent = txt;
        const deg = (i * (360 / items.length)).toFixed(2);
        span.style.transform = `rotate(${deg}deg) translateY(-${radius}px)`;
        ring.appendChild(span);
      });
    };
    make(outer, outerItems, 238);
    make(inner, innerItems, 178);
  }

  function buildCohenBars() {
    const wrap = $('#cohenBars');
    if (!wrap) return;
    const data = [
      ['1. worst concave points', 2.60],
      ['2. worst perimeter', 2.37],
      ['3. mean concave points', 2.33],
      ['4. worst radius', 2.32],
      ['5. mean perimeter', 2.12],
      ['6. mean radius', 2.05],
      ['7. worst area', 1.97],
      ['8. mean concavity', 1.87],
      ['9. mean area', 1.86],
      ['10. worst concavity', 1.75]
    ];
    data.forEach(([label, d], i) => {
      const row = document.createElement('div');
      row.className = 'bar-row';
      const w = (d / 2.65).toFixed(3);
      row.innerHTML =
        `<span style="color:${i < 6 ? '#eaf4fb' : '#9eb8cb'}">${label}</span>` +
        `<div class="bar-track"><span class="bar-fill" style="--w:${w};--bd:${(0.18 + i * 0.055).toFixed(2)}s"></span></div>` +
        `<b style="text-align:right;color:${i < 3 ? 'var(--rose)' : 'var(--cyan)'}">d = ${d.toFixed(2)}</b>`;
      wrap.appendChild(row);
    });
  }

  function buildCvDots() {
    const wrap = $('#cvDots');
    if (!wrap) return;
    for (let i = 0; i < 50; i++) {
      const d = document.createElement('span');
      d.className = 'vdot';
      d.style.setProperty('--i', i);
      wrap.appendChild(d);
    }
  }

  function bindConfusionExplorer() {
    const tabs = $$('#cmTabs .cm-tab');
    if (!tabs.length) return;
    const rules = {
      t05: {
        tn: 345, fp: 12, fn: 16, tp: 196,
        note: '<b style="color:var(--emerald)">Balanced Default (threshold 0.5):</b> Highest overall F1 (0.931 ± 0.002) with minimal variance across all 10 seeds.'
      },
      bestf1: {
        tn: 347, fp: 10, fn: 20, tp: 192,
        note: '<b style="color:var(--cyan)">OOF Best F1:</b> Raises Precision to 94.7% while keeping Specificity high at 97.2% (only 10 false alarms).'
      },
      rec90: {
        tn: 349, fp: 8, fn: 24, tp: 188,
        note: '<b style="color:var(--gold)">Low-Alarm Mode (recall ≥ 0.90):</b> Peak Precision (96.0%) with just 8 FP — ideal when follow-up biopsies are costly.'
      },
      rec95: {
        tn: 323, fp: 34, fn: 10, tp: 202,
        note: '<b style="color:var(--rose)">High-Safety Screening (recall ≥ 0.95):</b> Cuts missed cancers down to 10 FN (95.3% Sensitivity on Seed 0).'
      }
    };
    tabs.forEach(btn => {
      btn.addEventListener('click', () => {
        tabs.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const r = rules[btn.dataset.rule];
        if (!r) return;
        $('#cmTN').textContent = r.tn;
        $('#cmFP').textContent = r.fp;
        $('#cmFN').textContent = r.fn;
        $('#cmTP').textContent = r.tp;
        const tot = r.tn + r.fp + r.fn + r.tp;
        $('#cmAcc').textContent = (((r.tn + r.tp) / tot) * 100).toFixed(1) + '%';
        $('#cmSens').textContent = ((r.tp / (r.tp + r.fn)) * 100).toFixed(1) + '%';
        $('#cmSpec').textContent = ((r.tn / (r.tn + r.fp)) * 100).toFixed(1) + '%';
        $('#cmNote').innerHTML = r.note;
      });
    });
  }

  function bindCostTable() {
    const rows = $$('#costTable .cost-row');
    const out = $('#costCallout');
    if (!rows.length || !out) return;
    const copy = {
      '1': '<b>r = 1 (Balanced Optimum):</b> Minimum total cost of <b>32</b> (12 FP + 20 FN) with 94.1% Precision and 90.6% Recall — default operating row.',
      '3': '<b>r = 3 (Moderate Oncology Priority):</b> Threshold drops to <b>0.250</b>, cutting False Negatives in half (20 → 10) while lifting Recall to 95.3%.',
      '5': '<b>r = 5 (High Screening Sensitivity):</b> Threshold drops to <b>0.167</b>, catching 206 of 212 malignancies (97.2% Recall) with only 6 FN.',
      '10': '<b>r = 10 (Maximum Safety Protocol):</b> Threshold drops to <b>0.091</b>, detecting <b>207 of 212</b> cancers (97.6% Recall, only 5 FN) at 59 FP.'
    };
    rows.forEach(tr => {
      tr.addEventListener('click', () => {
        rows.forEach(r => r.classList.remove('selected'));
        tr.classList.add('selected');
        out.innerHTML = copy[tr.dataset.r] || '';
      });
    });
  }

  function buildBenchmarks() {
    const wrap = $('#benchList');
    if (!wrap) return;
    const items = [
      { name: 'Logistic Regression (StandardScaler)', rank: '#1 · ROC 0.9951', prec: 0.983, rec: 0.963, f1: 0.973, color: '#38e0a5', hl: false },
      { name: 'SVM (RBF Kernel + StandardScaler)', rank: '#2 · ROC 0.9948', prec: 0.976, rec: 0.962, f1: 0.969, color: '#27d7e8', hl: false },
      { name: 'Gaussian NB + PowerTransform (Our XAI Model)', rank: '#3 · +2.3% F1', prec: 0.942, rec: 0.921, f1: 0.931, color: '#9b8cff', hl: true },
      { name: 'Gaussian NB (Raw Baseline)', rank: '#4 · Baseline', prec: 0.920, rec: 0.897, f1: 0.908, color: '#f5b942', hl: false }
    ];
    items.forEach((m, i) => {
      const el = document.createElement('div');
      el.className = 'bench-item' + (m.hl ? ' highlight' : '');
      const bar = (lbl, val, delay) =>
        `<div class="b-metric"><span>${lbl}<b>${val.toFixed(3)}</b></span>` +
        `<div class="b-track"><span class="b-fill" style="--w:${val};--bc:${m.color};--bd:${delay}s"></span></div></div>`;
      el.innerHTML =
        `<div class="bench-head"><strong>${m.name}</strong><em style="color:${m.color}">${m.rank}</em></div>` +
        `<div class="bench-bars">${bar('Precision', m.prec, (0.18 + i * 0.08).toFixed(2))}${bar('Recall', m.rec, (0.24 + i * 0.08).toFixed(2))}${bar('F1-Score', m.f1, (0.30 + i * 0.08).toFixed(2))}</div>`;
      wrap.appendChild(el);
    });
  }

  function buildCaseWaterfall() {
    const wrap = $('#caseWaterfall');
    if (!wrap) return;
    const features = [
      ['mean compactness', -1.808],
      ['worst compactness', -1.440],
      ['worst texture', +1.084],
      ['mean texture', +0.966],
      ['concave points error', +0.916],
      ['worst concave points', +0.907],
      ['worst symmetry', -0.777],
      ['mean concave points', +0.753],
      ['worst fractal dim', -0.687],
      ['mean smoothness', -0.675]
    ];
    const maxAbs = 1.9;
    features.forEach(([name, val], i) => {
      const pos = val > 0;
      const pct = Math.min(48, (Math.abs(val) / maxAbs) * 48).toFixed(1);
      const row = document.createElement('div');
      row.className = 'wf-item';
      row.innerHTML =
        `<span style="color:#d5e7f2">${name}</span>` +
        `<div class="wf-track"><span class="wf-mid"></span><span class="wf-bar ${pos ? 'pos' : 'neg'}" style="width:${pct}%;--bd:${(0.16 + i * 0.055).toFixed(2)}s"></span></div>` +
        `<b style="text-align:right;color:${pos ? 'var(--rose)' : 'var(--emerald)'}">${pos ? '+' : ''}${val.toFixed(3)}</b>`;
      wrap.appendChild(row);
    });
  }

  /* ------------------------------------------------------------------ BUILD 10 MEMBER SLIDES */
  const memberSlides = [];
  const totalMembers = pad(MEMBERS.length);

  function nameSpans(name) {
    let idx = 0;
    return name.split(' ').map(word =>
      '<span class="word">' +
      Array.from(word).map(ch => `<span class="ch" style="--i:${idx++}">${ch}</span>`).join('') +
      '</span>'
    ).join(' ');
  }

  function identitySlide(m) {
    const el = document.createElement('section');
    el.className = 'slide member-id';
    el.style.setProperty('--ac', m.accent);
    el.dataset.accent = m.accent;
    el.dataset.ac2 = '#ff3355';
    el.dataset.bpm = '74';
    el.dataset.mode = 'PROFILE ' + m.slot;
    el.dataset.scene = 'team-spotlight';
    el.dataset.title = m.name;
    el.dataset.section = 'PROFILE ' + m.slot;
    el.dataset.notes = m.notesId;

    const leadTag = m.isLead ? '<span class="lead-pill">★ TEAM LEADER</span>' : '';

    el.innerHTML =
      `<div class="m-ghost">${m.slot}</div>` +
      `<div class="member-grid">` +
        `<div class="portrait-wrap">` +
          `<div class="portrait-frame"><img src="${m.photo}" alt="${m.name}" /><span class="portrait-scan"></span></div>` +
          `<div class="portrait-label"><span>${m.slot}</span><b>${m.role}</b></div>` +
        `</div>` +
        `<div class="member-copy">` +
          `<div class="kicker reveal" style="--d:120ms">TEAM PROFILE · ${m.slot} / ${totalMembers}</div>` +
          `<h1 class="member-name">${nameSpans(m.name)}</h1>` +
          `<div class="member-role reveal" style="--d:420ms">${m.role}</div>` +
          `<div class="member-meta reveal" style="--d:500ms">` +
            `<span class="id-chip">ID ${m.id}</span>` +
            leadTag +
            `<span>${m.track}</span>` +
          `</div>` +
          `<p class="member-quote reveal" style="--d:580ms">“${m.quote}”</p>` +
          `<div class="tagrow reveal" style="--d:660ms">` +
            m.tags.map(t => `<span class="tag">${t}</span>`).join('') +
          `</div>` +
        `</div>` +
      `</div>`;
    return el;
  }

  function workSlide(m) {
    const el = document.createElement('section');
    el.className = 'slide member-work';
    el.style.setProperty('--ac', m.accent);
    el.dataset.accent = m.accent;
    el.dataset.ac2 = '#38e0a5';
    el.dataset.bpm = '76';
    el.dataset.mode = 'TRACK ' + m.slot;
    el.dataset.scene = 'team-spotlight';
    el.dataset.title = m.name + ' — Contribution';
    el.dataset.section = 'CONTRIBUTION ' + m.slot;
    el.dataset.notes = m.notesWork;

    const icons = ['◈', '⚙', '✦', '◎'];
    el.innerHTML =
      `<header class="s-head compact">` +
        `<span class="kicker">CONTRIBUTION · ${m.slot} / ${totalMembers}</span>` +
        `<h2 class="s-title work-title">${m.short}’s <span>contribution</span></h2>` +
        `<p class="s-lead">${m.role} · ID ${m.id}</p>` +
      `</header>` +
      `<div class="work-grid">` +
        `<ul class="work-list">` +
          m.contributions.map((c, i) =>
            `<li class="reveal" style="--d:${120 + i * 90}ms"><span class="w-ico">${icons[i] || '•'}</span><p>${c}</p></li>`
          ).join('') +
        `</ul>` +
        `<aside class="work-side">` +
          `<div class="metric-card reveal" style="--d:180ms">` +
            `<span class="metric-value">${m.metric.value}</span>` +
            `<span class="metric-label">${m.metric.label}</span>` +
          `</div>` +
          `<div class="side-block reveal" style="--d:280ms">` +
            `<div class="side-label">FOCUS MODULES</div>` +
            `<div class="tagrow">${m.modules.map(x => `<span class="tag mono">${x}</span>`).join('')}</div>` +
          `</div>` +
          `<div class="terminal reveal" style="--d:380ms">` +
            `<div class="term-bar"><i></i><i></i><i></i><span>${m.modules[0]}</span></div>` +
            `<pre>owner  : ${m.name}\nid     : ${m.id}\nrole   : ${m.role}\nstatus : verified ✓\nmetric : ${m.metric.value} ${m.metric.label}</pre>` +
          `</div>` +
        `</aside>` +
      `</div>`;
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
      card.style.setProperty('--d', (100 + i * 60) + 'ms');
      card.style.setProperty('--ac', m.accent);
      card.dataset.member = String(i);
      card.innerHTML =
        `<span class="tc-slot">${m.slot}</span>` +
        `<span class="tc-id">${m.id}</span>` +
        `<img src="${m.photo}" alt="${m.name}" loading="lazy" />` +
        `<strong>${m.name}</strong>` +
        `<span class="tc-role">${m.role}</span>` +
        `<span class="tc-arrow">View Profile →</span>`;
      row.appendChild(card);
    });
  }

  function buildThanksTeam() {
    const wrap = $('#thanksTeam');
    if (!wrap) return;
    wrap.innerHTML = MEMBERS.map(m => `<span>${m.short}</span>`).join('');
  }

  buildBioCore();
  buildCohenBars();
  buildCvDots();
  bindConfusionExplorer();
  bindCostTable();
  buildBenchmarks();
  buildCaseWaterfall();
  buildMembers();
  buildTeam();
  buildThanksTeam();

  /* ------------------------------------------------------------------ SLIDE ENGINE */
  const slides = $$('.slide', deck);
  const total = slides.length;
  let current = -1;

  const memberIndex = new Map();
  MEMBERS.forEach((m, i) => memberIndex.set(i, slides.indexOf(memberSlides[i * 2])));

  $$('.team-card').forEach(card => {
    card.addEventListener('click', () => {
      const i = Number(card.dataset.member);
      if (memberIndex.has(i)) show(memberIndex.get(i), 'next');
    });
  });

  function animateCount(el) {
    const target = parseFloat(el.dataset.count || '0');
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const format = v => prefix + (decimals > 0 ? v.toFixed(decimals) : Math.round(v)) + suffix;
    if (reduce.matches) {
      el.textContent = format(target);
      return;
    }
    const start = performance.now();
    const dur = 980;
    function step(now) {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = format(target * eased);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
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
    if (index === current) {
      updateNotes(slides[current]);
      return;
    }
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

    const accent = slide.dataset.accent || '#ff3355';
    const ac2 = slide.dataset.ac2 || '#38e0a5';
    const bpm = Number(slide.dataset.bpm || 76);
    const mode = slide.dataset.mode || slide.dataset.section || 'ONCOLOGY';
    const scene = slide.dataset.scene || 'oncology-cover';

    const rootStyle = document.documentElement.style;
    rootStyle.setProperty('--ac', accent);
    rootStyle.setProperty('--ac2', ac2);
    rootStyle.setProperty('--bpm-dur', (60 / Math.max(52, Math.min(120, bpm))).toFixed(2) + 's');

    // Per-slide dynamic atmospheric glows (arterial blood / oncology red + slide mood)
    const SCENE_GLOWS = {
      'oncology-cover':      ['rgba(255,51,85,.22)',  'rgba(56,224,165,.13)'],
      'oncology-alert':      ['rgba(255,40,76,.28)',  'rgba(184,22,53,.22)'],
      'surgical-solution':   ['rgba(56,224,165,.18)', 'rgba(255,51,85,.14)'],
      'cytology-microscope': ['rgba(39,215,232,.18)', 'rgba(255,51,85,.19)'],
      'normality-lab':       ['rgba(245,185,66,.17)', 'rgba(255,51,85,.15)'],
      'bayes-neural':        ['rgba(155,140,255,.19)','rgba(255,51,85,.16)'],
      'calibration-risk':    ['rgba(255,51,85,.21)',  'rgba(39,215,232,.16)'],
      'team-spotlight':      ['color-mix(in srgb,' + accent + ' 21%,transparent)', 'rgba(255,51,85,.14)'],
    };
    const [g1, g2] = SCENE_GLOWS[scene] || SCENE_GLOWS['oncology-cover'];
    rootStyle.setProperty('--bg-glow-1', g1);
    rootStyle.setProperty('--bg-glow-2', g2);

    // Trigger optical pathology laser sweep on every page flip
    const sweep = $('#bioSweep');
    if (sweep && !reduce.matches) {
      sweep.classList.remove('run');
      void sweep.offsetWidth;
      sweep.classList.add('run');
    }

    $('#sectionLabel').textContent = slide.dataset.section || '';
    if ($('#vitalBpm')) $('#vitalBpm').textContent = bpm + ' BPM';
    if ($('#vitalMode')) $('#vitalMode').textContent = mode;
    if ($('#hudTopRight')) $('#hudTopRight').textContent = mode + ' · ♥ ' + bpm + ' BPM · PLATT CAL';
    $('#slideCounter').textContent = pad(current + 1) + ' / ' + pad(total);
    $('#progressBar').style.width = (((current + 1) / total) * 100).toFixed(2) + '%';

    $$('[data-count]', slide).forEach(animateCount);
    ambient.setScene(accent, bpm, scene);
    updateNotes(slide);
    updateOverview();

    try { history.replaceState(null, '', '#' + (current + 1)); } catch (e) { /* file:// */ }
  }

  function next() { if (current < total - 1) show(current + 1, 'next'); }
  function prev() { if (current > 0) show(current - 1, 'prev'); }

  /* ------------------------------------------------------------------ OVERLAYS & CHROME */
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
        `<span class="ov-num">${pad(i + 1)}</span>` +
        `<div class="ov-title">${slide.dataset.title || 'Slide ' + (i + 1)}</div>` +
        `<div class="ov-sec">${slide.dataset.section || ''}</div>`;
      card.addEventListener('click', () => { closeAll(); show(i); });
      grid.appendChild(card);
    });
  }

  function closeAll() { ['#overview', '#notes', '#help'].forEach(s => $(s).classList.remove('open')); }
  function toggleOverview() {
    const ov = $('#overview');
    if (ov.classList.contains('open')) closeAll();
    else { closeAll(); ov.classList.add('open'); updateOverview(); }
  }
  function toggleNotes() { $('#notes').classList.toggle('open'); }
  function toggleHelp() { closeAll(); $('#help').classList.add('open'); }
  function toggleFull() {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  }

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

  /* ------------------------------------------------------------------ KEYBOARD & TOUCH */
  document.addEventListener('keydown', e => {
    const open = ['#overview', '#notes', '#help'].some(s => $(s).classList.contains('open'));
    if (e.key === 'Escape') { closeAll(); return; }
    if (e.target.matches('input, textarea, select')) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    switch (e.key) {
      case 'ArrowRight': case 'PageDown': case ' ': case 'Spacebar':
        if (e.target.matches('button, a') && e.key === ' ') return;
        e.preventDefault(); next(); break;
      case 'ArrowLeft': case 'PageUp': e.preventDefault(); prev(); break;
      case 'Home': e.preventDefault(); show(0, 'prev'); break;
      case 'End': e.preventDefault(); show(total - 1, 'next'); break;
      case 'o': case 'O': e.preventDefault(); toggleOverview(); break;
      case 'n': case 'N': e.preventDefault(); toggleNotes(); break;
      case 'f': case 'F': e.preventDefault(); toggleFull(); break;
      case '?': case 'h': case 'H': e.preventDefault(); toggleHelp(); break;
      case 'Enter': if (open) { e.preventDefault(); closeAll(); } break;
    }
  });

  let tx = 0, ty = 0;
  document.addEventListener('touchstart', e => {
    tx = e.changedTouches[0].clientX;
    ty = e.changedTouches[0].clientY;
  }, { passive: true });
  document.addEventListener('touchend', e => {
    if ($('#overview').classList.contains('open') || $('#help').classList.contains('open')) return;
    const dx = e.changedTouches[0].clientX - tx;
    const dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) { dx < 0 ? next() : prev(); }
  }, { passive: true });

  /* ------------------------------------------------------------------ STAGE FIT & 3D TILT */
  const W = 1600, H = 900;
  function fit() {
    const s = Math.min(window.innerWidth / W, window.innerHeight / H);
    stage.style.transform = `scale(${s})`;
    stage.style.left = ((window.innerWidth - W * s) / 2) + 'px';
    stage.style.top = ((window.innerHeight - H * s) / 2) + 'px';
  }
  window.addEventListener('resize', fit);
  document.addEventListener('fullscreenchange', () => setTimeout(fit, 60));
  fit();

  function bindTilt() {
    if (reduce.matches) return;
    $$('.portrait-frame').forEach(frame => {
      frame.addEventListener('mousemove', e => {
        const r = frame.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        frame.style.transform = `perspective(900px) rotateY(${(x * 9).toFixed(2)}deg) rotateX(${(-y * 9).toFixed(2)}deg) translateZ(0)`;
      });
      frame.addEventListener('mouseleave', () => { frame.style.transform = ''; });
    });
  }
  bindTilt();

  if (!reduce.matches) {
    document.addEventListener('pointermove', e => {
      document.documentElement.style.setProperty('--mx', e.clientX + 'px');
      document.documentElement.style.setProperty('--my', e.clientY + 'px');
    }, { passive: true });
  }

  /* ------------------------------------------------------------------ LIVE HEMATOLOGY + ONCOLOGY + WDBC + GAUSSIAN NB CANVAS */
  const ambient = (function () {
    const canvas = $('#ambient');
    if (!canvas) return { setAccent() {}, setScene() {} };
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, dpr = 1;
    let cells = [], rbcs = [], glyphs = [];
    let rgb = [255, 51, 85], targetRgb = [255, 51, 85];
    let curBpm = 76, targetBpm = 76, crimsonBoost = 1.0, targetCrimson = 1.0;
    const pointer = { x: -9999, y: -9999 };
    const GLYPH_POOL = [
      'WDBC·569', 'N(μ,σ²)', 'P(M|x)=σ(z)', 'd = 2.60', 'HISTOPATHOLOGY',
      'Yeo-Johnson λ', 'ROC 0.9867', 'Brier 0.0411', 'Cost=FP+r·FN', 'FNA CYTOLOGY'
    ];

    function hexToRgb(hex) {
      const v = hex.replace('#', '');
      const n = v.length === 3 ? v.split('').map(c => c + c).join('') : v;
      return [parseInt(n.slice(0, 2), 16), parseInt(n.slice(2, 4), 16), parseInt(n.slice(4, 6), 16)];
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // 26 digitized FNA nuclei preserving WDBC class ratio (~63% benign, ~37% malignant)
      const count = Math.min(28, Math.max(18, Math.floor((w * h) / 50000)));
      cells = Array.from({ length: count }, (_, idx) => {
        const malignant = idx / count >= 0.627;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.18,
          r: malignant ? 12 + Math.random() * 12 : 8 + Math.random() * 9,
          malignant,
          phase: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.0045,
          lobes: 4 + Math.floor(Math.random() * 3),
          depth: 0.45 + Math.random() * 0.55
        };
      });

      // 16 3D-shaded biconcave Red Blood Cells (Erythrocytes) drifting in vascular flow
      const rbcCount = Math.min(18, Math.max(10, Math.floor((w * h) / 88000)));
      rbcs = Array.from({ length: rbcCount }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: 0.24 + Math.random() * 0.32,
        vy: (Math.random() - 0.5) * 0.14,
        rx: 10 + Math.random() * 10,
        ry: 6 + Math.random() * 6,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.006,
        depth: 0.35 + Math.random() * 0.65
      }));

      glyphs = GLYPH_POOL.map((text, i) => ({
        text,
        x: ((i + 0.5) / GLYPH_POOL.length) * w + (Math.random() - 0.5) * 80,
        y: h * (0.14 + (i % 4) * 0.22) + (Math.random() - 0.5) * 40,
        vx: (Math.random() - 0.5) * 0.12,
        vy: -0.06 - Math.random() * 0.08,
        phase: Math.random() * Math.PI * 2
      }));
    }

    // Layer 0: 3D Biconcave Red Blood Cells (Erythrocytes) in oxygenated arterial flow
    function drawRbc(b) {
      const a = (0.14 + 0.11 * crimsonBoost) * b.depth;
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.angle);

      // Outer oxygenated crimson disc
      const g = ctx.createRadialGradient(-b.rx * 0.25, -b.ry * 0.25, b.ry * 0.15, 0, 0, b.rx);
      g.addColorStop(0, `rgba(255,112,138,${(a * 0.7).toFixed(3)})`);
      g.addColorStop(0.55, `rgba(220,30,68,${(a * 0.95).toFixed(3)})`);
      g.addColorStop(1, `rgba(128,12,38,${(a * 0.45).toFixed(3)})`);
      ctx.beginPath();
      ctx.ellipse(0, 0, b.rx, b.ry, 0, 0, Math.PI * 2);
      ctx.fillStyle = g;
      ctx.fill();
      ctx.strokeStyle = `rgba(255,90,120,${(a * 1.15).toFixed(3)})`;
      ctx.lineWidth = 0.9;
      ctx.stroke();

      // Characteristic biconcave dark inner dimple
      ctx.beginPath();
      ctx.ellipse(0, 0, b.rx * 0.46, b.ry * 0.44, 0, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(55,6,18,${(a * 0.85).toFixed(3)})`;
      ctx.fill();
      ctx.restore();
    }

    // Layer 1: Breathing Gaussian Naive Bayes class densities + Bayes decision boundary
    function drawGaussianDensities(t) {
      const baseY = h * 0.89;
      const amp = Math.min(155, h * 0.18);
      const mu0 = w * (0.31 + Math.sin(t * 0.00035) * 0.015);
      const mu1 = w * (0.69 + Math.cos(t * 0.00032) * 0.015);
      const s0 = w * 0.125;
      const s1 = w * 0.14;

      const drawBell = (mu, sigma, strokeCol, fillTop) => {
        ctx.beginPath();
        ctx.moveTo(0, baseY);
        for (let x = 0; x <= w; x += 14) {
          const z = (x - mu) / sigma;
          const y = baseY - Math.exp(-0.5 * z * z) * amp;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, baseY);
        ctx.closePath();
        const grad = ctx.createLinearGradient(0, baseY - amp, 0, baseY);
        grad.addColorStop(0, fillTop);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.beginPath();
        for (let x = 0; x <= w; x += 14) {
          const z = (x - mu) / sigma;
          const y = baseY - Math.exp(-0.5 * z * z) * amp;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      };

      drawBell(mu0, s0, 'rgba(88,201,167,0.22)', 'rgba(88,201,167,0.065)');
      drawBell(mu1, s1, 'rgba(255,107,133,0.22)', 'rgba(255,107,133,0.065)');

      // Vertical Bayes Decision Boundary at curve intersection
      const bx = (mu0 + mu1) * 0.5;
      ctx.save();
      ctx.setLineDash([5, 7]);
      ctx.beginPath();
      ctx.moveTo(bx, baseY - amp * 0.92);
      ctx.lineTo(bx, baseY + 8);
      ctx.strokeStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.22)`;
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();
    }

    // Layer 2: Subtle rotating DNA double-helix on right periphery
    function drawDnaHelix(t) {
      const cx = w * 0.945;
      const top = h * 0.14;
      const span = h * 0.64;
      const steps = 26;
      const amp = 24;
      const speed = t * 0.0011;

      for (let i = 0; i <= steps; i++) {
        const f = i / steps;
        const y = top + f * span;
        const a = f * Math.PI * 3.6 + speed;
        const x1 = cx + Math.sin(a) * amp;
        const x2 = cx - Math.sin(a) * amp;
        const depth = (Math.cos(a) + 1) * 0.5;

        // Base-pair rung
        ctx.beginPath();
        ctx.moveTo(x1, y);
        ctx.lineTo(x2, y);
        ctx.strokeStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${(0.05 + depth * 0.09).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Strand nodes (emerald + rose oncology pair)
        ctx.beginPath();
        ctx.arc(x1, y, 1.8 + depth * 1.1, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(88,201,167,${(0.14 + depth * 0.18).toFixed(3)})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(x2, y, 1.8 + (1 - depth) * 1.1, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,107,133,${(0.14 + (1 - depth) * 0.18).toFixed(3)})`;
        ctx.fill();
      }
    }

    // Layer 3: Digitized FNA Cellular Nuclei (Benign smooth vs Malignant concave-point irregular)
    function drawCell(c, t) {
      const alpha = 0.14 * c.depth;
      const strokeA = 0.30 * c.depth;
      ctx.save();
      ctx.translate(c.x, c.y);

      if (!c.malignant) {
        // Benign nucleus: smooth uniform circle + centered nucleolus
        ctx.beginPath();
        ctx.arc(0, 0, c.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(88,201,167,${(alpha * 0.55).toFixed(3)})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(88,201,167,${strokeA.toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, 0, c.r * 0.34, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(140,224,194,${(strokeA * 0.85).toFixed(3)})`;
        ctx.fill();
      } else {
        // Malignant nucleus: irregular lobulated membrane with concave indentations (WDBC concave points)
        const pts = 28;
        ctx.beginPath();
        for (let k = 0; k <= pts; k++) {
          const ang = (k / pts) * Math.PI * 2;
          const dent = 1 + 0.19 * Math.sin(c.lobes * ang + c.phase) + 0.11 * Math.cos((c.lobes + 2) * ang - c.phase * 1.3);
          const rad = c.r * dent;
          const px = Math.cos(ang) * rad;
          const py = Math.sin(ang) * rad;
          if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fillStyle = `rgba(255,107,133,${(alpha * 0.62).toFixed(3)})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(255,107,133,${(strokeA * 1.05).toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();

        // Off-center enlarged irregular nucleolus
        ctx.beginPath();
        ctx.arc(c.r * 0.14, -c.r * 0.08, c.r * 0.38, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,140,162,${(strokeA * 0.8).toFixed(3)})`;
        ctx.fill();
      }
      ctx.restore();
    }

    // Layer 4: Live Phosphor Oncology ECG Horizon Trace
    function drawEcgSweep(t) {
      const yBase = h - 54;
      const speedScale = curBpm / 74;
      const headX = ((t * 0.135 * speedScale) % (w + 260)) - 130;
      const trailLen = 380;

      const ecgOffset = x => {
        const m = ((x % 240) + 240) % 240;
        if (m > 92 && m < 104) return -4 * Math.sin(((m - 92) / 12) * Math.PI);
        if (m >= 112 && m < 118) return 5 * ((m - 112) / 6);
        if (m >= 118 && m < 124) return 5 - 26 * ((m - 118) / 6);
        if (m >= 124 && m < 130) return -21 + 31 * ((m - 124) / 6);
        if (m >= 130 && m < 136) return 10 - 10 * ((m - 130) / 6);
        if (m > 150 && m < 172) return -6 * Math.sin(((m - 150) / 22) * Math.PI);
        return 0;
      };

      const startX = Math.max(0, headX - trailLen);
      const endX = Math.min(w, headX);
      if (endX <= startX) return;

      const grad = ctx.createLinearGradient(startX, yBase, endX, yBase);
      grad.addColorStop(0, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0)`);
      grad.addColorStop(0.7, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.22)`);
      grad.addColorStop(1, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.62)`);

      ctx.beginPath();
      for (let x = startX; x <= endX; x += 3) {
        const y = yBase + ecgOffset(x);
        if (x === startX) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Glowing phosphor tip
      if (headX >= 0 && headX <= w) {
        const tipY = yBase + ecgOffset(headX);
        ctx.beginPath();
        ctx.arc(headX, tipY, 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.85)`;
        ctx.fill();
      }
    }

    // Layer 5: Whisper-quiet WDBC & Naive Bayes micro-telemetry formulas
    function drawGlyphs(t) {
      ctx.save();
      ctx.font = '600 10.5px "JetBrains Mono", monospace';
      for (let i = 0; i < glyphs.length; i++) {
        const g = glyphs[i];
        g.x += g.vx;
        g.y += g.vy;
        if (g.y < -20) { g.y = h + 20; g.x = Math.random() * w; }
        if (g.x < -80) g.x = w + 60;
        if (g.x > w + 80) g.x = -60;
        const pulse = 0.065 + 0.045 * Math.sin(t * 0.001 + g.phase);
        ctx.fillStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${pulse.toFixed(3)})`;
        ctx.fillText(g.text, g.x, g.y);
      }
      ctx.restore();
    }

    let raf = 0;
    function draw(t) {
      ctx.clearRect(0, 0, w, h);

      // Smooth cinematic lerp between slide accents, BPM & crimson oncology intensity
      for (let k = 0; k < 3; k++) rgb[k] += (targetRgb[k] - rgb[k]) * 0.045;
      curBpm += (targetBpm - curBpm) * 0.04;
      crimsonBoost += (targetCrimson - crimsonBoost) * 0.04;

      drawGaussianDensities(t);
      drawDnaHelix(t);
      drawGlyphs(t);

      // Vascular Red Blood Cell (Erythrocyte) stream
      const flowSpeed = curBpm / 74;
      for (let i = 0; i < rbcs.length; i++) {
        const b = rbcs[i];
        b.x += b.vx * flowSpeed;
        b.y += b.vy + Math.sin(t * 0.0009 + i) * 0.08;
        b.angle += b.spin;
        if (b.x > w + 30) { b.x = -30; b.y = Math.random() * h; }
        if (b.y < -30) b.y = h + 30;
        if (b.y > h + 30) b.y = -30;
        drawRbc(b);
      }

      // Update & link FNA cytology nuclei
      const linkCol = `rgba(${Math.round(rgb[0])},${Math.round(rgb[1])},${Math.round(rgb[2])},`;
      for (let i = 0; i < cells.length; i++) {
        const c = cells[i];
        c.x += c.vx;
        c.y += c.vy;
        c.phase += c.rotSpeed;
        if (c.x < -30) c.x = w + 30;
        if (c.x > w + 30) c.x = -30;
        if (c.y < -30) c.y = h + 30;
        if (c.y > h + 30) c.y = -30;

        const dxm = c.x - pointer.x, dym = c.y - pointer.y;
        const dm = Math.hypot(dxm, dym);
        if (dm < 140) {
          c.x += (dxm / (dm || 1)) * 0.45;
          c.y += (dym / (dm || 1)) * 0.45;
        }

        for (let j = i + 1; j < cells.length; j++) {
          const q = cells[j];
          const d = Math.hypot(c.x - q.x, c.y - q.y);
          if (d < 165) {
            ctx.beginPath();
            ctx.moveTo(c.x, c.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = linkCol + ((1 - d / 165) * 0.14).toFixed(3) + ')';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
        drawCell(c, t);
      }

      drawEcgSweep(t);
      raf = requestAnimationFrame(draw);
    }

    if (!reduce.matches) {
      resize();
      raf = requestAnimationFrame(draw);
      window.addEventListener('resize', resize);
      window.addEventListener('pointermove', e => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
      }, { passive: true });
    } else {
      resize();
      drawGaussianDensities(0);
    }

    return {
      setAccent(hex) {
        try { targetRgb = hexToRgb(hex); } catch (e) { /* keep */ }
      },
      setScene(hex, bpm, scene) {
        try { targetRgb = hexToRgb(hex); } catch (e) { /* keep */ }
        targetBpm = bpm || 76;
        targetCrimson = (scene === 'oncology-alert' || scene === 'oncology-cover' || scene === 'calibration-risk') ? 1.45 : 0.92;
      }
    };
  })();

  /* ------------------------------------------------------------------ INIT */
  slides.forEach(s => s.classList.remove('is-active', 'is-out-next', 'is-out-prev'));
  buildOverview();
  const fromHash = /#(\d+)/.exec(location.hash);
  const startIndex = fromHash ? Math.max(0, Math.min(total - 1, Number(fromHash[1]) - 1)) : 0;
  show(startIndex, 'next');
})();
