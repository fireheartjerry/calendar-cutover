const A=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
class E{constructor(){this.children=[];this.hidden=false;this.value='';this.handlers={};}append(...v){this.children.push(...v)}replaceChildren(){this.children=[]}addEventListener(n,f){this.handlers[n]=f}focus(){}select(){}}
const dom=Object.fromEntries([...fs.readFileSync('index.html','utf8').matchAll(/\bid=(\w+)/g)].map(m=>[m[1],new E()]));
const d=k=>dom[k];d('title').value='Unit shift';
const context=vm.createContext({Intl,document:{getElementById:d,createElement:()=>new E(),createTextNode:s=>s}});
vm.runInContext(fs.readFileSync('clock.js','utf8')+'\n'+fs.readFileSync('app.js','utf8'),context);
d('fold').onclick();A.equal(d('choices').hidden,false);A.equal(d('export').hidden,true);A.equal(d('picks').children.length,2);
d('picks').children[0].children[0].onchange();A.match(d('brief').value,/05:30:00Z/);
d('picks').children[1].children[0].onchange();A.match(d('brief').value,/06:30:00Z/);
d('form').handlers.input();A.equal(d('brief').value,'');A.equal(d('export').hidden,true);
d('gap').onclick();A.match(d('status').textContent,/does not occur/);A.equal(d('export').hidden,true);
d('when').value='2027-02-08T09:00';d('form').onsubmit({preventDefault(){}});A.match(d('brief').value,/14:00:00Z/);A.equal(d('export').hidden,false);
console.log('PASS: VM client flow blocks unselected folds and gaps, exports both fold choices correctly, invalidates stale output, resolves an ordinary handoff.');
