const names=['Đột biến nhiễm sắc thể','Học thuyết di truyền Mendel','Mở rộng học thuyết Mendel','Di truyền giới tính và liên kết với giới tính','Liên kết gene và hoán vị gene']
const types={A:'Chọn một đáp án',B:'Đúng / Sai',C:'Điền số'}
const app=document.querySelector('#app')
let state={seen:{},auto:false},timer,items,index,exam,answers,options
function warn(){document.querySelector('#note').textContent='Trình duyệt đang chặn lưu tiến độ.'}
try{state=JSON.parse(localStorage.getItem('sinh12.v1'))||state}catch{warn()}
function save(){try{localStorage.setItem('sinh12.v1',JSON.stringify(state))}catch{warn()}}
function shuffle(list){
 const arr=[...list]
 for(let i=arr.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[arr[i],arr[j]]=[arr[j],arr[i]]
 }
 return arr
}
const wrong=()=>bank.filter(x=>state.seen[x.id]===false)
const progress=(n,d)=>`<div class="track"><i style="width:${100*n/d}%"></i></div>`
function helix(){
 let art=''
 for(let i=0;i<33;i++){
  let x=76*Math.sin(i*.31),y=i*12
  art+=`<path d="M${175-x} ${y} H${175+x}" stroke="#72c3a9" stroke-width="3"/><circle cx="${175-x}" cy="${y}" r="6" fill="#d6f799"/><circle cx="${175+x}" cy="${y}" r="6" fill="#72d3bd"/>`
 }
 return '<svg aria-hidden="true" viewBox="0 0 350 400">'+art+'</svg>'
}
function home(){
 clearTimeout(timer)
 let count=bank.filter(x=>state.seen[x.id]).length
 app.innerHTML=`<section class="hero">${helix()}<h1>Ôn tập di truyền học</h1>
 <p>Thử sức với 10 câu ngẫu nhiên, rồi xem lời giải sau từng câu.</p>
 <button class="primary" onclick="start(shuffle(bank).slice(0,10))">Luyện nhanh　→</button></section>
 <div class="grid"><section><h2>Luyện theo chủ đề</h2>
 ${names.map((name,t)=>{
 let pool=bank.filter(x=>x.t===t)
 return `<button class="topic" onclick="start(shuffle(bank.filter(x=>x.t===${t})))"><b class="badge">${t?t+7:'ĐB'}</b><span>${name}<small>${pool.filter(x=>state.seen[x.id]).length}/${pool.length} câu và ý đã làm đúng</small></span>›</button>`
 }).join('')}</section><aside><section><h2>Tiến độ của bạn</h2>
 <strong>${count} / ${bank.length}</strong> câu và ý đã làm đúng${progress(count,bank.length)}
 <button onclick="start(wrong())" ${wrong().length?'':'disabled'}>Ôn câu sai · ${wrong().length}</button></section>
 <section><h2>Thi thử cuối kì</h2><p>22 câu trắc nghiệm<br>3 câu đúng/sai × 4 ý<br>6 câu điền số</p><small>Xem điểm và lời giải sau khi nộp bài.</small>
 <button class="primary" onclick="mock()">Bắt đầu thi thử →</button></section></aside></div>`
 scrollTo(0,0)
}
function mock(){
 let test=[]
 for(const [type,counts] of Object.entries({A:[8,4,3,7],B:[4,4,0,4],C:[2,1,1,2]})){
 const part=counts.flatMap((n,t)=>shuffle(bank.filter(x=>x.type===type&&x.t===t)).slice(0,n))
 test.push(...(type==='B'?part:shuffle(part)))
 }
 start(test,true)
}
function start(list,isExam=false){
 items=list;exam=isExam;index=0;answers=[]
 options=items.map(x=>x.type==='A'?shuffle(x.options):x.options)
 render()
}
function label(i){
 if(!exam)return 'Câu '+(i+1)
 return i<22?'A · Câu '+(i+1):i<34?'B · Câu '+(1+Math.floor((i-22)/4))+'abcd'[(i-22)%4]:'C · Câu '+(i-33)
}
function correct(x,v){return x.type==='C'?Number(v)===Number(x.a):x.a===v}
function explain(x,v){
 let ok=correct(x,v)
 return `<div class="${ok?'good':'bad'}"><b>${ok?'✓ Chính xác':'Chưa đúng'} · ${x.a}</b>${ok?'':`<p>Bạn chọn ${v}</p>`}<p>${x.why}</p></div>`
}
function render(){
 clearTimeout(timer)
 const x=items[index],v=answers[index],done=v!==undefined,show=done&&!exam
 app.innerHTML=`<article><div class="row"><button onclick="leave()">‹ Trang chủ</button>
 ${exam?'<small>Thi thử</small>':`<label><input type="checkbox" ${state.auto?'checked':''} onchange="toggle(this.checked)"> Tự chuyển sau 1 giây nếu đúng</label>`}</div>
 ${progress(index+Number(done),items.length)}
 <div class="row"><small>${label(index)} · ${types[x.type]}</small><small>${index+1} / ${items.length}</small></div>
 <p>${names[x.t]}</p><h2>${x.q}</h2>
 ${x.type==='C'?`<form class="row" onsubmit="event.preventDefault();answer(this.elements.num.value.trim().replace(',','.'))">
 <input name="num" type="text" inputmode="decimal" aria-label="Đáp án" required pattern="[0-9]+([.,][0-9]+)?" placeholder="Nhập số" value="${v??''}" ${show?'disabled':''}>${show?'':'<button class="primary">Xác nhận</button>'}</form>`:
 options[index].map((a,j)=>`<button class="choice ${show&&a===x.a?'good':show&&a===v?'bad':exam&&a===v?'selected':''}" ${show?'disabled':''} onclick="answer(options[index][${j}])"><b class="badge">${'ABCD'[j]}</b>${a}</button>`).join('')}
 <div role="status">${show?explain(x,v):''}</div>
 <div class="row">${exam&&index?'<button onclick="index--;render()">Quay lại</button>':'<span></span>'}
 ${show?'<button class="primary" onclick="next()">'+(index===items.length-1?'Xem kết quả':'Câu tiếp →')+'</button>':''}</div></article>`
}
function leave(){if(!exam||confirm('Thoát và bỏ kết quả lần thi này?'))home()}
function toggle(value){state.auto=value;save();clearTimeout(timer)}
function answer(v){
 let x=items[index]
 if(x.type==='C'&&!/^\d+(\.\d+)?$/.test(v))return
 answers[index]=v
 if(exam){next();return}
 state.seen[x.id]=correct(x,v);save();render()
 if(state.auto&&state.seen[x.id])timer=setTimeout(next,1000)
}
function next(){
 clearTimeout(timer);scrollTo(0,0)
 if(++index<items.length)return render()
 if(exam){
 app.innerHTML='<article><h2>Đã trả lời đủ 40 ý</h2><div class="row"><button onclick="index--;render()">Quay lại kiểm tra</button><button class="primary" onclick="finish()">Nộp bài</button></div></article>'
 }else finish()
}
function finish(){
 const hit=items.map((x,i)=>correct(x,answers[i]))
 items.forEach((x,i)=>state.seen[x.id]=hit[i]);save()
 const missed=items.filter((x,i)=>!hit[i])
 let score=0
 if(exam){
 score=hit.filter((v,i)=>v&&items[i].type!=='B').length*.25
 for(let i=22;i<34;i+=4)score+=[0,.1,.25,.5,1][hit.slice(i,i+4).filter(Boolean).length]
 }
 app.innerHTML=`<article><h1>${exam?score.toFixed(2).replace('.',',')+' / 10 điểm':'Kết quả luyện tập'}</h1>
 <p>Đúng ${items.length-missed.length}/${items.length} câu và ý.</p>
 ${exam?'<p>Điểm tham khảo. Mỗi câu A, C đúng được 0,25 điểm. Mỗi nhóm B đúng 1, 2, 3 hoặc 4 ý lần lượt được 0,1 / 0,25 / 0,5 / 1 điểm.</p>':''}
 <div class="row"><button onclick="home()">Trang chủ</button>${missed.length?'<button class="primary" id="retry">Ôn lại '+missed.length+' câu sai</button>':''}</div><br>
 ${items.map((x,i)=>`<details ${hit[i]?'':'open'}><summary>${hit[i]?'✓':'✗'} ${label(i)} · ${x.q}</summary>${explain(x,answers[i])}</details>`).join('')}</article>`
 if(missed.length)document.querySelector('#retry').onclick=()=>start(missed)
}
home()
