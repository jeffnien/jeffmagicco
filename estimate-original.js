const catalog = [{"name":"沿桌演出","type":"close","minutes":"20～30","min":20,"max":null,"stage":false,"audio":false,"low":8000,"high":10000,"occasions":["飯店與餐飲活動","私人派對"],"priority":0},{"name":"舞台互動秀","type":"interactive","minutes":"15～30","min":20,"max":null,"stage":false,"audio":true,"low":10000,"high":18000,"occasions":[],"priority":0},{"name":"主題舞台秀","type":"stage","minutes":"15～30","min":20,"max":null,"stage":true,"audio":true,"low":10000,"high":18000,"occasions":[],"priority":0},{"name":"大型舞台演出","type":"stage","minutes":"20～30","min":1,"max":1000,"stage":true,"large":true,"audio":true,"low":15000,"high":20000,"occasions":["企業活動","婚禮","校園活動","飯店與餐飲活動","公開與公益活動","交流活動"],"exclude":["員工家庭日","餐廳駐點","迎賓接待","VIP 貴賓接待"],"priority":0},{"name":"歡樂氣球秀","type":"balloon","minutes":"20～40","min":1,"max":null,"stage":false,"audio":true,"low":10000,"high":15000,"occasions":[],"priority":0},{"name":"魔幻氣球秀","type":"mixed","minutes":"20～40","min":1,"max":null,"stage":false,"audio":true,"low":10000,"high":18000,"occasions":[],"priority":0},{"name":"造型氣球","type":"balloonStation","minutes":"30～60","min":1,"max":null,"stage":false,"audio":false,"low":6000,"high":10000,"occasions":[],"priority":0}];
const durationPrices = {"10":[[6000,8000],[8000,10000],[8000,10000],[15000,20000],[6000,8000],[8000,10000],[4000,6000]],"20":[[8000,10000],[10000,15000],[10000,15000],[15000,20000],[10000,15000],[8000,10000],[6000,8000]],"30":[[8000,10000],[10000,15000],[10000,15000],[15000,20000],[10000,15000],[10000,15000],[8000,10000]],"40":[[8000,10000],[15000,18000],[15000,18000],[20000,25000],[10000,15000],[15000,18000],[8000,10000]],"50":[[8000,10000],[15000,18000],[15000,18000],[20000,30000],[15000,18000],[15000,18000],[8000,10000]],"60":[[8000,10000],[15000,18000],[15000,18000],[20000,30000],[15000,18000],[15000,18000],[8000,10000]]};
const defaultPrices = catalog.map(item=>[item.low,item.high]);
const descriptions = {"沿桌演出":"魔術師走入賓客桌邊或聚會人群，以撲克牌、硬幣與生活小物帶來近距離魔術。適合餐敘暖場、VIP 接待與私人派對。","主題舞台秀":"以舞台編排與音樂節奏呈現具故事感的魔術，從經典手法到幻術效果逐步展開。適合企業晚宴、婚宴主秀、品牌發表與開幕典禮。","大型舞台演出":"為中大型活動規劃的舞台秀，結合大型幻術道具、聲光節奏與視覺效果。適合大型企業年會、藝術節慶與企業活動。","歡樂氣球秀":"隨音樂現場創作造型氣球，搭配肢體互動與大型氣球作品，適合親子家庭與不同年齡層的觀眾。","魔幻氣球秀":"融合視覺魔術與造型氣球，結合魔術橋段和氣球互動。適合家庭日、校園慶典及多元年齡層的活動。","造型氣球":"在現場定點製作動物、花束、皇冠等造型氣球，讓賓客近距離參與並帶走作品。適合園遊會、商場活動與婚宴迎賓。","舞台互動秀":"結合舞台視覺魔術與觀眾參與橋段，邀請嘉賓共同完成魔術，帶動現場氣氛。適合尾牙春酒、謝師宴與企業活動。"};
const money = value => 'NT$' + value.toLocaleString('zh-TW');
const price = item => item.low;
const maxPrice = items => items.reduce((sum,item) => sum + item.high,0);
const form = document.querySelector('#quote');
const result = document.querySelector('#result');
const choices = document.querySelector('#choices');
const occasionGroups = {
  "企業活動": [
    "尾牙",
    "春酒",
    "公司晚宴",
    "週年慶",
    "開幕典禮",
    "產品發表會",
    "品牌活動",
    "員工家庭日",
    "企業園遊會"
  ],
  "婚禮": [
    "婚宴",
    "婚禮派對"
  ],
  "私人派對": [
    "生日派對",
    "家庭聚會",
    "朋友聚會",
    "私人宴會"
  ],
  "校園活動": [
    "校慶",
    "迎新晚會",
    "畢業典禮",
    "營隊晚會",
    "社團課程",
    "魔術體驗課",
    "親子工作坊",
    "特殊教育活動"
  ],
  "飯店與餐飲活動": [
    "除夕晚宴",
    "節慶晚宴",
    "餐廳駐點",
    "迎賓接待",
    "VIP 貴賓接待"
  ],
  "公開與公益活動": [
    "燈會",
    "藝術節",
    "商場中庭活動",
    "慈善晚會",
    "公益巡演",
    "節慶市集",
    "社區活動",
    "百貨商場巡迴互動"
  ],
  "交流活動": [
    "謝師宴",
    "國際交流晚會",
    "外賓接待"
  ],
  "其他場合": [
    "其他／尚未確定"
  ]
};
const heading = '<span class="eyebrow">參考價格</span>';
const booking = '<p>先複製方案，再到 LINE 貼上內容，確認檔期、正式報價與訂金安排。</p><p class="quote-booking"><a class="button" href="https://line.me/R/ti/p/@437nleof" target="_blank" rel="noopener">到 LINE 詢問檔期</a></p>';
const footnote = '<p class="muted">以上為未稅參考費用。交通、設備需求與正式報價，請透過 LINE 確認。氣球服務的人數無固定上限，實際服務量與安排仍需依時長及現場確認。</p>';
function readForm() {
  const fields = new FormData(form);
  const prices = durationPrices[fields.get('duration')] || defaultPrices;
  catalog.forEach((item, index) => {
    [item.low, item.high] = prices[index];
  });
  return {
    occasion: (form.elements.occasionCategory.value === '其他場合' || fields.get('occasion') === '其他')
      ? String(fields.get('occasionCustom') || '').trim() || '其他（具體場合待補充）'
      : fields.get('occasion'),
    city: fields.get('city') || '尚未確定',
    eventDate: fields.get('eventDate') || '待確認',
    eventPeriod: fields.get('eventPeriod'),
    eventTime: fields.get('eventPeriod') === '指定時間' ? fields.get('eventTime') || '待確認' : '',
    duration: fields.get('duration'),
    durationLabel: form.elements.duration.selectedOptions[0].textContent,
    microphone: fields.get('microphone'),
    music: fields.get('music'),
    occasionGroup: form.elements.occasionCategory.value,
    layout: fields.get('layout'),
    budget: ['none', 'above'].includes(fields.get('budget')) ? Infinity : Number(fields.get('budget')),
    budgetSelected: fields.get('budget') !== '' && fields.get('budget') !== null,
    budgetLabel: form.elements.budget.selectedOptions[0].textContent,
    people: form.elements.people.valueAsNumber,
    stage: fields.get('stage'),
    audio: fields.get('audio'),
    type: fields.get('type'),
    mode: fields.get('mode'),
  };
}
function restrictions(item, data) {
  const reasons = [];
  if (data.people < item.min) reasons.push('適合 ' + item.min + ' 人以上');
  if (item.max !== null && item.max < data.people) reasons.push('人數上限 ' + item.max + ' 人');
  if (item.stage && data.stage === 'no') reasons.push('需要舞台');
  if (item.large && data.stage === 'yes') reasons.push('需要大型舞台');

  if (data.layout === 'roaming' && item.audio) reasons.push('需要集中觀賞區');
  if (data.layout === 'classroom' && item.stage) reasons.push('不適合目前的小團體配置');
  if (item.occasions.length && !item.occasions.includes(data.occasionGroup)) reasons.push('不適用於目前活動類別');
  if (item.exclude?.includes(data.occasion)) reasons.push('不適用於' + data.occasion);
  return reasons;
}
function notice(messages) {
  if (!messages.length) return '';
  return '<div class="restriction-notice"><strong>活動條件提醒</strong><p>' + messages.join('</p><p>') + '</p></div>';
}
function budgetMessage(items, data) {
  const low = items.reduce((sum, item) => sum + price(item, data.people), 0);
  const high = maxPrice(items);
  if (low > data.budget) return '起價超出預算 ' + money(low - data.budget) + '。';
  if (high > data.budget) return '此方案可在所選預算內討論安排，完整參考區間為 ' + money(low) + '～' + money(high) + '，實際費用請透過 LINE 確認。';
  return '';
}
function renderChoices(data) {
  if (['慈善晚會', '公益巡演'].includes(data.occasion)) {
    choices.innerHTML = '<p class="muted">公益活動請透過 LINE 洽談方案與價格。</p>';
    return;
  }
  const selected = new Set([...choices.querySelectorAll('input:checked')].map(input => input.value));
  if (!data.budgetSelected || !data.duration) {
    choices.innerHTML = '<p class="muted">請先選擇預計預算與演出時長，再選自選項目。</p>';
    return;
  }
  choices.innerHTML = catalog.map((item, index) => {
    const reasons = restrictions(item, data);
    return `<label class="choice"><input name="item" type="checkbox" value="${index}" ${selected.has(String(index)) ? 'checked' : ''}><span>${item.name} · 建議時長 ${item.minutes} 分鐘 · ${money(item.low)}～${money(item.high)}${reasons.length ? '<small class="muted">（' + reasons.join('、') + '）</small>' : ''}</span></label>`;
  }).join('');
}
function chooseBest(pool, data) {
  const inRange = pool.filter(item => item.high <= data.budget);
  const inBase = pool.filter(item => price(item, data.people) <= data.budget);
  const candidates = inRange.length ? inRange : inBase;
  if (!candidates.length) return [...pool].sort((a, b) => price(a, data.people) - price(b, data.people))[0];
  return [...candidates].sort((a, b) => {
    const stagePreference = item => Number(data.layout === 'stage' && item.type === 'stage');
    const occasion = item => Number((item.occasions.length === 0 || item.occasions.includes(data.occasionGroup)));
    return (b.priority||0)-(a.priority||0) || stagePreference(b) - stagePreference(a) || occasion(b) - occasion(a) || b.high - a.high || b.low - a.low;
  })[0];
}
function equipmentQuestions(data) {
  const questions = [];
  if (data.microphone === '尚未確認') questions.push('請協助確認可提供的麥克風形式，是否有無線頭戴式／耳掛式麥克風。');
  if (data.music === '尚未確認') questions.push('請協助確認音樂播放方式，例如 3.5 mm、藍牙或音控協助播放。');
  if (data.audio === 'no' || data.microphone === '現場無設備，需協調支援' || data.music === '無法播放，需協調支援') {
    questions.push('需要討論設備支援安排與另計費用。');
  }
  return questions.length ? ['設備待確認事項：', ...questions] : [];
}
function bookingDetails(data) {
  return [
    '',
    '活動日期：' + data.eventDate,
    '演出時段：' + data.eventPeriod + (data.eventTime ? ' ' + data.eventTime : ''),
    '活動場合：' + data.occasion,
    '活動地點：' + data.city + '（場地名稱與詳細地址待補充）',
    '觀眾人數：' + data.people + ' 人',
    '',
    '希望演出時長：' + data.durationLabel,
    '預計演出預算（未稅）：' + data.budgetLabel,
    '現場配置：' + form.elements.layout.selectedOptions[0].textContent,
    '舞台：' + ({yes:'一般舞台',large:'大型舞台',no:'無',unknown:'尚未確認'})[data.stage],
    '',
    '音響及麥克風：' + ({yes:'現場可提供',no:'需協調演出方支援（費用另計）',unknown:'尚未確認'})[data.audio],
    '麥克風形式：' + data.microphone,
    '音樂播放方式：' + data.music,
    ...equipmentQuestions(data),
  ];
}
function quote(items, data) {
  const low = items.reduce((sum, item) => sum + price(item, data.people), 0);
  const high = maxPrice(items);
  const stageNote = data.stage === 'unknown' && items.some(item => item.stage)
    ? '<p class="muted">此方案需要' + (items.some(item => item.large) ? '大型舞台' : '舞台') + '，請於後續洽談時確認場地安排。</p>'
    : '';
  const pricingBasis = durationPrices[data.duration]
    ? '計價依據：指定時長 ' + data.durationLabel
    : '計價依據：方案建議時長與參考費用';
  const equipmentNote = data.audio === 'no'
    ? '<p class="muted">現場無設備，可提前協調我方自備支援，費用另計。此參考區間尚未包含設備支援費。</p>'
    : data.audio === 'unknown'
      ? '<p class="muted">場地設備尚未確認，請於後續洽談時確認音響及麥克風安排。</p>'
      : '';
  const equipmentDetails = [];
  if (data.microphone === '現場無設備，需協調支援' && data.audio === 'yes') {
    equipmentDetails.push('設備選項顯示可提供音響麥克風，但麥克風形式選擇了需協調支援，請於 LINE 確認。');
  }
  if (data.music === '無法播放，需協調支援') {
    equipmentDetails.push('現場音樂播放需協調支援，相關設備與費用請於 LINE 確認。');
  }
  const detailsNote = equipmentDetails.map(text => '<p class="muted">' + text + '</p>').join('');
  const travelNote = data.city !== '尚未確定' && !['臺北市', '新北市'].includes(data.city)
    ? '<p class="muted">活動地點在雙北以外，車馬費另議，尚未計入以下參考費用。</p>'
    : '';
  const summary = [
    '您好，我想詢問演出檔期與正式報價。',
    '詢問方案：' + items.map(item => item.name).join('、'),
    ...bookingDetails(data),
    '',
    '網站參考費用（未稅）：' + money(low) + '～' + money(high),
    '實際演出內容、場地設備及正式報價，請協助確認，謝謝！',
  ].join('\n');
  return `<article><h3>${items.length === 1 ? items[0].name : '自選組合'}</h3><div class="scheme-description">${items.map(item => '<p>' + descriptions[item.name] + '</p>').join('')}</div><p class="total">${money(low)} – ${money(high)}</p><p class="muted">${pricingBasis}（未稅）</p>${stageNote}${equipmentNote}${detailsNote}${travelNote}${data.duration === 'discuss' ? '<p class="muted">演出時長另行討論，目前先以方案建議時長提供參考價格。</p>' : data.duration !== 'default' ? '<p class="muted">你希望的演出時長為' + data.durationLabel + '，參考價格依指定時長費用標準試算，實際安排請於 LINE 確認。</p>' : ''}<ul>${items.map(item => '<li>' + item.name + ' · 建議時長 ' + item.minutes + ' 分鐘 · ' + money(item.low) + '～' + money(item.high) + '</li>').join('')}</ul><button class="secondary copy-quote copy-recommended" type="button" data-summary="${encodeURIComponent(summary)}">複製這個方案</button><p class="copy-status" role="status"></p></article>`;
}
function originalPreference(items, data) {
  if (!items.length) return '';
  const limitations = items.flatMap(item => restrictions(item, data).map(reason => item.name + '：' + reason));
  const budget = budgetMessage(items, data);
  if (budget) limitations.push(budget);
  const summary = [
    '您好，我仍希望洽談原本選擇的方案，請協助評估是否能調整安排。',
    '希望方案：' + items.map(item => item.name).join('、'),
    ...bookingDetails(data),
    '',
    '待討論事項：' + (limitations.join('；') || '場地、設備、檔期及正式報價待確認'),
    '演出能否安排及價格，請協助確認，謝謝！',
  ].join('\n');
  return '<div class="original-preference"><p>仍希望安排原方案？可帶著偏好與限制，請我們評估調整。</p><button class="secondary copy-quote copy-original" type="button" data-summary="' + encodeURIComponent(summary) + '">複製原本想要的方案</button><p class="copy-status" role="status"></p></div>';
}
function updateQuote() {
  const data = readForm();
  document.querySelector('#items').hidden = data.mode !== 'custom';
  if (['慈善晚會', '公益巡演'].includes(data.occasion)) {
    result.innerHTML = heading + '<h3>公益活動專案洽談</h3><p>公益活動的演出內容與價格，請直接與我們討論。歡迎透過官方 LINE 提供活動日期、地點、人數及希望的演出方案。</p><a class="button" href="https://line.me/R/ti/p/@437nleof" target="_blank" rel="noopener">用 LINE 洽談公益活動</a>';
    return;
  }
  if (data.type === 'teaching' ||
      (['社團課程', '魔術體驗課', '親子工作坊'].includes(data.occasion) && data.type === 'all')) {
    const title = '魔術教學與體驗';
    result.innerHTML = heading + '<h3>' + title + '</h3><p>請透過 LINE 提供活動日期、地點、人數與預算，確認內容及報價。</p><a class="button" href="https://line.me/R/ti/p/@437nleof" target="_blank" rel="noopener">用 LINE 詢問</a>';
    return;
  }
  if (!data.budgetSelected || !data.duration) {
    const missing = [];
    if (!data.budgetSelected) missing.push('預計演出預算');
    if (!data.duration) missing.push('希望演出時長');
    result.innerHTML = heading + '<h3>先選擇' + missing.join('與') + '</h3><p>請選擇' + missing.join('及') + '，即可查看推薦方案與參考價格。</p>';
    return;
  }
  if ((data.budget !== Infinity && (!Number.isFinite(data.budget) || data.budget < 0)) ||
      !Number.isInteger(data.people) || data.people < 1 || data.people > 100000) {
    result.innerHTML = heading + '<p>請選擇預算並輸入整數人數（1–100,000 人）。</p>';
    return;
  }
  const pool = catalog.filter(item => restrictions(item, data).length === 0);
  const messages = [];
  const selected = new FormData(form).getAll('item').map(index => catalog[Number(index)]).filter(Boolean);
  const original = data.mode === 'custom' ? selected : catalog.filter(item => item.name === data.type);
  if (data.mode === 'custom' && selected.length) {
    selected.forEach(item => {
      const reasons = restrictions(item, data);
      if (reasons.length) messages.push(item.name + '：' + reasons.join('、') + '。');
    });
    const budget = budgetMessage(selected, data);
    if (budget) messages.push('自選組合：' + budget);
    if (selected.every(item => restrictions(item, data).length === 0)) {
      result.innerHTML = heading + notice(messages) + '<p>你的自選方案</p>' + quote(selected, data) + footnote + booking;
      return;
    }
  } else if (data.mode === 'custom') {
    result.innerHTML = heading + '<h3>請勾選表演項目</h3><p>選擇一項或多項，查看組合估價。</p>';
    return;
  }
  const requested = pool.filter(item => data.mode === 'custom' || data.type === 'all' || item.name === data.type);
  if (!requested.length && data.mode !== 'custom') {
    const reasons = [...new Set(catalog.filter(item => data.type === 'all' || item.name === data.type).flatMap(item => restrictions(item, data)))];
    messages.push('所選表演類型受限於目前條件：' + reasons.join('、') + '。');
  }
  if (!pool.length) {
    result.innerHTML = heading + notice(messages) + '<h3>建議先討論演出安排</h3><p>目前的人數、場地、設備與活動類別沒有可直接估價的項目，請聯繫討論安排。</p>' + originalPreference(original, data) + '<a class="button" href="https://line.me/R/ti/p/@437nleof" target="_blank" rel="noopener">用 LINE 討論安排</a>';
    return;
  }
  const matchingAffordable = requested.filter(item => price(item, data.people) <= data.budget);
  if (requested.length && !matchingAffordable.length && data.mode !== 'custom') {
    const minimum = Math.min(...requested.map(item => price(item, data.people)));
    messages.push('所選類型最低起價為 ' + money(minimum) + '，比預算多 ' + money(minimum - data.budget) + '。');
  }
  const affordableAlternatives = pool.filter(item => item.high <= data.budget);
  let recommendationPool = matchingAffordable.length ? matchingAffordable : pool;
  if (requested.length && !matchingAffordable.length && affordableAlternatives.length &&
      data.mode === 'recommend' && data.type !== 'all') {
    messages.push('所選方案起價超出預算，以下提供可考慮的替代方案。');
  }
  const concentratedViewing = data.layout === 'stage' && ['yes', 'large'].includes(data.stage);
  const requestedCloseUp = ['沿桌演出', '造型氣球'].includes(data.type);
  const stageAlternatives = pool.filter(item =>
    item.type === 'stage' && item.high <= data.budget
  );
  if (data.mode === 'recommend' && concentratedViewing && requestedCloseUp && stageAlternatives.length) {
    recommendationPool = stageAlternatives;
    messages.push('你選擇的' + data.type + '適合近距離或定點互動。現場為集中觀賞配置，且有舞台，建議考慮能讓全場觀看的舞台演出。');
  }
  const recommended = chooseBest(recommendationPool, data);
  if (data.mode === 'recommend' && concentratedViewing && requestedCloseUp && !stageAlternatives.length && recommended.name === data.type) {
    messages.push('此方案可以安排，但主要服務近距離觀眾。若希望全場集中觀看，建議透過 LINE 討論舞台方案與預算。');
  }
  const budget = budgetMessage([recommended], data);
  if (budget) messages.push('推薦項目：' + budget);
  const label = messages.length ? '依目前條件，建議考慮' : '最推薦方案';
  const preferenceAction = original.length && (original.length !== 1 || original[0].name !== recommended.name)
    ? originalPreference(original, data)
    : '';
  result.innerHTML = heading + notice(messages) + '<p>' + label + '</p>' + quote([recommended], data) + (data.layout === 'unknown' || data.stage === 'unknown'
    ? '<p>此方案依已填條件推薦，尚未確認的場地與設備請透過 LINE 洽談。</p>'
    : '<p>此方案符合目前人數、場地及活動類別，設備安排可於 LINE 洽談確認。</p>') + preferenceAction + footnote + booking;
}
function updateOccasionInput() {
  const otherCategory = form.elements.occasionCategory.value === '其他場合';
  const custom = otherCategory || form.elements.occasion.value === '其他';
  document.querySelector('#occasion-select-field').hidden = otherCategory;
  form.elements.occasion.disabled = otherCategory;
  document.querySelector('#occasion-custom-field').hidden = !custom;
  form.elements.occasionCustom.disabled = !custom;
}
function updateOccasions() {
  const select = form.elements.occasion;
  const names = [...new Set([...occasionGroups[form.elements.occasionCategory.value], '其他'])];
  select.replaceChildren(...names.map(name => {
    const option = document.createElement('option');
    option.value = name;
    option.textContent = name;
    return option;
  }));
  form.elements.occasionCustom.value = '';
  updateOccasionInput();
}
form.addEventListener('input', event => {
  if (event.target.name === 'eventPeriod') {
    document.querySelector('#event-time-field').hidden = form.elements.eventPeriod.value !== '指定時間';
  }
  if (event.target.name === 'occasionCategory') updateOccasions();
  if (event.target.name === 'occasion') updateOccasionInput();
  if (event.target.name !== 'item') renderChoices(readForm());
  updateQuote();
});
document.querySelectorAll('[data-scheme]').forEach(link => {
  link.addEventListener('click', () => {
    form.elements.type.value = link.dataset.scheme;
    form.elements.mode.value = 'recommend';
    renderChoices(readForm());
    updateQuote();
  });
});
form.addEventListener('submit', event => event.preventDefault());
async function copyText(text, status) {
  try {
    await navigator.clipboard.writeText(text);
    status.textContent = '已複製，可貼到 LINE 對話。';
  } catch {
    const field = document.createElement('textarea');
    field.setAttribute('aria-label', '可複製的詢問內容');
    field.readOnly = true;
    field.value = text;
    status.replaceChildren('請複製下方內容，再貼到 LINE 對話。', field);
    field.select();
  }
}
result.addEventListener('click', event => {
  const button = event.target.closest('.copy-quote');
  if (button) copyText(decodeURIComponent(button.dataset.summary), button.nextElementSibling);
});

updateOccasions();
renderChoices(readForm());
updateQuote();
