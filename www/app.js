(function(){"use strict";
var KEY="upes_gym_v1",S={students:[],att:{}},tab="home",slot="All",q="",rdate="",rmonth="",tt;
try{var raw=localStorage.getItem(KEY);if(raw){var p=JSON.parse(raw);S.students=p.students||[];S.att=p.att||{}}}catch(e){}
var $=function(s){return document.querySelector(s)};
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));return true}catch(e){toast("Storage is full. Export a backup and remove old photos.");return false}}
function iso(d){d=d||new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function now(){return new Date().toLocaleTimeString([], {hour:"numeric",minute:"2-digit"})}
function pd(s){var a=s.split("-");return new Date(+a[0],+a[1]-1,+a[2])}
function fd(s){return pd(s).toLocaleDateString("en-GB",{day:"2-digit",month:"short"})}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function toast(m){clearTimeout(tt);var o=$(".toast");if(o)o.remove();var t=document.createElement("div");t.className="toast";t.textContent=m;document.body.appendChild(t);tt=setTimeout(function(){t.remove()},2400)}
function added(s){return s.added||Object.keys(S.att).sort()[0]||iso()}
function av(s){return s.photo?'<img class="av" alt="" src="'+s.photo+'">':'<div class="av">'+esc((s.name||"?").trim().charAt(0).toUpperCase())+'</div>'}
function openDays(from,to){var t=iso(),o={};Object.keys(S.att).forEach(function(d){o[d]=1});return Object.keys(o).filter(function(d){return d>=from&&d<=to&&(d!==t||true)}).sort()}
function stat(s){var days=openDays("0000-00-00","9999-12-31").filter(function(d){return d>=added(s)}),p=0;days.forEach(function(d){if((S.att[d]||{})[s.id])p++});return{p:p,a:days.length-p,days:days}}
function match(s){var t=q.trim().toLowerCase();return !t||s.name.toLowerCase().indexOf(t)>-1||s.id.indexOf(t)>-1}
function slots(){var a=[];S.students.forEach(function(s){if(s.timing&&a.indexOf(s.timing)<0)a.push(s.timing)});return a.sort()}
function mark(id){var d=iso();S.att[d]=S.att[d]||{};if(S.att[d][id]){delete S.att[d][id];if(!Object.keys(S.att[d]).length)delete S.att[d]}else S.att[d][id]=now();save();render()}
var IC={home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',students:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.500 2.400 6.500 6"/><path d="M16 4.700a3.500 3.500 0 0 1 0 6.600M18 14.300c2 .8 3.500 2.700 3.500 5.700"/>',records:'<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/>'};
function nav(){$("#nav").innerHTML='<div class="pill">'+[["home","Home"],["students","Students"],["records","Records"]].map(function(t){return '<button class="'+(tab===t[0]?"on":"")+'" data-tab="'+t[0]+'" aria-label="'+t[1]+'"><svg viewBox="0 0 24 24">'+IC[t[0]]+'</svg><span>'+t[1]+'</span></button>'}).join("")+'</div>'}
function head(sub){return '<div class="head"><img class="logo" src="logo.png" alt=""><div><h1>UPES Gym</h1><p>'+sub+'</p></div></div>'}
function render(){nav();var f=document.activeElement,k=f&&f.id==="q"?f.selectionStart:null,y=window.scrollY;
$("#app").innerHTML=tab==="home"?vHome():tab==="students"?vStudents():vRecords();window.scrollTo(0,y);
if(k!==null){var e=$("#q");if(e){e.focus();e.setSelectionRange(k,k)}}}
function row(s,btn){return '<div class="card" '+(btn?'':'data-open="'+esc(s.id)+'"')+'>'+av(s)+'<div class="m"><b>'+esc(s.name)+'</b><div class="sub">'+esc(s.id)+' · '+esc(s.course)+' '+esc(s.year)+'</div><span class="tag">'+esc(s.timing)+'</span></div>'+(btn||'')+'</div>'}
function vHome(){var d=iso(),a=S.att[d]||{},tot=S.students.length,pr=S.students.filter(function(s){return a[s.id]}).length,pct=tot?Math.round(pr*100/tot):0;
var list=S.students.filter(function(s){return match(s)&&(slot==="All"||s.timing===slot)});
var h=head(new Date().toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"}));
h+='<div class="hero"><div><p>Today\u2019s check-in</p><h2>'+pr+'<small>/'+tot+'</small></h2><div class="bar"><i style="width:'+pct+'%"></i></div><p>Stronger every day</p></div></div>';
h+='<div class="tiles"><div class="tile t1"><b>'+pr+'</b><span>Present</span></div><div class="tile t2"><b>'+Math.max(tot-pr,0)+'</b><span>Not in yet</span></div><div class="tile t3"><b>'+pct+'%</b><span>Today</span></div></div>';
h+='<div class="row"><input id="quick" inputmode="numeric" placeholder="Enter SAP ID to check in"><button data-act="quick">Mark</button></div>';
h+='<div class="chips">'+["All"].concat(slots()).map(function(s){return '<button class="chip '+(slot===s?"on":"")+'" data-slot="'+esc(s)+'">'+esc(s)+'</button>'}).join("")+'</div><input id="q" placeholder="Search name or SAP ID" value="'+esc(q)+'">';
if(!tot)return h+'<div class="list"><div class="empty">No students yet.<br>Open Students and add the first pass holder.</div></div>';
return h+'<div class="list">'+(list.length?list.map(function(s){var t=a[s.id];return row(s,'<button class="mk '+(t?"done":"")+'" data-mark="'+esc(s.id)+'">'+(t?"In "+esc(t):"Mark")+'</button>')}).join(""):'<div class="empty">No student in this slot.</div>')+'</div>'}
function vStudents(){var list=S.students.filter(match);
var h=head(S.students.length+" students")+'<div class="row"><input id="q" placeholder="Search name or SAP ID" value="'+esc(q)+'"><button class="org" data-act="add">Add</button></div>';
return h+'<div class="list">'+(list.length?list.map(function(s){return row(s)}).join(""):'<div class="empty">'+(S.students.length?"No match.":"No students yet. Tap Add.")+'</div>')+'</div>'}
function vRecords(){rdate=rdate||iso();rmonth=rmonth||iso().slice(0,7);var a=S.att[rdate]||{},show=S.att[rdate]||rdate===iso();
var pres=S.students.filter(function(s){return a[s.id]}),abs=show?S.students.filter(function(s){return !a[s.id]}):[],tot=S.students.length;
var h=head("Attendance records")+'<label>Date</label><input type="date" id="rd" value="'+rdate+'">';
h+='<div class="tiles"><div class="tile t1"><b>'+pres.length+'</b><span>Present</span></div><div class="tile t4"><b>'+abs.length+'</b><span>Absent</span></div><div class="tile t2"><b>'+(tot&&show?Math.round(pres.length*100/tot):0)+'%</b><span>Attendance</span></div></div>';
h+='<h3>Present</h3><div class="list">'+(pres.length?pres.map(function(s){return row(s,'<span class="tag" style="background:var(--mint)">'+esc(a[s.id])+'</span>')}).join(""):'<div class="empty">No one marked on this date.</div>')+'</div>';
if(abs.length)h+='<h3>Absent</h3><div class="list">'+abs.map(function(s){return row(s)}).join("")+'</div>';
h+='<h3>Export to Excel</h3><div class="box"><label style="margin-top:0">Month</label><input type="month" id="rm" value="'+rmonth+'"><div class="row wrap" style="margin-top:12px"><button class="org" data-act="xm">Export month</button><button data-act="xa">Export all time</button></div><p class="sub" style="margin-top:10px">The sheet has a summary, the full present and absent register, an absent log and the student list.</p></div>';
h+='<h3>Backup</h3><div class="row wrap"><button class="soft" data-act="bk">Save backup</button><button class="soft" data-act="rs">Restore backup</button></div><input type="file" id="rsf" accept=".json,application/json" style="display:none">';
return h}
function modal(html){var m=document.createElement("div");m.className="modal";m.innerHTML='<div class="sheet">'+html+'</div>';m.addEventListener("click",function(e){if(e.target===m)m.remove()});document.body.appendChild(m);return m}
function ask(msg,yes,fn){var m=modal('<h2>'+esc(msg)+'</h2><div class="row" style="margin-top:16px"><button class="soft" data-x>Cancel</button><button class="pe" data-y>'+yes+'</button></div>');m.querySelector("[data-x]").onclick=function(){m.remove()};m.querySelector("[data-y]").onclick=function(){m.remove();fn()}}
function detail(s){var st=stat(s),last=st.days.slice(-14);
var m=modal('<div class="card" style="padding:0;background:none">'+av(s)+'<div class="m"><h2>'+esc(s.name)+'</h2><div class="sub">SAP '+esc(s.id)+'</div></div></div><div class="sub" style="margin-top:6px">'+esc(s.course)+' · Year '+esc(s.year)+' · Slot '+esc(s.timing)+'</div>'
+'<div class="tiles"><div class="tile t1"><b>'+st.p+'</b><span>Present</span></div><div class="tile t4"><b>'+st.a+'</b><span>Absent</span></div><div class="tile t2"><b>'+(st.days.length?Math.round(st.p*100/st.days.length):0)+'%</b><span>Attendance</span></div></div>'
+'<div class="sub">Recent days</div><div class="hist">'+(last.length?last.map(function(d){var t=(S.att[d]||{})[s.id];return '<i class="'+(t?"p":"a")+'">'+fd(d)+(t?" ✓":" ✗")+'</i>'}).join(""):'<span class="sub">No days recorded yet.</span>')+'</div>'
+'<div class="row" style="margin-top:18px"><button class="soft" data-x>Close</button><button data-e>Edit</button></div>');
m.querySelector("[data-x]").onclick=function(){m.remove()};m.querySelector("[data-e]").onclick=function(){m.remove();form(s)}}
function form(s){var edit=!!s;s=s||{};var photo=s.photo||"",big='style="width:76px;height:76px;border-radius:24px"';
var m=modal('<h2>'+(edit?"Edit student":"Add student")+'</h2><div class="photo"><div id="pv">'+(photo?'<img class="av" '+big+' src="'+photo+'" alt="">':'<div class="av">+</div>')+'</div><button class="soft" id="pb">Take or pick photo</button><input type="file" id="pf" accept="image/*" style="display:none"></div>'
+'<label>Name</label><input id="fn" value="'+esc(s.name)+'"><label>SAP ID</label><input id="fi" inputmode="numeric" value="'+esc(s.id)+'" '+(edit?"disabled":"")+'>'
+'<div class="row"><div><label>Course</label><input id="fc" value="'+esc(s.course)+'" placeholder="B.Tech CSE"></div><div><label>Year</label><input id="fy" value="'+esc(s.year)+'" placeholder="2026"></div></div>'
+'<label>Timing slot</label><input id="ft" list="tl" value="'+esc(s.timing)+'" placeholder="7-8 PM"><datalist id="tl"><option>6-7 AM<option>7-8 AM<option>5-6 PM<option>6-7 PM<option>7-8 PM</datalist>'
+'<div class="row" style="margin-top:18px">'+(edit?'<button class="pe" data-d>Remove</button>':'')+'<button class="soft" data-x>Cancel</button><button data-s>Save</button></div>');
m.querySelector("[data-x]").onclick=function(){m.remove()};m.querySelector("#pb").onclick=function(){m.querySelector("#pf").click()};
m.querySelector("#pf").onchange=function(e){var f=e.target.files[0];if(!f)return;var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var c=document.createElement("canvas"),z=Math.min(1,220/Math.max(im.width,im.height));c.width=Math.round(im.width*z);c.height=Math.round(im.height*z);c.getContext("2d").drawImage(im,0,0,c.width,c.height);photo=c.toDataURL("image/jpeg",.72);m.querySelector("#pv").innerHTML='<img class="av" '+big+' src="'+photo+'" alt="">'};im.src=r.result};r.readAsDataURL(f)};
var dl=m.querySelector("[data-d]");if(dl)dl.onclick=function(){ask("Remove "+s.name+"?","Remove",function(){S.students=S.students.filter(function(x){return x.id!==s.id});for(var d in S.att){delete S.att[d][s.id];if(!Object.keys(S.att[d]).length)delete S.att[d]}save();m.remove();render();toast("Student removed")})};
m.querySelector("[data-s]").onclick=function(){var n=m.querySelector("#fn").value.trim(),id=m.querySelector("#fi").value.trim(),c=m.querySelector("#fc").value.trim(),y=m.querySelector("#fy").value.trim(),t=m.querySelector("#ft").value.trim();
if(!n||!id||!t){toast("Name, SAP ID and timing are required");return}
if(!edit&&S.students.some(function(x){return x.id===id})){toast("This SAP ID is already added");return}
var rec={id:id,name:n,course:c,year:y,timing:t,photo:photo,added:s.added||iso()};
if(edit)S.students=S.students.map(function(x){return x.id===id?rec:x});else S.students.push(rec);
S.students.sort(function(a,b){return a.name.localeCompare(b.name)});if(save()){m.remove();render();toast(edit?"Changes saved":"Student added")}}}
async function saveFile(name,b64,mime){var C=window.Capacitor,P=C&&C.Plugins;
if(C&&C.isNativePlatform&&C.isNativePlatform()&&P&&P.Filesystem&&P.Share){try{var r=await P.Filesystem.writeFile({path:name,data:b64,directory:"CACHE"});await P.Share.share({title:name,url:r.uri,dialogTitle:"Save or send file"})}catch(e){if(!(e&&/cancel|dismiss/i.test(String(e.message))))toast("Could not save the file")}return}
var a=document.createElement("a");a.href="data:"+mime+";base64,"+b64;a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){a.remove()},500);toast("File saved to downloads")}
function xl(from,to,label){if(!S.students.length){toast("Add students first");return}
var days=openDays(from,to);if(!days.length){toast("No attendance recorded in this period");return}
var sum=[["SAP ID","Name","Course","Year","Slot","Days present","Days absent","Attendance %"]],mat=[["SAP ID","Name","Slot"].concat(days.map(function(d){return fd(d)+" "+d.slice(0,4)}))],ab=[["Date","SAP ID","Name","Course","Slot"]],st=[["SAP ID","Name","Course","Year","Slot","Joined"]];
S.students.forEach(function(s){var p=0,a=0,r=[s.id,s.name,s.timing];days.forEach(function(d){if(d<added(s)){r.push("-");return}var t=(S.att[d]||{})[s.id];if(t){p++;r.push("P "+t)}else{a++;r.push("A")}});mat.push(r);sum.push([s.id,s.name,s.course,s.year,s.timing,p,a,p+a?Math.round(p*100/(p+a)):0]);st.push([s.id,s.name,s.course,s.year,s.timing,added(s)])});
days.forEach(function(d){S.students.forEach(function(s){if(d>=added(s)&&!(S.att[d]||{})[s.id])ab.push([fd(d)+" "+d.slice(0,4),s.id,s.name,s.course,s.timing])})});
var wb=XLSX.utils.book_new();[["Summary",sum,[12,24,16,8,12,13,13,14]],["Register",mat,[12,24,12].concat(days.map(function(){return 14}))],["Absent log",ab,[14,12,24,16,12]],["Students",st,[12,24,16,8,12,12]]].forEach(function(x){var ws=XLSX.utils.aoa_to_sheet(x[1]);ws["!cols"]=x[2].map(function(w){return{wch:w}});XLSX.utils.book_append_sheet(wb,ws,x[0])});
saveFile("UPES-Gym-Attendance-"+label+".xlsx",XLSX.write(wb,{bookType:"xlsx",type:"base64"}),"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")}
function quick(){var i=$("#quick"),id=i.value.trim();if(!id)return;var s=S.students.filter(function(x){return x.id===id})[0];
if(!s){toast("SAP ID "+id+" is not registered");return}
if((S.att[iso()]||{})[id]){toast(s.name+" is already marked");i.value="";return}
mark(id);toast(s.name+" marked present");var n=$("#quick");if(n){n.value="";n.focus()}}
document.addEventListener("click",function(e){var el=e.target.closest("[data-open]");var t=e.target.closest("button");
if(!t){if(el)detail(S.students.filter(function(s){return s.id===el.dataset.open})[0]);return}
if(t.dataset.tab){tab=t.dataset.tab;q="";window.scrollTo(0,0);render();return}
if(t.dataset.slot){slot=t.dataset.slot;render();return}
if(t.dataset.mark){mark(t.dataset.mark);return}
var a=t.dataset.act;if(a==="add")form();else if(a==="quick")quick();
else if(a==="xm"){var m=rmonth||iso().slice(0,7);xl(m+"-01",m+"-31",m)}
else if(a==="xa")xl("0000-00-00","9999-12-31","All-time");
else if(a==="bk")saveFile("upes-gym-backup-"+iso()+".json",btoa(unescape(encodeURIComponent(JSON.stringify(S)))),"application/json");
else if(a==="rs")$("#rsf").click()});
document.addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target.id==="quick")quick()});
document.addEventListener("input",function(e){if(e.target.id==="q"){q=e.target.value;render()}});
document.addEventListener("change",function(e){var t=e.target;
if(t.id==="rd"&&t.value){rdate=t.value;render()}
if(t.id==="rm"&&t.value)rmonth=t.value;
if(t.id==="rsf"){var f=t.files[0];if(!f)return;var r=new FileReader();r.onload=function(){try{var p=JSON.parse(r.result);if(!Array.isArray(p.students)||typeof p.att!=="object")throw 0;ask("Replace current data with this backup?","Restore",function(){S.students=p.students;S.att=p.att;save();render();toast("Backup restored")})}catch(x){toast("This file is not a valid backup")}};r.readAsText(f)}});
if("serviceWorker" in navigator&&/^https?:/.test(location.protocol))navigator.serviceWorker.register("sw.js").catch(function(){});
render()})();
