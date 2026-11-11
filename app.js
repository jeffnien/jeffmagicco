const catalog = [
  { name: '近距離巡演', type: 'close', minutes: 30, max: 60, stage: false, base: 8000, occasions: ['私人派對', '婚禮'] },
  { name: '桌邊互動演出', type: 'close', minutes: 60, max: 120, stage: false, base: 14000, occasions: ['婚禮', '企業活動'] },
  { name: '全場互動秀', type: 'interactive', minutes: 25, max: 200, stage: false, base: 16000, occasions: ['企業活動', '校園活動', '私人派對'] },
  { name: '主題舞台秀', type: 'stage', minutes: 35, max: 500, stage: true, base: 22000, occasions: ['企業活動', '校園活動', '婚禮'] },
  { name: '大型舞台演出', type: 'stage', minutes: 45, max: 1000, stage: true, base: 38000, occasions: ['企業活動', '校園活動'] },
];
const money = value => 'NT$' + value.toLocaleString('zh-TW');
const price = (item, people) => item.base + (people > 100 ? 3000 : 0);
const range = subtotal => Math.round(subtotal * 1.15 / 100) * 100;
const fits = (item, data) => item.max >= data.people && (!item.stage || data.stage === 'yes');
const matchesType = (item, data) => data.type === 'all' || item.type === data.type;
const form = document.querySelector('#quote');
const result = document.querySelector('#result');
const choices = document.querySelector('#choices');
const heading = '<span class="eyebrow">初步估價</span>';
document.querySelector('#price-list').innerHTML = catalog.map(item =>
  `<tr><td>${item.name}</td><td>${item.minutes} 分鐘</td><td>${item.max} 人</td><td>${item.stage ? '需要' : '可無舞台'}</td><td>${money(item.base)}</td></tr>`
).join('');

function readForm() {
  const fields = new FormData(form);
  return {
    occasion: fields.get('occasion'),
    budget: Number(fields.get('budget')),
    people: Number(fields.get('people')),
    stage: fields.get('stage'),
    type: fields.get('type'),
    mode: fields.get('mode'),
  };
}
function renderChoices(data) {
  const selected = new Set([...choices.querySelectorAll('input:checked')].map(input => Number(input.value)));
  const options = catalog.map((item, index) => {
    if (!fits(item, data) || !matchesType(item, data)) return '';
    return `<label class="choice"><input name="item" type="checkbox" value="${index}" ${selected.has(index) ? 'checked' : ''}><span>${item.name} · ${item.minutes} 分鐘 · ${money(price(item, data.people))}</span></label>`;
  }).join('');
  choices.innerHTML = options || '<p class="muted">目前條件沒有適用的示範項目。</p>';
}
function quote(items, data) {
  const subtotal = items.reduce((sum, item) => sum + price(item, data.people), 0);
  const maximum = range(subtotal);
  const budgetNote = subtotal > data.budget
    ? `起價比預算多 ${money(subtotal - data.budget)}。`
    : maximum > data.budget
      ? `估價上限比預算多 ${money(maximum - data.budget)}。`
      : '估價區間在預算內。';
  const breakdown = items.map(item => `<li>${item.name} · ${item.minutes} 分鐘 · ${money(price(item, data.people))}</li>`).join('');
  return `<article><h3>${items.length === 1 ? items[0].name : '自選組合'}</h3><p class="total">${money(subtotal)} – ${money(maximum)}</p><ul>${breakdown}</ul><p>${budgetNote}</p></article>`;
}
form.addEventListener('change', event => {
  const data = readForm();
  document.querySelector('#items').hidden = data.mode !== 'custom';
  if (event.target.name !== 'item') renderChoices(data);
  result.innerHTML = heading + '<h3>條件已更新</h3><p>按「查看估價」取得最新結果。</p>';
});
form.addEventListener('submit', event => {
  event.preventDefault();
  const data = readForm();
  const eligible = catalog.filter(item => fits(item, data) && matchesType(item, data));
  const footnote = '<p class="muted">示範估價。交通、場地與額外設備費另議。</p>';
  if (!eligible.length) {
    result.innerHTML = heading + '<h3>目前沒有符合的項目</h3><p>可調整表演類型，或確認現場舞台條件後再試算。</p>';
    return;
  }
  if (data.mode === 'custom') {
    const selected = new FormData(form).getAll('item').map(index => catalog[Number(index)]).filter(item => eligible.includes(item));
    result.innerHTML = heading + (selected.length ? quote(selected, data) + footnote : '<h3>請勾選表演項目</h3><p>可選擇一項或多項後再試算。</p>');
    return;
  }
  const affordable = eligible.filter(item => price(item, data.people) <= data.budget);
  const recommended = affordable.sort((first, second) => {
    const fullRange = item => Number(range(price(item, data.people)) <= data.budget);
    const occasion = item => Number(item.occasions.includes(data.occasion));
    return fullRange(second) - fullRange(first) || occasion(second) - occasion(first) || first.base - second.base;
  }).slice(0, 2);
  if (!recommended.length) {
    const cheapest = eligible.reduce((first, second) => first.base <= second.base ? first : second);
    result.innerHTML = heading + '<p>目前沒有符合預算的方案。以下是符合場地及人數條件的最低起價。</p>' + quote([cheapest], data) + footnote;
    return;
  }
  result.innerHTML = heading + '<p>依預算、場合、舞台、人數及表演類型推薦。</p>' + recommended.map(item => quote([item], data)).join('') + footnote;
});
renderChoices(readForm());
