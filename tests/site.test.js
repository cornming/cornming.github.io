// 用法：node tests/site.test.js
// 檢查統計前端計算工具函式與 _data/ 作品清單、封面圖片參照的一致性。
const fs = require('fs');
const path = require('path');
const assert = require('assert');
const { execFileSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const statsHelpers = require(path.join(root, 'assets/js/stats.js'));

let passed = 0;
function ok(name, fn) {
  fn();
  passed++;
  console.log('✓', name);
}

ok('stats helper: niceMax 刻度永遠是 4 的倍數或 1/2/5×10^k', () => {
  assert.strictEqual(statsHelpers.niceMax(0), 4);
  assert.strictEqual(statsHelpers.niceMax(NaN), 4);
  assert.strictEqual(statsHelpers.niceMax(13), 16);
  assert.strictEqual(statsHelpers.niceMax(20), 20);
  assert.strictEqual(statsHelpers.niceMax(21), 50);
  assert.strictEqual(statsHelpers.niceMax(195), 200);
  assert.strictEqual(statsHelpers.niceMax(499), 500);
  assert.strictEqual(statsHelpers.niceMax(501), 1000);
});

ok('stats helper: appFromHash 安全比對已知代號且不受原型鏈影響', () => {
  assert.strictEqual(statsHelpers.appFromHash('#night-yoga'), 'night-yoga');
  assert.strictEqual(statsHelpers.appFromHash('#slowjog-android'), 'slowjog-android');
  assert.strictEqual(statsHelpers.appFromHash('#unknown'), null);
  assert.strictEqual(statsHelpers.appFromHash('#toString'), null);
  assert.strictEqual(statsHelpers.appFromHash('#constructor'), null);
});

ok('stats helper: lastDays 依台北時區由舊到新產生不重複日期', () => {
  // 2026-11-14T00:10:00Z = 台北 2026-11-14 08:10
  const days = statsHelpers.lastDays(3, Date.parse('2026-11-14T00:10:00Z'));
  assert.deepStrictEqual(days, ['2026-11-12', '2026-11-13', '2026-11-14']);
});

ok('stats helper: numOrZero / sum / pct 排除無效值與負數', () => {
  assert.strictEqual(statsHelpers.numOrZero(-5), 0);
  assert.strictEqual(statsHelpers.numOrZero(NaN), 0);
  assert.strictEqual(statsHelpers.numOrZero('42'), 42);
  assert.strictEqual(statsHelpers.sum([10, -2, '5', null]), 15);
  assert.strictEqual(statsHelpers.pct(5, 0), 0);
  assert.strictEqual(statsHelpers.pct(1, 3), 33);
});

ok('site.js 語法可解析', () => {
  const vm = require('vm');
  new vm.Script(fs.readFileSync(path.join(root, 'assets/js/site.js'), 'utf8'));
});

ok('YAML 資料與作品封面圖檔一致且分類鍵存在', () => {
  const rawJson = execFileSync(
    'ruby',
    [
      '-ryaml',
      '-rjson',
      '-e',
      'puts JSON.generate({categories: YAML.load_file("_data/categories.yml"), projects: YAML.load_file("_data/projects.yml"), more: YAML.load_file("_data/more_projects.yml")})'
    ],
    { cwd: root, encoding: 'utf8' }
  );
  const data = JSON.parse(rawJson);
  const catKeys = new Set(data.categories.map((c) => c.key));
  assert.ok(catKeys.size > 0, 'categories.yml 不可為空');

  for (const p of data.projects) {
    assert.ok(p.name && typeof p.name === 'string', '每個作品必須有 name');
    assert.ok(p.summary && typeof p.summary === 'string', `${p.name} 必須有 summary`);
    assert.ok(Array.isArray(p.categories) && p.categories.length > 0, `${p.name} 必須有 categories`);
    for (const c of p.categories) {
      assert.ok(catKeys.has(c), `${p.name} 使用了未定義的分類 ${c}`);
    }
    if (p.image) {
      const imgPath = path.join(root, p.image.replace(/^\//, ''));
      assert.ok(fs.existsSync(imgPath), `找不到封面圖片：${p.image}`);
    }
    if (p.links) {
      for (const l of p.links) {
        assert.ok(l.label && l.url, `${p.name} 連結缺欄位`);
      }
    }
  }
  for (const m of data.more) {
    assert.ok(m.name && m.summary, 'more_projects 每筆都要有 name 與 summary');
  }

  const names = data.projects.map((p) => p.name);
  const dup = names.filter((n, i) => names.indexOf(n) !== i);
  assert.deepStrictEqual(dup, [], `作品名稱重複：${dup.join('、')}`);

  for (const p of data.projects) {
    for (const l of p.links || []) {
      assert.ok(/^(https:\/\/|\/)/.test(l.url), `${p.name} 的連結「${l.label}」要用 https:// 或站內 / 開頭：${l.url}`);
    }
  }

  // 封面圖資料夾裡不該留著沒有作品在用的圖（換圖或刪作品時容易忘記清）
  const imgDir = path.join(root, 'assets/img/projects');
  const used = new Set(data.projects.filter((p) => p.image).map((p) => path.basename(p.image)));
  const orphans = fs.readdirSync(imgDir).filter((f) => !f.startsWith('.') && !used.has(f));
  assert.deepStrictEqual(orphans, [], `沒有作品使用的封面圖：${orphans.join('、')}`);
});

ok('開新分頁的連結都有 rel="noopener noreferrer"', () => {
  const dirs = ['_includes', '_layouts', '.', 'stats', 'blog', 'support'];
  const files = dirs.flatMap((d) =>
    fs.readdirSync(path.join(root, d)).filter((f) => f.endsWith('.html')).map((f) => path.join(d, f))
  );
  for (const f of files) {
    const html = fs.readFileSync(path.join(root, f), 'utf8');
    for (const tag of html.match(/<a\b[^>]*target="_blank"[^>]*>/g) || []) {
      const rel = (tag.match(/rel="([^"]*)"/) || [])[1] || '';
      const words = rel.split(/\s+/);
      assert.ok(words.includes('noopener') && words.includes('noreferrer'), `${f} 的 ${tag} 缺 rel="noopener noreferrer"`);
    }
  }
});

ok('Ko-fi 帳號只含網址允許的字元', () => {
  const kofi = execFileSync('ruby', ['-ryaml', '-e', 'print YAML.load_file("_config.yml")["kofi"].to_s'], { cwd: root, encoding: 'utf8' });
  assert.ok(kofi === '' || /^[A-Za-z0-9_]+$/.test(kofi), `_config.yml 的 kofi 只填帳號名稱，不要整個網址：${kofi}`);
});

ok('Portaly 網址留空或是 https:// 開頭', () => {
  const url = execFileSync('ruby', ['-ryaml', '-e', 'print YAML.load_file("_config.yml")["portaly_url"].to_s'], { cwd: root, encoding: 'utf8' });
  assert.ok(url === '' || /^https:\/\/[^\s"<>]+$/.test(url), `_config.yml 的 portaly_url 要是 https:// 開頭的完整網址：${url}`);
});

ok('支持者感謝牆 _data/supporters.yml 格式正確', () => {
  const rawJson = execFileSync(
    'ruby',
    ['-ryaml', '-rjson', '-e', 'puts JSON.generate(YAML.load_file("_data/supporters.yml"))'],
    { cwd: root, encoding: 'utf8' }
  );
  const supporters = JSON.parse(rawJson);
  assert.ok(Array.isArray(supporters), '_data/supporters.yml 必須是陣列');
  for (const s of supporters) {
    assert.ok(s && typeof s === 'object' && !Array.isArray(s), '每筆支持者資料必須是物件');
    assert.ok(typeof s.name === 'string' && s.name.trim() !== '', '每筆支持者資料必須有非空的 name');
    if (s.coffees !== undefined && s.coffees !== null) {
      assert.ok(Number.isInteger(s.coffees) && s.coffees > 0, `${s.name} 的 coffees 必須是正整數`);
    }
    if (s.url !== undefined && s.url !== null && s.url !== '') {
      assert.ok(typeof s.url === 'string' && /^https:\/\/[^\s"<>]+$/.test(s.url), `${s.name} 的 url 必須是 https:// 開頭的網址：${s.url}`);
    }
  }
});

console.log('\n全部 ' + passed + ' 項通過');
