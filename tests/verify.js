// Verifikasi mandiri TOKEN! — jalankan: NODE_PATH=~/workspace/tagihkandulu/node_modules node tests/verify.js
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

const html = fs.readFileSync(path.join(__dirname, '..', 'src', 'index.html'), 'utf8');
let pass = 0, fail = 0;
function check(name, cond, extra = '') {
  if (cond) { pass++; console.log('PASS', name); }
  else { fail++; console.log('FAIL', name, extra); }
}
function load() {
  const errors = [];
  const dom = new JSDOM(html, { runScripts: 'dangerously', url: 'https://localhost/', pretendToBeVisual: true,
    beforeParse(window) {
      window.matchMedia = window.matchMedia || (q => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {} }));
      window.scrollTo = window.scrollTo || (() => {});
    } });
  dom.window.addEventListener('error', e => errors.push(String(e.message)));
  return { dom, doc: dom.window.document, errors };
}
const num = s => parseFloat(String(s).replace(/[^\d,.-]/g, '').replace(/\./g, '').replace(',', '.'));

// Run 1: default Keluarga
(async () => {
  const { doc, errors } = load();
  const t = doc.body.textContent;
  check('judul TOKEN!', t.includes('TOKEN!'));
  check('tarif 1300 tampil 1.444,70', t.includes('1.444,70'));
  check('default kWh/hari 18,28', doc.getElementById('lcdKwhDay').textContent.includes('18,28'), doc.getElementById('lcdKwhDay').textContent);
  check('default biaya/bulan 871.501', doc.getElementById('lcdCostMonth').textContent.includes('871.501'), doc.getElementById('lcdCostMonth').textContent);
  check('token 100rb = 62,93 kWh', doc.getElementById('tokKwh').textContent.includes('62,93'), doc.getElementById('tokKwh').textContent);
  check('token 100rb ~3,4 hari', /3[,.]4/.test(doc.getElementById('tokDays').textContent), doc.getElementById('tokDays').textContent);
  check('ranking ada isi', doc.getElementById('rankList').children.length >= 3);
  check('insight terisi', doc.getElementById('insight').textContent.trim().length > 10);
  check('MCB badge terisi', doc.getElementById('mcbBadge').textContent.trim().length > 0);
  check('disclaimer bukan PLN', /bukan aplikasi resmi PLN/i.test(t));
  const vis = doc.body.cloneNode(true);
  vis.querySelectorAll('script,style').forEach(n => n.remove());
  check('tidak ada NaN/Infinity tampil', !/NaN|Infinity/.test(vis.textContent));
  check('tidak ada lorem', !/lorem/i.test(t));
  check('0 error window', errors.length === 0, errors.join(';'));

  // ganti golongan 450 subsidi -> biaya turun drastis
  const golBtns = [...doc.querySelectorAll('#golGrid button, #golGrid [role=button]')];
  const b450 = golBtns.find(b => b.textContent.includes('450'));
  check('tombol golongan 450 ada', !!b450);
  if (b450) {
    b450.click();
    const cost = num(doc.getElementById('lcdCostMonth').textContent);
    // 18,28*30*415*1,1 = 250.295
    check('450 subsidi biaya ~250.295', Math.abs(cost - 250295) < 2000, String(cost));
  }

  // preset Anak Kos
  const presetBtns = [...doc.querySelectorAll('#presetRow button')];
  const kos = presetBtns.find(b => /Anak Kos/i.test(b.textContent));
  check('preset Anak Kos ada', !!kos);
  if (kos) {
    kos.click();
    const kwh = num(doc.getElementById('lcdKwhDay').textContent);
    check('kos kWh/hari lebih kecil dari keluarga', kwh > 0 && kwh < 18.28, String(kwh));
  }

  // reset mengembalikan preset aktif (kos) ke awal; lalu preset Keluarga = 18,28
  doc.getElementById('resetBtn').click();
  await new Promise(r => setTimeout(r, 1500)); // animasi count-up LCD
  check('reset tidak error, kWh valid', num(doc.getElementById('lcdKwhDay').textContent) > 0, doc.getElementById('lcdKwhDay').textContent);
  const kel = [...doc.querySelectorAll('#presetRow button')].find(b => /Keluarga/i.test(b.textContent));
  if (kel) kel.click();
  check('preset Keluarga kembali 18,28', doc.getElementById('lcdKwhDay').textContent.includes('18,28'), doc.getElementById('lcdKwhDay').textContent);

  // nominal custom 75.000
  const cn = doc.getElementById('customNominal');
  cn.value = '75000';
  cn.dispatchEvent(new doc.defaultView.Event('input', { bubbles: true }));
  cn.dispatchEvent(new doc.defaultView.Event('change', { bubbles: true }));
  const tokKwh = num(doc.getElementById('tokKwh').textContent);
  check('custom 75rb ~47,20 kWh', Math.abs(tokKwh - 47.20) < 0.6, String(tokKwh));

  // toggle hemat pertama yang enabled
  const toggles = [...doc.querySelectorAll('#hematList input[type=checkbox]:not(:disabled), #hematList button:not(:disabled)')];
  check('toggle hemat tersedia', toggles.length > 0);
  if (toggles.length) {
    const before = doc.getElementById('hematSave').textContent;
    toggles[0].click();
    check('hemat berubah setelah toggle', doc.getElementById('hematSave').textContent !== before,
      before + ' -> ' + doc.getElementById('hematSave').textContent);
  }
})().then(() => {

// Run 2: stabilitas muat ulang
{
  const { doc, errors } = load();
  check('run2 default sama', doc.getElementById('lcdKwhDay').textContent.includes('18,28'));
  check('run2 0 error', errors.length === 0, errors.join(';'));
}

console.log(`\n${pass}/${pass + fail} hijau`);
process.exit(fail ? 1 : 0);
});
