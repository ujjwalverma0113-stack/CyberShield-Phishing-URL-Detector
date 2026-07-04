themeBtn.onclick=()=>document.body.classList.toggle('light');
function scanURL(){
let u=urlInput.value.trim(),s=0,r=[];
if(u.startsWith('http://')){s+=30;r.push('Insecure HTTP');}
if(/\d+\.\d+\.\d+\.\d+/.test(u)){s+=30;r.push('IP address URL');}
if(/login|verify|secure|bank|gift|free|update/i.test(u)){s+=20;r.push('Suspicious keywords');}
if((u.match(/\./g)||[]).length>3){s+=10;r.push('Too many subdomains');}
if((u.match(/-/g)||[]).length>3){s+=10;r.push('Too many hyphens');}
fill.style.width=s+'%';
fill.style.background=s<30?'#22c55e':s<60?'#f59e0b':'#ef4444';
let st='🟢 SAFE';if(s>=30)st='🟡 SUSPICIOUS';if(s>=60)st='🔴 DANGEROUS';
status.textContent=st;score.textContent='Risk Score: '+s+'/100';
reasons.innerHTML=(r.length?r:['No major indicators']).map(x=>'<li>'+x+'</li>').join('');
let h=JSON.parse(localStorage.getItem('cs_history')||'[]');
h.unshift(st+' - '+u);h=h.slice(0,10);localStorage.setItem('cs_history',JSON.stringify(h));
history.innerHTML=h.map(x=>'<li>'+x+'</li>').join('');
}
history.innerHTML=(JSON.parse(localStorage.getItem('cs_history')||'[]')).map(x=>'<li>'+x+'</li>').join('');
