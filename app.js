
const KEY='fund_workspace';
let db=JSON.parse(localStorage.getItem(KEY)||'{"fav":[],"hold":[]}')
function save(){localStorage.setItem(KEY,JSON.stringify(db))}
function mockFund(code){
 return {code,name:'基金'+code,value:(Math.random()*3+1).toFixed(4),
 pct:(Math.random()*4-2).toFixed(2),type:'混合型',time:new Date().toLocaleString()}
}
function render(){
document.querySelector('#app').innerHTML=`
<div class="card"><h2>基金理财工作台</h2>
<input id="code" placeholder="输入6位基金代码">
<button onclick="query()">查询</button></div>
<div class="card"><h3>自选基金</h3>${db.fav.map(f=>row(f)).join('')||'暂无'}</div>
<div class="card"><h3>持有基金</h3>${db.hold.map(f=>row(f)).join('')||'暂无'}</div>`
}
function row(f){
let c=f.pct>=0?'up':'down';
return `<p>${f.name} ${f.value}<span class="${c}">${f.pct}%</span></p>`
}
function query(){
let f=mockFund(document.querySelector('#code').value)
document.querySelector('#app').insertAdjacentHTML('beforeend',
`<div class="card">${row(f)}<button onclick='addFav(${JSON.stringify(f)})'>添加自选</button></div>`)
}
function addFav(f){db.fav.push(f);save();render()}
render()
if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js')
