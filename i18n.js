/* ------------------------------------------------------------
 * Language switching (English / Telugu)
 *
 * English lives in the HTML and is the default. Elements opt in with:
 *   data-i18n="key"                   translate the text
 *   data-i18n-html="key"              translate text containing markup
 *   data-i18n-attr="attr:key;attr:key" translate attributes
 * To change English copy, edit the HTML. To change Telugu, edit TE below.
 * Strings that only appear from JavaScript are listed in both EN and TE.
 * A key missing from TE falls back to English.
 * ---------------------------------------------------------- */
window.I18n = (() => {
  const STORAGE_KEY = 'lang';
  const root = document.documentElement;

  const EN = {
    'countdown.done': 'The wedding day is here. Shubham!',
    'rsvp.sending': 'Sending',
    'rsvp.doneTitleName': 'Thank you, {name}!',
    'rsvp.doneAttending': 'Your reply has reached the families. We can’t wait to celebrate with you in February.',
    'rsvp.doneDeclined': 'We will miss you dearly. Thank you for sending your blessings to Manoj & Indu.',
    'cal.haldi': 'Haldi · Manoj & Indu',
    'cal.reception': 'Reception · Manoj & Indu',
    'cal.wedding': 'Wedding of Manoj & Indu · Subha Muhurtham',
    'cal.details': 'Celebrating the wedding of Manoj & Indu. Exact timings will be shared by the families.',
  };

  const TE = {
    'meta.title': 'మనోజ్ వెడ్స్ ఇందు · 21 ఫిబ్రవరి 2027',
    'meta.description': 'మనోజ్ & ఇందు వివాహ శుభలేఖ. పసుపు వేడుక, విందు, శుభ ముహూర్తం. టెక్సాస్, 18–21 ఫిబ్రవరి 2027.',
    'lang.label': 'భాష',

    'entrance.label': 'శుభలేఖ ప్రవేశం',
    'entrance.title': 'శుభలేఖ',
    'entrance.mono': 'మ <span>&amp;</span> ఇ',
    'entrance.open': 'శుభలేఖను తెరవండి',

    'hero.invoke': '॥ శ్రీ గణేశాయ నమః ॥',
    'hero.blessings': 'పెద్దల ఆశీస్సులతో, భగవంతుని కృపతో',
    'hero.lede': 'టెక్సాస్‌లో పసుపు, సంగీతం, పవిత్ర అగ్ని సాక్షిగా మూడు రోజుల పాటు జరిగే తమ కళ్యాణ వేడుకలకు మిమ్మల్ని ప్రేమతో ఆహ్వానిస్తున్నారు.',
    'hero.scroll': 'కిందకు',
    'hero.kalash': 'మామిడాకులు, కొబ్బరికాయతో ఇత్తడి కలశం',
    'hero.day': 'ఆదివారం',
    'hero.place': 'ప్రిజమ్ ఎట్ లాస్ కొలీనాస్, టెక్సాస్',

    'countdown.label': 'శుభ ముహూర్తానికి ఇంకా',
    'countdown.days': 'రోజులు',
    'countdown.hours': 'గంటలు',
    'countdown.minutes': 'నిమిషాలు',
    'countdown.seconds': 'క్షణాలు',
    'countdown.done': 'పెళ్ళి రోజు వచ్చేసింది. శుభం!',

    'name.groom': 'మనోజ్',
    'name.bride': 'ఇందు',

    'families.pre': 'ఇరు కుటుంబాల ఆశీస్సులతో',
    'families.title': 'రెండు కుటుంబాలు, ఒకే ముహూర్తం',
    'families.mantra': 'మాంగల్యం తంతునానేన',
    'groom.initial': 'మ',
    'groom.role': 'పెళ్ళికొడుకు',
    'groom.honorific': 'చి.',
    'groom.parents': '<strong>అనురాధ &amp; సాయిలు తెల్ల గొర్ల</strong><br />గార్ల కుమారుడు',
    'bride.initial': 'ఇ',
    'bride.role': 'పెళ్ళికూతురు',
    'bride.honorific': 'చి.ల.సౌ.',
    'bride.parents': '<strong>వింధ్య రాణి &amp; రఘునాథ్ రావు మీసాల</strong><br />గార్ల కుమార్తె',

    'events.title': 'వేడుకలు',
    'events.sub': 'ఫిబ్రవరిలో మూడు రోజులు. సమయాలు తేదీ దగ్గర పడ్డాక తెలియజేస్తాము.',
    'events.directions': 'దారి చూడండి',
    'events.calendar': 'క్యాలెండర్‌లో చేర్చండి',
    'events.rutz': 'రట్జ్ ఆన్ బఫెలో క్రీక్',
    'events.prism': 'ప్రిజమ్ ఎట్ లాస్ కొలీనాస్',
    'events.texas': 'టెక్సాస్',
    'events.irving': 'అర్వింగ్, టెక్సాస్',

    'haldi.num': '౧',
    'haldi.date': 'ఫిబ్రవరి · గురువారం',
    'haldi.title': 'పసుపు వేడుక',
    'haldi.desc': 'పసుపు, నవ్వులు, ఎటు చూసినా పసుపు రంగే. కాస్త రంగు అంటినా పర్వాలేదనిపించే దుస్తుల్లో రండి.',
    'reception.num': '౨',
    'reception.date': 'ఫిబ్రవరి · శుక్రవారం',
    'reception.title': 'విందు',
    'reception.desc': 'అందరికీ స్వాగతం పలుకుతూ విందు, సంగీతం, నృత్యాలతో ఒక సాయంత్రం.',
    'wedding.num': '౩',
    'wedding.date': 'ఫిబ్రవరి · ఆదివారం',
    'wedding.pre': 'శుభ ముహూర్తం',
    'wedding.title': 'కళ్యాణం',
    'wedding.desc': 'జీలకర్ర-బెల్లం, తలంబ్రాలు, పవిత్ర అగ్ని చుట్టూ ఏడడుగులు.',

    'steps.pre': 'సప్తపది',
    'steps.title': 'కలిసి ఏడడుగులు',
    'steps.sub': 'ఏడు అడుగులు, ఏడు ప్రమాణాలు, ఒకే జీవితం, అగ్ని సాక్షిగా.',
    'steps.n1': '౧', 'steps.n2': '౨', 'steps.n3': '౩', 'steps.n4': '౪', 'steps.n5': '౫', 'steps.n6': '౬', 'steps.n7': '౭',
    'steps.t1': 'మా ఇంట ఆకలి తెలియకుండా, అన్న సమృద్ధి కోసం.',
    'steps.t2': 'శరీరం, మనసు, ఆత్మల బలం కోసం.',
    'steps.t3': 'నిజాయితీగా సంపాదించి, పంచుకునే ఐశ్వర్యం కోసం.',
    'steps.t4': 'సంతోషం కోసం, ఇరు కుటుంబాల పట్ల గౌరవం కోసం.',
    'steps.t5': 'పిల్లల కోసం, రాబోయే తరాల కోసం.',
    'steps.t6': 'అన్ని ఋతువుల్లో తోడుగా, దీర్ఘాయుష్షు కోసం.',
    'steps.t7': 'జీవితాంతం తోడుగా నిలిచే స్నేహం కోసం.',

    'rsvp.pre': 'మీ రాక మాకు ఆనందం',
    'rsvp.title': 'దయచేసి తెలియజేయండి',
    'rsvp.sub': 'మీరు ఏ వేడుకలకు రాగలరో మాకు తెలియజేయండి.',
    'rsvp.name': 'పూర్తి పేరు',
    'rsvp.nameErr': 'దయచేసి మీ పేరు తెలపండి.',
    'rsvp.email': 'ఈమెయిల్',
    'rsvp.emailErr': 'దయచేసి సరైన ఈమెయిల్ ఇవ్వండి.',
    'rsvp.phone': 'ఫోన్ <em>(ఐచ్ఛికం)</em>',
    'rsvp.attending': 'మీరు వస్తున్నారా?',
    'rsvp.yes': 'సంతోషంగా వస్తాము',
    'rsvp.no': 'దూరం నుండే ఆశీస్సులు పంపుతాము',
    'rsvp.attendingErr': 'దయచేసి ఒకటి ఎంచుకోండి.',
    'rsvp.which': 'ఏ వేడుకలకు?',
    'rsvp.haldi': 'పసుపు వేడుక · ఫిబ్రవరి 18',
    'rsvp.reception': 'విందు · ఫిబ్రవరి 19',
    'rsvp.wedding': 'కళ్యాణం · ఫిబ్రవరి 21',
    'rsvp.eventsErr': 'కనీసం ఒక వేడుకను ఎంచుకోండి.',
    'rsvp.guests': 'మీతో కలిపి అతిథుల సంఖ్య',
    'rsvp.fewer': 'అతిథులను తగ్గించండి',
    'rsvp.more': 'అతిథులను పెంచండి',
    'rsvp.message': 'వధూవరులకు మీ ఆశీస్సులు <em>(ఐచ్ఛికం)</em>',
    'rsvp.error': 'మీ సమాధానం పంపలేకపోయాము. మీ ఇంటర్నెట్ కనెక్షన్ చూసుకుని మళ్ళీ ప్రయత్నించండి.',
    'rsvp.send': 'నా సమాధానం పంపండి',
    'rsvp.sending': 'పంపుతున్నాము',
    'rsvp.doneTitle': 'ధన్యవాదాలు!',
    'rsvp.doneTitleName': 'ధన్యవాదాలు, {name}!',
    'rsvp.doneText': 'మీ సమాధానం ఇరు కుటుంబాలకు చేరింది. మీతో కలిసి వేడుక చేసుకోవడానికి ఎదురుచూస్తున్నాము.',
    'rsvp.doneAttending': 'మీ సమాధానం ఇరు కుటుంబాలకు చేరింది. ఫిబ్రవరిలో మీతో కలిసి వేడుక చేసుకోవడానికి ఎదురుచూస్తున్నాము.',
    'rsvp.doneDeclined': 'మీరు రాలేకపోవడం మాకు లోటే. మనోజ్ & ఇందులకు మీ ఆశీస్సులు పంపినందుకు ధన్యవాదాలు.',

    'closing.thanks': 'మీ ప్రేమకు, ఆశీస్సులకు కృతజ్ఞతలతో,',
    'closing.see': 'కలుద్దాం <span>21 · 02 · 2027</span>',
    'closing.from': 'తెల్ల గొర్ల &amp; మీసాల కుటుంబాలు',
    'closing.invite': 'తామెల్లరూ సకుటుంబ సపరివార సమేతంగా విచ్చేసి, వధూవరులను ఆశీర్వదించవలసిందిగా కోరుచున్నాము.',
    'closing.shubham': '॥ శుభం ॥',

    'cal.haldi': 'పసుపు వేడుక · మనోజ్ & ఇందు',
    'cal.reception': 'విందు · మనోజ్ & ఇందు',
    'cal.wedding': 'మనోజ్ & ఇందుల కళ్యాణం · శుభ ముహూర్తం',
    'cal.details': 'మనోజ్ & ఇందుల వివాహ వేడుక. ఖచ్చితమైన సమయాలను ఇరు కుటుంబాలు తెలియజేస్తాయి.',

    'thanks.metaTitle': 'ధన్యవాదాలు · మనోజ్ వెడ్స్ ఇందు',
    'thanks.title': 'ధన్యవాదాలు <span>మీ సమాధానానికి</span>',
    'thanks.text': 'మీ సమాధానం తెల్ల గొర్ల & మీసాల కుటుంబాలకు చేరింది.',
    'thanks.back': 'శుభలేఖకు తిరిగి వెళ్ళండి',
  };

  const STRINGS = { en: EN, te: TE };
  const params = new WeakMap();
  const listeners = [];
  let lang = 'en';

  const attrPairs = (el) => el.dataset.i18nAttr.split(';').map((p) => p.split(':'));
  const each = (selector, fn) => document.querySelectorAll(selector).forEach(fn);

  // The markup is the source of the English copy: remember it before translating.
  each('[data-i18n]', (el) => { EN[el.dataset.i18n] ??= el.textContent; });
  each('[data-i18n-html]', (el) => { EN[el.dataset.i18nHtml] ??= el.innerHTML; });
  each('[data-i18n-attr]', (el) => attrPairs(el).forEach(([attr, key]) => { EN[key] ??= el.getAttribute(attr); }));

  function t(key, values = {}) {
    const text = STRINGS[lang][key] ?? EN[key] ?? key;
    return text.replace(/\{(\w+)\}/g, (m, name) => values[name] ?? m);
  }

  function renderText(el) {
    el.textContent = t(el.dataset.i18n, params.get(el));
  }

  // Point an element at a different string; it keeps following the language.
  function set(el, key, values) {
    el.dataset.i18n = key;
    params.set(el, values);
    renderText(el);
  }

  function render() {
    root.lang = lang;
    each('[data-i18n]', renderText);
    each('[data-i18n-html]', (el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    each('[data-i18n-attr]', (el) => attrPairs(el).forEach(([attr, key]) => el.setAttribute(attr, t(key))));
    each('[data-lang]', (b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    listeners.forEach((fn) => fn(lang));
  }

  function setLang(next) {
    if (!STRINGS[next] || next === lang) return;
    lang = next;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) {}
    render();
  }

  // Run now and again whenever the language changes.
  function onChange(fn) {
    listeners.push(fn);
    fn(lang);
  }

  each('[data-lang]', (b) => b.addEventListener('click', () => setLang(b.dataset.lang)));

  try {
    if (localStorage.getItem(STORAGE_KEY) === 'te') lang = 'te';
  } catch (_) {}
  render();
  root.classList.remove('i18n-pending');

  return { t, set, onChange };
})();
