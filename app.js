const $=id=>document.getElementById(id);
let packet='';
const zones=[...new Set(['UTC','America/Toronto','America/New_York','America/Los_Angeles','Europe/London','Asia/Kolkata','Australia/Lord_Howe',...(Intl.supportedValuesOf?.('timeZone')??[])])];
for(const id of ['source','receiver']){
 for(const value of zones){const o=document.createElement('option');o.value=value;o.textContent=value;$(id).append(o);}
}
$('source').value='America/Toronto';$('receiver').value='America/Los_Angeles';
$('when').value='2027-02-08T09:00';
function state(text,t='muted'){$('status').textContent=text;$('status').className=t;}
function clear(){
 packet='';$('brief').value='';$('export').hidden=true;$('choices').hidden=true;$('picks').replaceChildren();
}
function resolve(){
 clear();
 const src=$('source').value,dst=$('receiver').value,name=$('title').value.trim(),date=$('when').value;
 if(!name)return state('Give the handoff a name.','error');
 function ready(i){packet=plan(name,src,dst,i);$('brief').value=packet;$('export').hidden=false;state('Confirmed. Both local times below refer to the same UTC instant.');}
 try{
 const m=matches(date,src);
 if(m.length===0)return state('This wall time does not occur in the sender’s zone. Choose a different time; nothing can be exported yet.','error');
 if(m.length===1)return ready(m[0]);
 state('This wall time occurs more than once. Confirm the intended occurrence with the sender before exporting.','warning');
 $('choices').hidden=false;
 m.forEach((x,i)=>{const l=document.createElement('label'),c=document.createElement('input');c.type='radio';c.name='occurrence';c.onchange=()=>ready(x);
 const text=document.createTextNode((i===0?'Earlier':'Later')+' occurrence · '+desc(x,src)+' · '+new Date(x).toISOString().slice(11,16)+' UTC');
 l.append(c,text);$('picks').append(l);});
 }catch(e){state(e.message,'error');}
}
$('form').onsubmit=e=>{e.preventDefault();resolve();};
$('form').addEventListener('input',()=>{clear();state('Inputs changed. Check the new wall time before sending.');});
function sample(dt){$('source').value='America/Toronto';$('receiver').value='America/Los_Angeles';$('when').value=dt;resolve();}
$('fold').onclick=()=>sample('2026-11-01T01:30');
$('gap').onclick=()=>sample('2026-03-08T02:30');
$('copy').onclick=async()=>{if(!packet)return;try{await navigator.clipboard.writeText(packet);state('Handoff copied.');}catch{$('brief').focus();$('brief').select();state('Handoff selected. Press Ctrl+C or Cmd+C to copy.');}};
$('download').onclick=()=>{if(!packet)return;const a=document.createElement('a');const u=URL.createObjectURL(new Blob([packet+'\n'],{type:'text/plain'}));a.href=u;a.download='calendar-cutover.txt';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);state('Handoff downloaded.');};
