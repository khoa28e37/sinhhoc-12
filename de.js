const view=document.querySelector('#view')
const names=books.map((_,i)=>i<7?'Đề '+(i+1):'Bài '+(i+1)+' · '+['Mendel','Mở rộng Mendel','Giới tính','Liên kết và hoán vị gene'][i-7])
const all=books.flat(), source=new Map(books.flatMap((g,i)=>g.map(q=>[q[5],i])))
const sections=['I','II','III'], kinds=['Chọn một đáp án','Đúng / Sai','Trả lời ngắn']
let saved={},auto=false,group=-1,list=[],at=0,selected=[],locked=false,timer,version=0,zoom=false
const fail=()=>document.querySelector('#note').innerText='Không lưu được tiến độ. Hãy kiểm tra quyền lưu trữ của trình duyệt.'
try{saved=JSON.parse(localStorage.getItem('de12.1'))||{};auto=JSON.parse(localStorage.getItem('sinh12.v1'))?.auto||false}catch{fail()}
function save(){try{localStorage.setItem('de12.1',JSON.stringify(saved))}catch{fail()}}
const wrong=()=>all.filter(q=>saved[q[5]]===false)
const count=(g,v)=>g.filter(q=>saved[q[5]]===v).length
function card(g,i){
 const n=count(g,true),m=count(g,false)
 return `<button onclick="openSet(${i})"><small>${i<7?'FILE '+(i<2?1:i<5?2:3):'CHUYÊN ĐỀ'}</small>${names[i]}
 <div class="track"><i style="width:${n*100/g.length}%"></i></div><small>Đúng ${n}/${g.length} câu · Sai ${m}</small></button>`
}
function menu(){
 clearTimeout(timer);version++;group=-1
 view.innerHTML=`<section class="hero"><h1>Đề gốc & chuyên đề</h1><p>403 câu từ 4 tài liệu. Chọn đề để luyện và xem lời giải sau mỗi câu.</p>
 <button class="primary" onclick="openSet(11)" ${wrong().length?'':'disabled'}>Ôn câu sai · ${wrong().length}</button></section>
 <h2>7 đề ôn thi học kì I</h2><div class="cards">${books.slice(0,7).map(card).join('')}</div>
 <h2>Chuyên đề theo bài</h2><div class="cards">${books.slice(7).map((g,i)=>card(g,i+7)).join('')}</div>
 <p>Giữ số câu in trên đề, kể cả số trùng và số bị bỏ qua. Mỗi câu đúng/sai tính là một câu khi đúng cả bốn ý. Lời giải tham khảo có ghi chú khi tài liệu thiếu dữ kiện hoặc có lỗi.</p>`
 scrollTo(0,0)
}
function openSet(i){
 group=i;list=i===11?wrong():books[i]
 if(!list.length)return menu()
 let pos=list.findIndex(q=>saved[q[5]]===undefined)
 go(Math.max(0,pos))
}
function label(q){
 return (group===11?names[source.get(q[5])]+' · ':'')+sections[q[0]]+' · Câu '+q[1]
}
function crop(canvas,r,v){
 const [page,y,z]=r, img=new Image()
 img.onload=()=>{
  if(v!==version)return
  const w=img.width-74,h=2*(z-y)
  canvas.width=w;canvas.height=h
  canvas.getContext('2d').drawImage(img,37,y*2,w,h,0,0,w,h)
 }
 img.onerror=()=>{if(v===version)canvas.replaceWith('Không tải được trang đề. Kiểm tra kết nối rồi chọn lại câu.')}
 img.src='de/'+page+'.webp'
}
function row(i,opts){
 return '<div class="pick">'+(opts.length===2?'<b>'+'abcd'[i]+')</b>':'')+opts.map((v,j)=>`<button data-i="${i}" data-v="${v}" onclick="choose(this)" aria-pressed="false">${opts.length===4?v:['Đúng','Sai'][j]}</button>`).join('')+'</div>'
}
function go(i){
 clearTimeout(timer)
 if(i>=list.length)return summary()
 at=i;version++;locked=false;selected=[]
 const q=list[i],t=q[0],id=q[5],n=source.get(id)
 const prompt=id===140?'Nhập hai số theo thứ tự, cách nhau bằng dấu phẩy.':id===136?'Nhập số thứ tự ý đúng.':id===261?'Nhập số phép lai phù hợp.':'Nhập số, dãy số hoặc phân số. Nếu đề hỏi %, nhập giá trị theo %.'
 view.innerHTML=`<div class="row"><b>${names[n]} · ${i+1}/${list.length}</b>
 <select aria-label="Chọn câu" onchange="go(+this.value)">${list.map((x,k)=>`<option value="${k}" ${k===i?'selected':''}>${k+1}. ${label(x)} ${saved[x[5]]===undefined?'':saved[x[5]]?'✓':'✗'}</option>`).join('')}</select></div>
 <section class="board"><div class="row"><strong>${label(q)} · ${kinds[t]}</strong><button id="zoom" onclick="zoom=!zoom;setZoom()"></button></div>
 <small>${(id===182?['37','38']:q[2].map(r=>r[0])).map(p=>`<a href="de/${p}.webp" target="_blank" rel="noopener">Xem trang ${p.slice(1)} ↗</a>`).join(' · ')} · Khi phóng to, vuốt ngang để xem hết đề.</small>
 ${q[6]?'<p class="hint">Câu có lưu ý về dữ kiện hoặc đáp án. Xem giải thích sau khi làm.</p>':''}
 <div class="paper">${q[2].map(()=>'<canvas role="img" aria-label="Nội dung câu hỏi gốc"></canvas>').join('')}</div>
 <form id="form">${t===0?row(0,[...'ABCD']):t===1?[0,1,2,3].map(i=>row(i,['Đ','S'])).join(''):`<p>${prompt}</p><input type="text" style="width:100%" maxlength="48" autocomplete="off" required placeholder="Nhập đáp án" aria-label="Đáp án">`}
 <div class="row" style="margin-top:12px"><label><input type="checkbox" ${auto?'checked':''} onchange="setAuto(this.checked)"> Tự chuyển sau 1 giây nếu đúng</label>
 <button class="primary" id="submit" ${t===1?'disabled':''} ${t===0?'hidden':''}>Kiểm tra</button></div></form>
 <div role="status" class="answers"></div><div class="row"><button onclick="go(at-1)" ${i?'':'disabled'}>‹ Câu trước</button><button id="next" onclick="go(at+1)">${i+1===list.length?'Kết quả':'Bỏ qua →'}</button></div></section>`
 view.querySelectorAll('.pick button').forEach(b=>b.type='button')
 view.querySelector('#form').onsubmit=e=>{e.preventDefault();grade()}
 view.querySelectorAll('canvas').forEach((c,k)=>crop(c,q[2][k],version))
 setZoom();scrollTo(0,0)
}
function setZoom(){
 view.querySelector('.paper').classList.toggle('zoom',zoom)
 view.querySelector('#zoom').innerText=zoom?'Thu nhỏ':'Phóng to'
}
function setAuto(v){
 clearTimeout(timer);auto=v
 try{const s=JSON.parse(localStorage.getItem('sinh12.v1'))||{seen:{}};s.auto=v;localStorage.setItem('sinh12.v1',JSON.stringify(s))}catch{fail()}
}
function choose(b){
 if(locked)return
 selected[+b.dataset.i]=b.dataset.v
 b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
 if(list[at][0]===0)grade()
 else view.querySelector('#submit').disabled=selected.filter(Boolean).length!==4
}
function number(s){
 const v=s.replace(',','.').replace(/%$/,'')
 if(!/^\d+(?:\.\d+)?(?:\/\d+)?$/.test(v))return NaN
 const [a,b=1]=v.split('/');return +a/b
}
function matches(q,v){
 const x=v.toUpperCase().replace(/\s/g,'')
 return q[3].split('|').some(a=>a.toUpperCase()===x||q[0]===2&&q[5]!==140&&Math.abs(number(a)-number(x))<1e-7)
}
function grade(){
 if(locked)return
 const q=list[at], [t,,,key,why,id]=q, input=view.querySelector('input[type=text]')
 const v=t===2?input.value.trim():selected.join('')
 if(!v||t===1&&v.length!==4)return
 locked=true
 const ok=matches(q,v)
 saved[id]=ok;save()
 if(input)input.disabled=true
 view.querySelector('#submit').hidden=true
 view.querySelectorAll('.pick button').forEach(b=>{
  b.disabled=true
  const {i,v}=b.dataset
  if(t===1?key[i]===v:key.split('|').includes(v))b.classList.add('yes')
  else if(selected[i]===v)b.classList.add('no')
 })
 const answer=t===1?[...key].map((c,i)=>'abcd'[i]+') '+(c==='Đ'?'Đúng':'Sai')+(selected[i]===c?' ✓':' ✗')).join(' · '):id===140?'3 và 2':key.split('|').slice(0,t===0?4:1).join(' hoặc ')
 const box=view.querySelector('.answers')
 box.classList.add(ok?'good':'bad')
 box.innerHTML=`<strong>${ok?'✓ Chính xác':'Chưa đúng'} · ${answer}</strong><p>${why}</p>`
 if(t!==1){
  const choice=document.createElement('p')
  choice.textContent='Bạn chọn '+v
  if(!ok)box.firstChild.after(choice)
  else if(t===2)box.firstChild.textContent='✓ Chính xác · '+v
 }
 view.querySelector('#next').innerText=at+1===list.length?'Kết quả':'Câu tiếp →'
 if(ok&&auto)timer=setTimeout(()=>go(at+1),1000)
 else box.scrollIntoView({block:'nearest'})
}
function summary(){
 clearTimeout(timer);version++
 const n=count(list,true),m=count(list,false)
 view.innerHTML=`<section><h2>${group===11?'Ôn câu sai':names[group]}</h2><p>Kết quả gần nhất của từng câu</p><h2>${n} đúng · ${m} sai · ${list.length-n-m} chưa làm</h2><div class="wrap">${list.map((q,i)=>`<button onclick="go(${i})">${saved[q[5]]===undefined?'○':saved[q[5]]?'✓':'✗'} ${label(q)}</button>`).join('')}</div><br><div class="row"><button onclick="menu()">Kho đề</button><button class="primary" onclick="list=list.filter(q=>saved[q[5]]===false);group=11;go(0)" ${m?'':'disabled'}>Làm lại câu sai</button></div></section>`
 scrollTo(0,0)
}
menu()
