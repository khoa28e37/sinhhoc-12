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
 app.innerHTML=`<a id="library" href="de.html"><span>Đề gốc & chuyên đề <small>7 đề thi · Bài 8–11 · 403 câu có lời giải</small></span>→</a><section class="hero">${helix()}<h1>Ôn tập di truyền học</h1>
 <p>Thử sức với 10 câu ngẫu nhiên, rồi xem lời giải sau từng câu.</p>
 <button class="primary" onclick="start(shuffle(bank).slice(0,10))">Luyện nhanh　→</button></section>
 <div class="grid"><section><h2>Luyện theo chủ đề</h2>
 ${names.map((name,t)=>{
 let pool=bank.filter(x=>x.t===t)
 return `<button class="topic" onclick="start(shuffle(bank.filter(x=>x.t===${t})))"><b class="badge">${t?t+7:'ĐB'}</b><span>${name}<small>${pool.filter(x=>state.seen[x.id]).length}/${pool.length} câu và ý đã làm đúng</small></span>›</button>`
 }).join('')}</section><aside><section><h2>Tiến độ luyện nhanh và chủ đề</h2>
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
// Mỗi dòng theo thứ tự ba phương án nhiễu trong questions.js, trước khi xáo trộn.
const hints={
0:['Đảo đoạn vẫn giữ C và chỉ đổi thứ tự các đoạn.','Lặp đoạn phải xuất hiện thêm một bản sao, trong khi C đã biến mất.','Chuyển đoạn tương hỗ cần có sự trao đổi giữa hai NST không tương đồng. Đề chỉ cho thấy mất C.'],
1:['Mất đoạn sẽ làm thiếu một phần, ở đây lại có thêm C.','Đảo đoạn đổi thứ tự nhưng không làm C xuất hiện hai lần.','Thể ba thừa cả một NST. Ở đây chỉ có một đoạn trên NST được lặp lại.'],
2:['Đảo BCD sẽ cho ADCBEFG, trong khi B vẫn ở vị trí thứ hai.','Đảo DEF sẽ cho ABCFEDG, khi đó C vẫn ở vị trí thứ ba.','Đảo BCDE sẽ cho AEDCBFG, làm B đổi vị trí.'],
3:['Đảo đoạn là một đoạn quay ngược ngay trên NST ban đầu.','Tự đa bội làm tăng số bộ NST của cùng loài, còn ở đây hai NST chỉ đổi đoạn.','Nhân đôi cả bộ NST sẽ tăng số lượng NST. Trao đổi đoạn không làm nhân đôi bộ NST.'],
4:['2n − 2 là thiếu hai chiếc, còn thể một chỉ thiếu một chiếc.','2n + 1 là thừa một chiếc, tức thể ba.','3n là ba bộ NST hoàn chỉnh, tức thể tam bội.'],
5:['2n + 1 chỉ thừa một chiếc ở một cặp nên thuộc lệch bội.','4n có bốn bộ NST. Bốn là số chẵn.','2n − 1 là thiếu một chiếc ở một cặp nên thuộc lệch bội.'],
6:['Mất đoạn có thể làm mất các gene trên đoạn đó.','Lặp đoạn làm tăng số bản sao của các gene trên đoạn lặp.','Thể không mất cả một cặp NST, không phải chỉ thay đổi thứ tự gene.'],
7:['Thể tam bội có ba bộ NST hoàn chỉnh. Với n = 7, phải có 3n = 21 NST.','Thể một là thiếu một NST ở một cặp, nên 2n − 1 = 14 − 1 = 13 NST. Đề cho thừa một chiếc.','Thể tứ bội có bốn bộ NST hoàn chỉnh. Với n = 7, phải có 4n = 28 NST.'],
8:['Cây tam bội vẫn mang DNA trong ba bộ NST.','Cây tam bội vẫn nguyên phân để sinh trưởng. Khó khăn chủ yếu xuất hiện khi tạo giao tử.','Tam bội làm tăng số bộ NST, không đồng nghĩa với mất các gene hình thành hạt.'],
9:['3n cần thêm cả một bộ n. Giao tử n + 1 chỉ thừa một chiếc.','2n − 1 cần một giao tử thiếu một chiếc khi giao tử kia bình thường.','2n + 2 cần thừa tổng cộng hai chiếc, nhưng chỉ một giao tử thừa một chiếc.'],
13:['Một nhân tố là phần mỗi giao tử mang theo. Cây con nhận nhân tố từ cả hai bên.','Tính trạng là đặc điểm quan sát được. Mendel dùng nhân tố di truyền để giải thích sự di truyền đặc điểm ấy.','Kiểu hình là kết quả biểu hiện của các tính trạng, không phải đơn vị di truyền.'],
14:['Lai với AA luôn cho con có A nên không phân biệt được AA và Aa qua màu hoa.','Cây Aa cho cả A và a. Trong phép lai phân tích, cây kiểm tra phải chỉ cho a để kiểu hình con phản ánh giao tử của cây cần xét.','Cây tím có thể là AA. Nếu vậy, mọi con đều tím dù cây cần kiểm tra là AA hay Aa.'],
15:['3 : 1 là tỉ lệ kiểu hình khi trội hoàn toàn, còn cách viết này bỏ sót Aa.','Tỉ lệ này ứng với Aa × aa. Trong phép lai đề cho, cả hai bên đều có thể truyền A.','100% Aa xảy ra ở AA × aa. Ở đây cả hai bên có thể cùng truyền A hoặc cùng truyền a.'],
16:['50% là xác suất nhận riêng A hoặc riêng b. Giao tử Ab phải nhận đồng thời cả hai.','75% là xác suất nhận A hoặc b hoặc cả hai, bao gồm cả AB và ab.','12,5% tương ứng ba lần nhân 1/2, trong khi chỉ có hai cặp dị hợp.'],
17:['9 : 3 : 3 : 1 cần cả hai bên cùng dị hợp hai cặp gene trong mô hình này.','3 : 1 thường gặp khi Aa tự thụ và trội hoàn toàn. Ở đây xét hai tính trạng trong phép lai phân tích.','1 : 2 : 1 là tỉ lệ kiểu gene ở Aa × Aa. Ở đây bên aabb chỉ cho một loại giao tử.'],
18:['1/2 là tỉ lệ Aa trong toàn bộ đời con. Đề chỉ xét nhóm có kiểu hình trội.','1/4 là tỉ lệ AA hoặc aa tính riêng trên toàn bộ đời con.','3/4 là tỉ lệ có kiểu hình trội trong toàn bộ đời con. Đây chính là nhóm dùng làm mẫu số.'],
19:['Hai allele giữ bản sắc riêng nên có thể tách nhau khi tạo giao tử.','Khi thụ tinh, NST từ hai giao tử cùng có mặt trong hợp tử.','Tính trội chi phối biểu hiện kiểu hình, không làm gene nhân đôi thêm.'],
22:['Đồng trội biểu hiện đồng thời cả hai đặc điểm. Màu hồng là một màu trung gian.','Nếu trội hoàn toàn, hoa dị hợp sẽ đỏ hoặc trắng như một bên bố mẹ.','Đề cho kiểu gene Rr với hai allele ở cây con. Màu trung gian không phải dấu hiệu truyền qua Y.'],
23:['Nếu Iᴬ át hoàn toàn Iᴮ thì kiểu hình sẽ là nhóm A.','Nếu Iᴮ át hoàn toàn Iᴬ thì kiểu hình sẽ là nhóm B.','Nếu cả hai bất hoạt thì không tạo được đồng thời kháng nguyên A và B.'],
24:['Đa allele nói về số dạng của một gene trong quần thể, không cho biết số tính trạng bị ảnh hưởng.','Tính lặn mô tả cách allele biểu hiện ở thể dị hợp, không cho biết số tính trạng.','Một nhóm liên kết gồm nhiều gene trên cùng NST. Đề chỉ xét một gene.'],
25:['7/16 là phần hoa không đỏ vì thiếu A hoặc B trội.','3/16 ứng với một nhóm như A–bb, thiếu B trội nên không đỏ.','1/16 là xác suất aabb, thiếu cả hai allele trội.'],
26:['90 cm ứng với hai allele trội. BB đóng góp hai allele, còn Aa đóng góp thêm một.','100 cm đòi hỏi bốn allele trội. Trong Aa có một a lặn.','85 cm chỉ tính một allele trội và bỏ sót hai B.'],
29:['Con trai XY đã nhận Y từ bố nên không nhận thêm X từ bố.','Nhận một X từ mỗi bên sẽ tạo XX, trong khi đề cho XY.','Với tổ hợp XY, nguồn gốc của X đã xác định vì mẹ chỉ truyền X và bố đã truyền Y.'],
30:['Gà trống ZZ có hai NST giới tính giống nhau nên chỉ cho tinh trùng mang Z.','Gà trống chỉ truyền Z nên chỉ một giới tạo hai loại giao tử xét theo NST giới tính.','Gà mái có Z và W khác nhau, nên có thể tạo hai loại trứng.'],
31:['Mẹ XX không có Y để truyền cho con trai.','Con gái XX nhận X từ bố, vì vậy không nhận vùng riêng của Y.','Mẹ XX không mang gene nằm trên vùng riêng của Y.'],
32:['Đề đang xét nam XY, chỉ có một X.','Allele vẫn là allele lặn. Điểm khác biệt là nó không có allele cùng locus che lấp.','Không thể gán tính lặn cho toàn bộ gene trên Y. Điều cần xét là Y có bản sao tương ứng hay không.'],
33:['XY là tổ hợp thường gặp ở ruồi giấm đực.','ZW là tổ hợp ở giới cái của hệ ZW, chẳng hạn gà mái.','ZZ là tổ hợp ở giới đực của hệ ZW, chẳng hạn gà trống.'],
34:['Bố chỉ có Xᵃ nên không thể truyền Xᴬ cho con gái.','Mẹ chỉ có Xᴬ nên không thể truyền Xᵃ cho con gái.','XᴬY là con trai nhận Y từ bố. Đề hỏi con gái.'],
35:['25% là khi tính trên tổng số con với xác suất hai giới bằng nhau. Đề đã giới hạn ở con trai.','Mẹ có Xᵃ nên có thể truyền Xᵃ cho con trai.','Mẹ cũng có Xᴬ nên không phải mọi con trai đều nhận Xᵃ.'],
36:['Kết quả của một tính trạng không cho phép suy ra vị trí của mọi gene.','Sự khác nhau giữa các giới chưa chứng minh bố mẹ đồng hợp hay trội.','Với mô hình này, đổi giới của bố mẹ không làm thay đổi tỉ lệ kiểu hình theo giới.'],
40:['Các gene cùng quy định một tính trạng vẫn có thể nằm trên các NST khác nhau.','Tính trội mô tả sự biểu hiện của allele. Vị trí gene mới quyết định nhóm liên kết.','Các gene trên các cặp NST khác nhau thuộc các nhóm liên kết khác nhau.'],
41:['6 là kết quả khi chia đôi 12, nhưng 12 đã là số NST trong một bộ đơn bội.','12 là n. Đề hỏi bộ lưỡng bội gồm hai bộ đơn bội.','48 tương ứng bốn bộ đơn bội, trong khi đề chỉ hỏi hai bộ.'],
42:['Ab và aB là hai tổ hợp mới so với AB/ab. Liên kết hoàn toàn không tạo hai loại này.','aB là tổ hợp mới, còn tổ hợp ab ban đầu lại bị bỏ sót.','NST mang ab cũng đi vào giao tử, nên không thể chỉ có AB.'],
43:['20% là tổng của cả hai loại giao tử tái tổ hợp AB và ab.','40% là tỉ lệ của từng loại giao tử ban đầu Ab hoặc aB.','80% là tổng của hai loại giao tử ban đầu Ab và aB.']
}
function explain(x,v){
 const ok=correct(x,v)
 const hint=hints[x.id]?.[x.options.indexOf(v)-1]
 const reason=!ok&&hint ? `<p>${hint}</p>` : ''
 return `<div class="${ok?'good':'bad'}"><b>${ok?'✓ Chính xác':'Chưa đúng'} · ${x.a}</b>${ok?'':`<p>Bạn chọn <strong>${v}</strong>.</p>`}${reason}<p>${x.why}</p></div>`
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
