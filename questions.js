// Chủ đề | câu hỏi | đáp án đúng | giải thích | ba phương án nhiễu (nếu có)
const bank = `
0|Một NST có trình tự ABCDEFG biến thành ABDEFG. Đây là dạng nào?|Mất đoạn|Đối chiếu từ trái sang phải, chỉ C biến mất. Các đoạn còn lại giữ nguyên thứ tự.|Đảo đoạn|Lặp đoạn|Chuyển đoạn tương hỗ
0|Trình tự ABCDE trở thành ABCCDE. Biến đổi nào đã xảy ra?|Lặp đoạn|Đoạn C xuất hiện thêm một lần, làm tăng số bản sao của các gene trên đoạn đó.|Mất đoạn|Đảo đoạn|Thể ba
0|Từ ABCDEFG thu được ABEDCFG. Đoạn nào bị đảo?|CDE|Đọc ngược CDE được EDC. Hai đầu AB và FG vẫn ở vị trí cũ.|BCD|DEF|BCDE
0|Hai NST không tương đồng trao đổi đoạn cho nhau. Hiện tượng này gọi là gì?|Chuyển đoạn tương hỗ|Hai NST khác cặp cùng nhận đoạn của nhau. Trao đổi chéo thông thường xảy ra giữa các chromatid của cặp tương đồng.|Đảo đoạn|Tự đa bội|Lặp toàn bộ bộ NST
0|Kí hiệu nào chỉ thể một ở loài lưỡng bội?|2n − 1|Một cặp chỉ còn một chiếc, nên tổng số giảm một. Nếu mất cả cặp thì đó là thể không.|2n − 2|2n + 1|3n
0|Trường hợp nào là đa bội lẻ?|3n|Có ba bộ đơn bội nguyên vẹn. Thêm một NST riêng lẻ vào 2n chỉ tạo thể ba.|2n + 1|4n|2n − 1
0|Dạng biến đổi nào thường giữ nguyên số lượng gene nhưng đổi trật tự gene trên một NST?|Đảo đoạn|Một đoạn quay 180° rồi nối lại. Nếu điểm gãy ở giữa các gene, số gene được bảo toàn nhưng thứ tự bị đảo.|Mất đoạn|Lặp đoạn|Thể không
0|Loài 2n = 14 có cá thể mang 8 + 7 NST do thừa một chiếc ở một cặp. Đây là gì?|Thể ba|Có 8 + 7 = 15 NST, tức 2n + 1. Cặp bị thừa có 3 chiếc nên gọi là thể ba.|Thể tam bội|Thể một|Thể tứ bội
0|Vì sao cây tam bội thường ít hạt?|Giảm phân khó tạo giao tử cân bằng|Ba chiếc tương đồng khó phân chia đều về hai cực, nên nhiều giao tử bị mất cân bằng NST.|Tế bào mất toàn bộ DNA|Không thể nguyên phân|Không có gene quy định hạt
0|Giao tử n + 1 kết hợp với giao tử n bình thường tạo hợp tử nào?|2n + 1|Cộng số NST của hai giao tử được n + 1 + n = 2n + 1, tức thể ba.|3n|2n − 1|2n + 2
0|Loài 2n = 24. Thể một có bao nhiêu NST trong tế bào sinh dưỡng?|23|Thể một thiếu đúng một NST. Thay 2n = 24 vào 2n − 1 được 23.
0|Loài 2n = 14. Thể tứ bội có bao nhiêu NST trong tế bào sinh dưỡng?|28|Một bộ có n = 7 chiếc. Bốn bộ có 4 × 7 = 28 chiếc.
0|Loài 2n = 16 có tối đa bao nhiêu dạng thể ba đơn, xét theo cặp bị thừa?|8|Có 8 cặp tương đồng. Mỗi lần chọn một cặp để thừa một chiếc cho một dạng thể ba.
1|Theo Mendel, mỗi tính trạng ở cây đậu Hà Lan do yếu tố nào quy định?|Một cặp nhân tố di truyền|Mỗi bên bố mẹ truyền một nhân tố. Hai nhân tố cùng tồn tại và phân li khi hình thành giao tử.|Một nhân tố duy nhất|Một cặp tính trạng|Toàn bộ kiểu hình
1|Để thực hiện phép lai phân tích cây hoa tím (AA hoặc Aa, A trội hoàn toàn), cần lai với cây nào?|aa|Cây aa chỉ cho a. Nếu xuất hiện cây con aa, cây tím đã cho a nên phải là Aa.|AA|Aa|Bất kì cây hoa tím nào
1|Aa × Aa cho tỉ lệ kiểu gene nào khi phân li bình thường?|1 AA : 2 Aa : 1 aa|Mỗi bên cho A và a với xác suất bằng nhau. Có hai cách tạo Aa, một cách tạo AA và một cách tạo aa.|3 AA : 1 aa|1 Aa : 1 aa|100% Aa
1|AaBb phân li độc lập. Giao tử Ab chiếm bao nhiêu?|25%|Xác suất nhận A là 1/2 và nhận b là 1/2. Nhân hai xác suất độc lập được 1/4.|50%|75%|12,5%
1|AaBb × aabb, phân li độc lập và trội hoàn toàn ở cả hai locus, mỗi gene quy định một tính trạng. Tỉ lệ kiểu hình là gì?|1 : 1 : 1 : 1|Cơ thể dị hợp cho bốn loại giao tử bằng nhau. Bên aabb chỉ cho ab nên mỗi loại giao tử tạo một kiểu hình riêng.|9 : 3 : 3 : 1|3 : 1|1 : 2 : 1
1|Ở Aa × Aa, A trội hoàn toàn. Trong nhóm con có kiểu hình trội, bao nhiêu mang Aa?|2/3|Loại aa khỏi mẫu. Ba phần còn lại gồm một AA và hai Aa, nên mẫu số là 3.|1/2|1/4|3/4
1|Cơ sở tế bào học của quy luật phân li là gì?|Hai NST tương đồng phân li trong giảm phân|Hai allele nằm trên cặp NST tương đồng. Sự phân li bình thường đưa một allele vào mỗi giao tử.|Hai allele hòa trộn|NST biến mất khi thụ tinh|Gene trội nhân đôi nhiều hơn
1|AaBbDd phân li độc lập tạo tối đa bao nhiêu loại giao tử?|8|Ba cặp dị hợp, mỗi cặp có hai cách chọn. Tổng cộng 2³ = 8.
1|AaBb × AaBb phân li độc lập. Kiểu gene aabb chiếm bao nhiêu phần trăm?|6.25|Ở mỗi locus, xác suất đồng hợp lặn là 1/4. Tích bằng 1/16, đổi ra 6,25%.
2|Hoa đỏ RR lai hoa trắng rr cho toàn hoa hồng Rr. Đây là kiểu di truyền nào?|Trội không hoàn toàn|Kiểu dị hợp có màu trung gian. Nếu trội hoàn toàn, Rr sẽ giống một trong hai bố mẹ.|Đồng trội|Trội hoàn toàn|Liên kết Y
2|Vì sao kiểu gene IᴬIᴮ biểu hiện nhóm máu AB?|Iᴬ và Iᴮ đồng trội|Cả kháng nguyên A và B cùng biểu hiện trên hồng cầu, không tạo một dạng trung gian.|Iᴬ át hoàn toàn Iᴮ|Iᴮ át hoàn toàn Iᴬ|Cả hai allele đều bị bất hoạt
2|Một gene ảnh hưởng đồng thời đến nhiều tính trạng được gọi là gì?|Gene đa hiệu|Hãy đếm số gene và số tính trạng. Một gene tác động lên nhiều tính trạng là đa hiệu. Nhiều gene cùng chi phối một tính trạng là tương tác gene.|Gene đa allele|Gene lặn|Nhóm gene liên kết
2|Hoa chỉ đỏ khi có cả A và B trội. AaBb tự thụ, hai gene phân li độc lập. Tỉ lệ đỏ là bao nhiêu?|9/16|A– chiếm 3/4, B– cũng chiếm 3/4. Cần đồng thời cả hai nên nhân được 9/16. Bảy phần còn lại thiếu ít nhất một yếu tố.|7/16|3/16|1/16
2|Mỗi allele trội làm cây cao thêm 5 cm so với aabb cao 80 cm. Cây AaBB cao bao nhiêu?|95 cm|AaBB có một A và hai B. Ba allele trội cộng thêm 15 cm vào mức nền 80 cm.|90 cm|100 cm|85 cm
2|Một locus trên NST thường có 3 allele trong quần thể lưỡng bội. Có tối đa bao nhiêu kiểu gene?|6|Có 3 kiểu đồng hợp và 3 cách chọn hai allele khác nhau. Đổi thứ tự hai allele không tạo kiểu gene mới.
2|Iᴬi × Iᴮi sinh con nhóm máu O với xác suất bao nhiêu phần trăm?|25|Muốn có ii, con phải nhận i từ cả hai bên. Mỗi bên cho i với xác suất 1/2 nên kết quả là 1/4.
3|Ở người, con trai XY nhận NST X từ ai?|Mẹ|Bố truyền Y để tạo tổ hợp XY. Chiếc X còn lại đến từ trứng của mẹ.|Bố|Cả bố lẫn mẹ mỗi người một X|Ngẫu nhiên từ bố hoặc mẹ
3|Ở gà, giới nào tạo hai loại giao tử xét theo NST giới tính?|Gà mái ZW|Gà mái cho trứng Z hoặc W. Gà trống ZZ chỉ cho tinh trùng mang Z.|Gà trống ZZ|Cả hai giới|Không giới nào
3|Ở người, gene chỉ nằm trên vùng riêng của Y thường được truyền theo hướng nào?|Bố cho tất cả con trai|Mọi con trai XY nhận Y của bố. Con gái XX nhận X của bố nên không nhận allele này.|Mẹ cho con trai|Bố cho con gái|Mẹ cho mọi con
3|Vì sao allele lặn trên vùng riêng của X dễ biểu hiện ở nam XY?|Trên Y không có allele tương ứng|Nam chỉ có một bản sao của gene này. Vì vậy không có allele trội cùng locus che lấp allele lặn.|Nam có hai X|Allele lặn biến thành trội|Mọi gene trên Y đều lặn
3|Ở ruồi giấm, kiểu NST giới tính thông thường của ruồi cái là gì?|XX|Ruồi cái XX tạo trứng mang X. Ruồi đực XY tạo hai loại tinh trùng xét theo NST giới tính.|XY|ZW|ZZ
3|Bố XᵃY và mẹ XᴬXᴬ. Kiểu gene của con gái là gì?|XᴬXᵃ|Mọi con gái nhận Xᵃ từ bố và Xᴬ từ mẹ. Y chỉ truyền cho con trai trong phép lai này.|XᴬXᴬ|XᵃXᵃ|XᴬY
3|Mẹ XᴬXᵃ và bố XᴬY. Trong số con trai, tỉ lệ XᵃY là bao nhiêu?|50%|Đã biết con là trai nên chỉ xét hai loại X mẹ truyền. Một nửa trứng mang Xᵃ.|25%|0%|100%
3|Phép lai thuận nghịch cho kết quả khác nhau giữa hai giới. Giả thuyết nào phù hợp để kiểm tra trước?|Gene liên kết với giới tính|Đổi giới của bố mẹ có thể đổi đường truyền X. Cần xét tiếp kiểu gene để kết luận vì phép lai thuận nghịch chỉ là dấu hiệu.|Mọi gene đều nằm trên Y|Hai bố mẹ chắc chắn đồng hợp trội|Gene chắc chắn nằm trên NST thường và trội hoàn toàn, biểu hiện như nhau ở hai giới
3|Bố XᴬY tạo mấy loại tinh trùng xét theo NST giới tính khi giảm phân bình thường?|2|X và Y phân li về các giao tử khác nhau, tạo hai loại là Xᴬ và Y.
3|Mẹ XᴬXᵃ, bố XᴬY. Giả sử hai giới có xác suất bằng nhau, con XᵃY chiếm bao nhiêu phần trăm tổng số con?|25|Con phải nhận Xᵃ từ mẹ và Y từ bố. Hai xác suất đều là 1/2, tích bằng 1/4.
3|Mẹ XᵃXᵃ, bố XᴬY. Trong số con gái, bao nhiêu phần trăm mang Xᵃ?|100|Mọi trứng đều mang Xᵃ. Tất cả con gái nhận thêm Xᴬ từ bố nên đều dị hợp.
4|Các gene thuộc một nhóm liên kết có đặc điểm chung nào?|Cùng nằm trên một NST|Các gene trên cùng NST có xu hướng đi cùng nhau vào giao tử, dù trao đổi chéo có thể đổi tổ hợp allele.|Cùng quy định một tính trạng|Đều là allele trội|Nằm trên các cặp NST khác nhau
4|Loài lưỡng bội có 12 nhóm gene liên kết. Bộ 2n bằng bao nhiêu?|24|Số nhóm liên kết bằng n = 12. Nhân đôi để tìm 2n = 24.|6|12|48
4|Cơ thể AB/ab liên kết hoàn toàn cho các loại giao tử nào?|AB và ab|Không có hoán vị nên giữ hai tổ hợp ban đầu. Ab và aB là giao tử tái tổ hợp.|Ab và aB|AB và aB|Chỉ AB
4|Cơ thể Ab/aB có tần số hoán vị 20%. Giao tử AB chiếm bao nhiêu?|10%|AB và ab là hai loại tái tổ hợp. Chúng chia đều tổng 20%, mỗi loại 10%.|20%|40%|80%
4|Nếu AB/ab có tần số hoán vị 30%, giao tử AB chiếm bao nhiêu phần trăm?|35|Hai loại giao tử liên kết chiếm 100% − 30% = 70%. Mỗi loại chiếm một nửa, tức 35%.
4|Lai phân tích thu được 410 AB, 390 ab, 110 Ab và 90 aB tương ứng với giao tử của cơ thể AB/ab. Tần số hoán vị bằng bao nhiêu phần trăm?|20|Hai nhóm tái tổ hợp có 110 + 90 = 200 cá thể trên tổng 1.000. Lấy 200 chia 1.000 rồi nhân 100.
0|Loài 2n = 14. Cây P có ba chiếc ở cặp số 2, các cặp khác bình thường. P có 15 NST.|Đúng|Có sáu cặp bình thường và một bộ ba, tổng là 6 × 2 + 3 = 15.
0|Loài 2n = 14. Cây P chỉ thừa một chiếc ở cặp số 2. P là thể tam bội.|Sai|P là thể ba, tức 2n + 1. Tam bội cần có ba chiếc ở cả bảy nhóm, tổng 21.
0|Loài 2n = 14. Cây P chỉ thừa một NST ở cặp số 2. P có thể hình thành từ giao tử 8 NST và giao tử 7 NST.|Đúng|Nếu giao tử 8 NST thừa chiếc số 2, kết hợp với giao tử bình thường sẽ tạo đúng bộ NST của P.
0|Loài 2n = 14. Một cây chỉ thừa một chiếc ở cặp số 2 thì mọi gene trên mỗi NST khác cũng tăng số bản sao.|Sai|Chỉ số bản sao các gene trên NST số 2 tăng theo chiếc thừa. Các cặp khác vẫn có hai chiếc.
1|AaBb × AaBb, hai gene phân li độc lập. Mỗi bên cho bốn loại giao tử bằng nhau.|Đúng|Hai cách chọn ở locus A kết hợp với hai cách ở locus B tạo AB, Ab, aB, ab, mỗi loại 1/4.
1|AaBb × AaBb, hai gene phân li độc lập. Có 16 kiểu gene khác nhau ở đời con.|Sai|16 là số ô của bảng lai. Mỗi locus có ba kiểu gene nên chỉ có 3 × 3 = 9 kiểu gene khác nhau.
1|AaBb × AaBb, hai gene phân li độc lập. Xác suất con AaBb là 1/4.|Đúng|Aa có xác suất 1/2 và Bb cũng có xác suất 1/2. Nhân hai xác suất được 1/4.
1|AaBb × AaBb, hai gene phân li độc lập. Xác suất đồng hợp đúng một locus là 1/4.|Sai|Có hai trường hợp loại trừ nhau, đồng hợp A và dị hợp B hoặc ngược lại. Mỗi trường hợp chiếm 1/4, cộng lại được 1/2.
3|Mẹ XᴬXᵃ, bố XᵃY. Mọi con gái đều nhận Xᵃ từ bố.|Đúng|Bố chỉ có một X mang a. Con gái XX bắt buộc nhận chiếc X này.
3|Mẹ XᴬXᵃ, bố XᵃY. Tất cả con trai đều nhận allele a từ bố.|Sai|Bố truyền Y cho con trai. Allele trên vùng riêng của X ở con trai đến từ mẹ.
3|Mẹ XᴬXᵃ, bố XᵃY. Một nửa số con gái dự kiến có kiểu gene XᵃXᵃ.|Đúng|Bố luôn truyền Xᵃ cho con gái. Mẹ truyền Xᵃ với xác suất 1/2.
3|Mẹ XᴬXᵃ, bố XᵃY. Nếu hai giới có xác suất như nhau thì XᴬY chiếm 1/2 tổng số con.|Sai|Phải đồng thời nhận Xᴬ từ mẹ và Y từ bố. Tích 1/2 × 1/2 = 1/4, còn 1/2 chỉ đúng khi xét riêng con trai.
`.trim().split('\n').map((line,id)=>{
 const [topic,q,a,why,...others]=line.split('|')
 const type=others.length?'A':['Đúng','Sai'].includes(a)?'B':'C'
 return {id,t:+topic,q,a,why,type,options:type==='B'?['Đúng','Sai']:[a,...others]}
})
