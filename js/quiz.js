const byId = id => document.getElementById(id);
const title = byId('question'), choices = byId('choices'), controls = byId('controls');
const feedback = byId('feedback'), bar = document.querySelector('progress');
let index = 0, score = 0, retry = false;
function button(parent, label, action) {
  const el = document.createElement('button');
  el.textContent = label;
  el.onclick = action;
  parent.append(el);
}
function render(focus = true) {
  choices.replaceChildren();
  controls.replaceChildren();
  bar.value = index;
  feedback.textContent = '';
  if (index === questions.length) {
    byId('count').textContent = '挑戰完成';
    title.textContent = '首次答對 ' + score + ' / 5 題';
    feedback.textContent = '總分 ' + score * 20 + ' 分。每題只計第一次作答。';
    button(controls,'重新挑戰',()=>{ index = score = 0; render(); });
    const link = document.createElement('a');
    link.href = '#visit';
    link.className = 'btn alt';
    link.textContent = '前往產地探索';
    controls.append(link);
  } else {
    byId('count').textContent = '第 ' + (index+1) + ' / 5 題　每題首次答對得 20 分';
    const [prompt, options] = questions[index];
    title.textContent = prompt;
    options.forEach((label,i)=> button(choices,label,()=>answer(i)));
  }
  if (focus) title.focus();
}
function answer(i) {
  const [,options,correct,why] = questions[index];
  const ok = i === correct;
  if (ok && !retry) score++;
  bar.value = index+1;
  choices.children[i].classList.add('selected');
  for (const b of choices.children) b.disabled = true;
  feedback.textContent = (ok ? '✓ 答對了！' : '✗ 答錯了，正解是「'+options[correct]+'」。') + why;
  if (!ok) button(controls,'再次作答',()=>{retry=true; render()});
  button(controls,index===4?'查看成績':'下一題',()=>{index++; retry=false; render()});
  controls.firstChild.focus({preventScroll:true});
  controls.scrollIntoView({block:'nearest'});
}
render(false);
