// Run: node node-fetch-example.js
const https = require('https');
function getJSON(url){
return new Promise((res, rej)=>{
https.get(url, r=>{
let data=''; r.on('data', c=>data+=c); r.on('end', ()=>res(JSON.parse(data)));
}).on('error', rej);
});
}
(async()=>{
const url = 'https://api.github.com/repos/nodejs/node';
const opts = { headers: { 'User-Agent':'node.js' } };
// quick fetch using https + options (for brevity we ignore opts in this snippet)
try{
const info = await getJSON('https://api.github.com/');
console.log('API root keys:', Object.keys(info));
}catch(e){ console.error('Fetch error', e); }
})();
