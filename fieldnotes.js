document.querySelector('#open-game').onclick=function(){
  const slot=document.querySelector('#game-slot');
  if(slot.querySelector('iframe')) return;
  const frame=document.createElement('iframe');
  frame.title='Rooftop Rush 3D arcade game';
  frame.allowFullscreen=true;
  frame.setAttribute('allow','fullscreen');
  frame.style='display:block;width:100%;height:min(1000px,95vh);min-height:560px;border:0;border-radius:12px;margin-top:16px;background:#090e1b';
  frame.src='./game.html';
  slot.append(frame);
  this.hidden=true;this.style.display='none';
  frame.scrollIntoView({block:'start'});
  frame.focus();
};
const questions=[
['A school wants more pupils to walk. Which change addresses a safety barrier?',['Print a map','Build a safer crossing','Count parked cars'],1,'A safer crossing directly reduces the danger pupils face on their route.'],
['Which park improvement helps people with reduced mobility?',['A step-free path with seating','A longer staircase','A higher entrance gate'],0,'A step-free route and places to rest make the space easier to use.'],
['A village has no clinic and limited transport. Which option improves access most directly?',['A city billboard','A new clinic logo','A visiting health team'],2,'A visiting team brings services to residents who struggle to travel.']];
let current=0,score=0,checked=false;
const el=id=>document.getElementById(id);
function render(){const [q,options]=questions[current];el('question').textContent=(current+1)+' / '+questions.length+' · '+q;el('choices').replaceChildren();options.forEach((option,i)=>{const label=document.createElement('label'),input=document.createElement('input');input.type='radio';input.name='answer';input.value=i;input.required=true;label.append(input,' '+option);el('choices').append(label)});el('action').textContent='Check answer';checked=false}
el('game').addEventListener('submit',event=>{event.preventDefault();if(current===questions.length){current=0;score=0;el('feedback').textContent='';render();return}if(checked){current++;el('feedback').textContent='';if(current===questions.length){el('question').textContent='Your result: '+score+' / '+questions.length;el('choices').replaceChildren();el('action').textContent='Play again'}else render();return}const answer=Number(new FormData(event.currentTarget).get('answer'));const right=answer===questions[current][2];if(right)score++;el('feedback').textContent=(right?'Correct. ':'The best choice is “'+questions[current][1][questions[current][2]]+'”. ')+questions[current][3];el('choices').querySelectorAll('input').forEach(input=>input.disabled=true);el('action').textContent=current===questions.length-1?'See result':'Next question';checked=true});render();

