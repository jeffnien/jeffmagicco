(()=>{
 const form=document.querySelector('#quote'),quick=document.querySelector('#quick-mode'),full=document.querySelector('#full-mode'),hint=document.querySelector('#mode-hint');
 const basic=new Set(['occasionCategory','occasion','occasionCustom','city','budget','type','people']);
 const fields=[...form.querySelectorAll('.fields label')];
 const query=new URLSearchParams(location.search);
 const requested=query.get('type');
 const category=query.get('category');
 if(category&&[...form.elements.occasionCategory.options].some(o=>o.value===category)){form.elements.occasionCategory.value=category;updateOccasions();}
 if(requested&&[...form.elements.type.options].some(o=>o.value===requested))form.elements.type.value=requested;
 function switchMode(isQuick){
  quick.setAttribute('aria-pressed',String(isQuick));full.setAttribute('aria-pressed',String(!isQuick));
  fields.forEach(label=>{const input=label.querySelector('input,select');if(input)label.classList.toggle('quick-hidden',isQuick&&!basic.has(input.name))});
  form.querySelectorAll('fieldset').forEach(el=>el.classList.toggle('quick-hidden',isQuick));
  if(isQuick){
    form.elements.mode.value='recommend';
    if(!form.elements.duration.value)form.elements.duration.value='default';
    hint.textContent='先了解參考費用，日期與設備可稍後補充。'+(form.elements.duration.value!=='default'?' 本次依你已選的時長試算。':' 本次使用方案建議時長。')+' 已填的場地條件會保留。';
  }else{hint.textContent='填入詳細日期、時長、舞台與設備條件，取得更貼近需求的試算。'}
  renderChoices(readForm());updateQuote();
 }
 document.getElementById('complete-details')?.addEventListener('click',()=>{switchMode(false);form.elements.eventDate.focus();});
 quick.addEventListener('click',()=>switchMode(true));full.addEventListener('click',()=>switchMode(false));switchMode(true);
})();
