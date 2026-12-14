'use strict';
const cache=new Map;
function format(zone){
 if(!cache.has(zone)) cache.set(zone,new Intl.DateTimeFormat('en-CA',{timeZone:zone,calendar:'iso8601',numberingSystem:'latn',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}));
 return cache.get(zone);
}
function local(ms,zone){const v=Object.fromEntries(format(zone).formatToParts(ms).filter(x=>x.type!=='literal').map(x=>[x.type,x.value]));return v.year+'-'+v.month+'-'+v.day+'T'+v.hour+':'+v.minute+':'+v.second;}
function parse(minute){
 if(!/^20\d{2}-\d\d-\d\dT\d\d:\d\d$/.test(minute))throw Error('Choose a date and time between 2000 and 2099.');
 const ms=Date.parse(minute+':00Z');
 if(!Number.isFinite(ms)||new Date(ms).toISOString().slice(0,16)!==minute)throw Error('That is not a valid calendar date or time.');
 return ms;
}
function offset(ms,zone){return Date.parse(local(ms,zone)+'Z')-ms;}
function matches(minute,zone){
 const anchor=parse(minute),offsets=new Set;
 for(let h=-48;h<=48;h+=3){const m=anchor+h*3600000;offsets.add(offset(m,zone))}
 return [...offsets].map(o=>anchor-o).filter(ms=>local(ms,zone)===minute+':00').sort((a,b)=>a-b);
}
function desc(ms,zone){
 const n=offset(ms,zone)/60000,z=Math.abs(n),f=q=>String(q).padStart(2,'0');
 return local(ms,zone).slice(0,16).replace('T',' ')+' · '+zone+' · UTC'+(n>=0?'+':'−')+f(Math.floor(z/60))+':'+f(z%60);
}
function plan(title,source,future,instant){
 return [title,'UTC instant: '+new Date(instant).toISOString().replace('.000',''),'Sender: '+desc(instant,source),'Receiver: '+desc(instant,future)].join('\n');
}
if(typeof module!=='undefined')module.exports={local,matches,desc,plan};
