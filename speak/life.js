// "Đời sống": 30 everyday topics for Talk Shop, one a day, separate from the aviation/data plan.
// Each day: p = 5 phrases [en, vi]; r = role-play (who, acc, ctx, turns as [partner line, task_vi, model answer, key points]);
// s = one-minute talk (st = outline, k = words to use, m = model). Key points accept alternatives with "|".
window.LIFE_WEEKS = ["Tuần 1 · Làm quen, chuyện hằng ngày", "Tuần 2 · Ra ngoài", "Tuần 3 · Việc cần giải quyết, giải trí", "Tuần 4 · Kể chuyện, nêu ý kiến"];
window.LIFE = [
{t:"Làm quen người mới",p:[
 ["Hi, I don't think we've met. I'm Nguyen.","Chào bạn, hình như mình chưa gặp nhau. Mình là Nguyen."],
 ["How do you know Anna?","Bạn quen Anna thế nào?"],
 ["I'm originally from Vietnam, but I travel a lot.","Mình gốc Việt Nam, nhưng hay đi đây đó."],
 ["What do you do for fun?","Lúc rảnh bạn hay làm gì?"],
 ["It was really nice talking to you.","Nói chuyện với bạn vui lắm."]],
 r:{who:"Emma, khách dự tiệc",acc:"gb",ctx:"Bạn gặp Emma ở bữa tiệc sinh nhật của một người bạn chung.",turns:[
 ["Hi there! I don't think we've met. I'm Emma.","Chào lại, nói tên và bạn quen chủ tiệc thế nào.","Hi Emma, nice to meet you. I'm Nguyen. I'm a friend of Anna's from the gym.",["nice to meet you","i'm|my name","friend"]],
 ["Oh, lovely. So where are you from?","Nói bạn đến từ đâu, một điều hay về nơi đó, rồi hỏi lại.","I'm from Vietnam. It's famous for its food and its beaches. How about you?",["vietnam","famous|known","how about you|what about you|and you"]],
 ["I'm from Bristol, but I moved here last year. Sorry, I have to say hello to someone.","Nói rất vui được gặp và hẹn nói chuyện tiếp.","No problem. It was really nice meeting you. Let's talk again later.",["no problem|no worries|of course","nice|great","later|again|soon"]]]},
 s:{st:"Tên, quê → sống ở đâu → thích gì → một điều thú vị về bạn",k:["i'm from|i come from","i live","i like|i enjoy|i love","fun fact|interesting"],m:"Hi, I'm Nguyen. I come from Vietnam and I live in a busy city with my family. In my free time I like cooking, and I enjoy long walks when the weather is cool. A fun fact about me: I drink coffee every single morning, but only the strong Vietnamese kind with condensed milk. I'm always happy to meet new people, so please come and say hello."}},
{t:"Gia đình",p:[
 ["There are four people in my family.","Nhà mình có bốn người."],
 ["I'm very close to my sister.","Mình rất thân với chị gái."],
 ["My parents live in the countryside.","Bố mẹ mình sống ở quê."],
 ["We usually have dinner together on Sundays.","Chủ nhật cả nhà thường ăn tối cùng nhau."],
 ["Do you have any brothers or sisters?","Bạn có anh chị em không?"]],
 r:{who:"Carlos, hàng xóm",acc:"es",ctx:"Carlos hỏi chuyện gia đình khi hai người gặp nhau ở thang máy.",turns:[
 ["Hey, neighbour! Was that your family visiting last weekend?","Nói đúng rồi, bố mẹ bạn lên thăm hai ngày.","Yes, that was my family. My parents came to visit for two days.",["yes|yeah","parents","visit|visiting|came","two days"]],
 ["That's nice. Do you see them often?","Nói bao lâu gặp một lần và cách giữ liên lạc.","Not as often as I'd like. I see them about once a month, but we call each other every week.",["once|twice|every","month","call|talk|text"]],
 ["You should. Family is everything. Do you have brothers or sisters?","Kể về anh chị em (hoặc nói là con một), rồi hỏi lại Carlos.","Yes, I have one older sister. We're very close. What about you?",["sister|brother|only child","older|younger|close|only","what about you|how about you|do you"]]]},
 s:{st:"Nhà có mấy người → mỗi người một câu → bạn giống ai → cả nhà hay làm gì",k:["family","parents|mother|father","close|similar|like my","together"],m:"There are four people in my family: my parents, my sister and me. My father is quiet and loves gardening. My mother talks to everyone and she's a great cook. I think I'm more like my father, but I got my sense of humour from my mum. We don't live in the same city, so when we're together, we cook, we eat too much, and we talk until midnight."}},
{t:"Một ngày của bạn",p:[
 ["I usually get up at half past six.","Mình thường dậy lúc sáu rưỡi."],
 ["It takes me forty minutes to get to work.","Mình đi làm mất bốn mươi phút."],
 ["I try to go to bed before eleven.","Mình cố đi ngủ trước mười một giờ."],
 ["I'm not a morning person.","Mình không phải người dậy sớm giỏi."],
 ["On busy days, I skip breakfast.","Hôm nào bận, mình bỏ bữa sáng."]],
 r:{who:"Priya, bạn học tiếng Anh",acc:"in",ctx:"Priya đang tìm cách sắp xếp thời gian tốt hơn và hỏi thói quen của bạn.",turns:[
 ["I'm always late in the morning. What time do you get up?","Nói giờ dậy và hai việc đầu tiên bạn làm.","I usually get up at half past six. First I make coffee, then I take a shower.",["get up|wake up","first","then"]],
 ["Wow, that's early. And what do you do after work?","Kể buổi tối: ăn, tập, nghỉ.","After work I go for a run. Then I have dinner and watch something with my family.",["after work","dinner|eat","then|before|after that"]],
 ["Any advice for me? I never have enough time.","Đưa một lời khuyên và lý do.","You should prepare your things the night before. It saves a lot of time in the morning.",["should|could|try","night before|earlier|the evening","time"]]]},
 s:{st:"Sáng → ngày → tối → phần bạn thích nhất trong ngày",k:["usually|normally","after that|then","in the evening|at night","favourite|favorite|best"],m:"I usually get up at half past six and make coffee before I look at my phone. It takes me about forty minutes to get to work. I have lunch around noon, and after that I take a short walk because it wakes me up. In the evening I cook something simple and talk with my family. My favourite part of the day is late at night, when it's quiet and I can read."}},
{t:"Sở thích",p:[
 ["I've been learning guitar for two years.","Mình học guitar được hai năm rồi."],
 ["I'm really into cooking these days.","Dạo này mình rất mê nấu ăn."],
 ["It helps me relax after a long day.","Nó giúp mình thư giãn sau một ngày dài."],
 ["How did you get into photography?","Sao bạn lại thích chụp ảnh?"],
 ["I'm not very good at it, but I enjoy it.","Mình làm chưa giỏi nhưng thấy thích."]],
 r:{who:"Lena, bạn cùng lớp vẽ",acc:"de",ctx:"Giờ nghỉ ở lớp học vẽ, Lena bắt chuyện.",turns:[
 ["Your drawing looks great! Have you been doing this for long?","Cảm ơn, nói bạn mới học bao lâu.","Thank you! Not really. I've only been drawing for three months.",["thank","months|weeks|year","i've been|i started"]],
 ["Really? And why did you start?","Nói lý do: muốn thư giãn, bớt nhìn điện thoại.","I wanted to relax and spend less time on my phone. It really helps me.",["relax","less time|phone","helps|because"]],
 ["Same here. Some of us go sketching in the park on Saturdays. Want to join?","Nhận lời và hỏi giờ, chỗ gặp.","I'd love to! What time do you meet, and where exactly?",["love to|sounds great|sure","what time|when","where"]]]},
 s:{st:"Sở thích là gì → bắt đầu thế nào → làm khi nào → vì sao thích",k:["i'm into|i enjoy|i love","i started","usually|every week|on weekends","because|it helps"],m:"I'm really into cooking. I started a few years ago because I was tired of eating the same food every day. At first I burned almost everything, but I kept trying. Now I usually cook on weekends, when I have time to go to the market. I love it because it's creative and you can share the result. It helps me relax, and my friends are happy too."}},
{t:"Hẹn và lên kế hoạch cuối tuần",p:[
 ["Are you free on Saturday afternoon?","Chiều thứ Bảy bạn rảnh không?"],
 ["Do you want to grab a coffee?","Đi uống cà phê không?"],
 ["I'd love to, but I already have plans.","Thích lắm, nhưng mình có hẹn rồi."],
 ["Can we make it a bit later?","Mình dời trễ hơn một chút được không?"],
 ["Let's meet in front of the cinema at seven.","Gặp trước rạp phim lúc bảy giờ nhé."]],
 r:{who:"Tom, bạn thân",acc:"us",ctx:"Tom gọi rủ bạn đi chơi cuối tuần. Bạn bận sáng thứ Bảy.",turns:[
 ["Hey! Do you want to go hiking on Saturday morning?","Từ chối nhẹ: sáng thứ Bảy bận, đề nghị Chủ nhật.","I'd love to, but I'm busy on Saturday morning. How about Sunday instead?",["love to|sounds","busy|have plans","sunday"]],
 ["Sunday works. Should we leave at six?","Nói hơi sớm, đề nghị bảy rưỡi.","Six is a bit early for me. Can we make it half past seven?",["early","can we|could we|how about","seven thirty|half past seven|7 30|730"]],
 ["Fine, sleepyhead. What should we bring?","Đề nghị bạn mang nước và đồ ăn, nhờ Tom lái xe.","I'll bring water and some snacks. Could you drive?",["i'll bring|i can bring","water","could you|can you"]]]},
 s:{st:"Cuối tuần này định làm gì → với ai → chuẩn bị gì → nếu trời mưa thì sao",k:["i'm going to|i'm planning","with","if it rains|if the weather","looking forward"],m:"This weekend I'm going to visit a small town near the sea with two friends. We're planning to leave early on Saturday and come back on Sunday evening. I'm going to book the room, and my friend will drive. If it rains, we'll just find a nice café and play cards. It's been a long month, so I'm really looking forward to it."}},
{t:"Thời tiết và mùa",p:[
 ["It's boiling hot today, isn't it?","Hôm nay nóng kinh khủng nhỉ?"],
 ["It looks like it's going to rain.","Trông như sắp mưa."],
 ["I got caught in the rain yesterday.","Hôm qua mình bị mắc mưa."],
 ["You should take an umbrella, just in case.","Nên mang ô, phòng khi cần."],
 ["What's the weather like in your city?","Thời tiết chỗ bạn thế nào?"]],
 r:{who:"Oliver, bạn sắp sang chơi",acc:"gb",ctx:"Oliver sắp đến Việt Nam và hỏi về thời tiết.",turns:[
 ["I'm coming in July. What's the weather like then?","Nói tháng Bảy nóng, ẩm, hay mưa buổi chiều.","It's hot and humid in July, and it often rains in the afternoon.",["hot","humid","rain|rains|rainy"]],
 ["Oh dear. What should I pack?","Khuyên mang quần áo mỏng, áo mưa, kem chống nắng.","You should pack light clothes, a raincoat and some sunscreen.",["light clothes|t shirts|light","raincoat|umbrella","sunscreen|sun cream"]],
 ["Is there a better time to visit?","Gợi ý một mùa khác và lý do.","Yes, I'd say November. It's cooler and there isn't much rain.",["november|december|october|march|spring|autumn","cooler|cool|dry|nice","rain|because|weather"]]]},
 s:{st:"Nơi bạn có mấy mùa → mùa nào thích nhất → làm gì mùa đó → mùa nào ghét",k:["season|seasons","favourite|favorite|prefer","hot|cold|cool","because"],m:"Where I live there are really only two seasons: the dry season and the rainy season. I prefer the start of the dry season, because the air is cool in the morning and the sky is clear. People go out more, and the streets feel alive. I don't like April at all. It's so hot that you can't walk for ten minutes. On those days I stay inside and drink iced coffee."}},
{t:"Nhà hàng và món ăn",p:[
 ["Could we have a table for two, please?","Cho tôi bàn hai người."],
 ["What do you recommend?","Bạn gợi ý món nào?"],
 ["I'm allergic to peanuts.","Tôi bị dị ứng đậu phộng."],
 ["Excuse me, this isn't what I ordered.","Xin lỗi, đây không phải món tôi gọi."],
 ["Could we get the bill, please?","Cho tôi tính tiền."]],
 r:{who:"Sophie, phục vụ bàn",acc:"fr",ctx:"Bạn ăn tối ở nhà hàng Pháp. Bạn không ăn được hải sản, và món mang ra bị nhầm.",turns:[
 ["Good evening. Are you ready to order?","Hỏi gợi ý và nói bạn dị ứng hải sản.","Almost. What do you recommend? I'm allergic to seafood.",["recommend|suggest","allergic|can't eat","seafood"]],
 ["Then I recommend the roast chicken. And to drink?","Gọi món gà và một chai nước.","I'll have the roast chicken, please, and a bottle of still water.",["i'll have|i'd like|can i have","chicken","water"]],
 ["Here you are. One grilled fish.","Nói nhẹ nhàng là nhầm món, bạn gọi gà, xin đổi.","I'm sorry, but I think there's a mistake. I ordered the chicken. Could you change it, please?",["sorry|excuse me","ordered","chicken","could you|can you"]]]},
 s:{st:"Món bạn thích nhất → có gì trong đó → ăn ở đâu → vì sao nên thử",k:["dish|food","made with|made of|it has","taste|tastes|delicious","should try|must try"],m:"My favourite dish is bun cha. It's grilled pork served with rice noodles, fresh herbs and a sweet and sour sauce. The best place to eat it is a small street restaurant, where you sit on a plastic chair and smell the smoke. It tastes smoky, fresh and a little sweet at the same time. If you visit Vietnam, you should try it for lunch, and go early, because it sells out."}},
{t:"Mua sắm và trả hàng",p:[
 ["I'm just looking, thanks.","Tôi chỉ xem thôi, cảm ơn."],
 ["Do you have this in a larger size?","Cái này có cỡ lớn hơn không?"],
 ["Can I try it on?","Tôi mặc thử được không?"],
 ["Is there a discount if I buy two?","Mua hai cái có giảm giá không?"],
 ["I'd like to return this, please.","Tôi muốn trả lại món này."]],
 r:{who:"Megan, nhân viên cửa hàng",acc:"us",ctx:"Bạn mang đôi giày mua hôm thứ Hai đến trả vì chật.",turns:[
 ["Hi, how can I help you today?","Nói muốn trả đôi giày, lý do quá chật.","Hi, I'd like to return these shoes. They're too small for me.",["return","shoes","too small|too tight|don't fit"]],
 ["No problem. Do you have the receipt?","Nói có hoá đơn, bạn mua hôm thứ Hai và chưa đi.","Yes, here it is. I bought them on Monday and I haven't worn them.",["yes|here","monday","haven't worn|never worn|not worn|haven't used"]],
 ["Great. Would you like a refund or an exchange?","Chọn đổi cỡ lớn hơn; nếu hết thì hoàn tiền.","I'd like to exchange them for a bigger size. If you don't have it, I'd prefer a refund.",["exchange","bigger|larger","refund"]]]},
 s:{st:"Lần mua gần đây → mua gì, giá bao nhiêu → hài lòng không → thích mua online hay ở cửa hàng",k:["bought","cost|paid|price","online","prefer|better"],m:"Last month I bought a pair of headphones online. They cost about sixty dollars, which was half the normal price, so I was a bit worried. But they arrived in two days and the sound is excellent. For clothes, though, I prefer to go to a real shop. I want to touch the material and try things on. Returning things by post takes too much time."}},
{t:"Hỏi đường và chỉ đường",p:[
 ["Excuse me, how do I get to the station?","Xin lỗi, đến nhà ga đi thế nào ạ?"],
 ["Go straight and turn left at the traffic lights.","Đi thẳng, tới đèn giao thông thì rẽ trái."],
 ["It's about a ten-minute walk from here.","Đi bộ từ đây khoảng mười phút."],
 ["You can't miss it.","Bạn sẽ thấy ngay thôi."],
 ["Sorry, I'm not from around here.","Xin lỗi, tôi không phải người ở đây."]],
 r:{who:"Javier, khách du lịch",acc:"es",ctx:"Javier hỏi đường đến bảo tàng. Bảo tàng ở cuối đường, rẽ phải ở ngân hàng, đi bộ 10 phút.",turns:[
 ["Excuse me, do you know how to get to the museum?","Chỉ đường: đi thẳng, rẽ phải ở ngân hàng.","Sure. Go straight down this street and turn right at the bank.",["straight","turn right|right at","bank"]],
 ["Is it far? I'm travelling with my mother.","Nói đi bộ mười phút, hoặc có thể đi xe buýt.","It's about ten minutes on foot. You can also take the bus from over there.",["ten minutes|10 minutes","foot|walk","bus|taxi"]],
 ["Let me repeat: straight, then left at the bank?","Sửa lại: rẽ phải chứ không phải trái, và chúc vui vẻ.","Not left, turn right at the bank. You can't miss it. Enjoy the museum!",["right","not left|no","enjoy|have a"]]]},
 s:{st:"Chỉ đường từ nhà bạn đến một chỗ quen (chợ, quán cà phê): ra cửa → rẽ → mốc dễ nhận → mất bao lâu",k:["go straight|straight","turn left|turn right","next to|opposite|across from","minutes"],m:"Let me tell you how to get from my home to my favourite café. Leave the building and turn left. Go straight for about two hundred metres until you see a small pharmacy. Turn right there and walk past the school. The café is on your left, opposite a bookshop. It has a green door, so you can't miss it. The whole walk takes about seven minutes."}},
{t:"Khách sạn",p:[
 ["I have a reservation under the name Nguyen.","Tôi có đặt phòng tên Nguyen."],
 ["Is breakfast included?","Có bao gồm bữa sáng không?"],
 ["The air conditioning isn't working.","Điều hoà bị hỏng."],
 ["Could I have a late check-out?","Tôi trả phòng trễ được không?"],
 ["Could you call me a taxi, please?","Gọi giúp tôi một chiếc taxi."]],
 r:{who:"Anjali, lễ tân",acc:"in",ctx:"Bạn đến khách sạn lúc tối. Bạn đặt phòng đôi hai đêm, và phòng rất ồn.",turns:[
 ["Good evening, welcome. Do you have a reservation?","Nói có đặt phòng tên bạn, hai đêm.","Yes, I have a reservation under the name Nguyen, for two nights.",["reservation|booking|booked","name|nguyen","two nights"]],
 ["Yes, I found it. Room two one four. Is there anything else you need?","Hỏi giờ ăn sáng và mật khẩu wifi.","Yes, please. What time is breakfast, and what's the wifi password?",["what time","breakfast","wifi|wi fi|internet"]],
 ["Reception, how may I help you?","Gọi xuống: phòng quá ồn, xin đổi phòng yên tĩnh hơn.","Hi, this is room two one four. It's very noisy here. Could I change to a quieter room?",["noisy|noise|loud","could i|can i|is it possible","quieter|quiet|another room"]]]},
 s:{st:"Khách sạn hoặc homestay bạn nhớ nhất → ở đâu, khi nào → tốt hay tệ → có quay lại không",k:["stayed","room","staff|owner|people","would|wouldn't"],m:"Two years ago I stayed in a small hotel in the mountains. The room was simple, but the view was amazing. Every morning the clouds were below us. The owner cooked breakfast herself and told us stories about the village. The only problem was the shower, because the water was cold after nine o'clock. I would definitely go back, but next time I'd shower earlier."}},
{t:"Taxi và phương tiện công cộng",p:[
 ["How much is it to the city centre?","Vào trung tâm hết bao nhiêu?"],
 ["Does this bus go to the old town?","Xe buýt này có đi phố cổ không?"],
 ["You can drop me off here.","Cho tôi xuống đây là được."],
 ["I'm stuck in traffic, I'll be ten minutes late.","Mình kẹt xe, sẽ trễ mười phút."],
 ["Which platform does the train leave from?","Tàu chạy ở sân ga nào?"]],
 r:{who:"Raj, tài xế taxi",acc:"in",ctx:"Bạn đang vội, cần đến ga trước 5 giờ.",turns:[
 ["Hello, where are you going today?","Nói đến ga trung tâm và hỏi mất bao lâu.","To the central station, please. How long will it take?",["station","please","how long"]],
 ["With this traffic, maybe forty minutes.","Nói tàu chạy lúc 5 giờ, hỏi có đường nào nhanh hơn.","My train leaves at five. Is there a faster way?",["train","five|5","faster|quicker|another way"]],
 ["I can take the highway, but there is a toll.","Đồng ý, hỏi tổng tiền và trả bằng thẻ được không.","That's fine. How much will it be in total, and can I pay by card?",["fine|okay|ok|sure","how much","card"]]]},
 s:{st:"Bạn đi lại bằng gì → ưu điểm → nhược điểm → thành phố nên thay đổi gì",k:["motorbike|car|bus|train|bike","traffic","cheap|cheaper|fast|faster|convenient","should"],m:"I go almost everywhere by motorbike. It's cheap, it's fast, and you can park nearly anywhere. The bad side is the traffic. At six in the evening the streets are full, the air is dirty, and when it rains you get completely wet. The city has a new metro line now, and I use it when I can. I think they should build more lines and make the stations easier to walk to."}},
{t:"Đi khám bệnh",p:[
 ["I've had a headache for three days.","Tôi đau đầu ba ngày rồi."],
 ["My throat hurts when I swallow.","Nuốt là họng tôi đau."],
 ["Do I need to take antibiotics?","Tôi có cần uống kháng sinh không?"],
 ["How many times a day should I take it?","Tôi uống mấy lần một ngày?"],
 ["I'm feeling much better, thank you.","Tôi đỡ nhiều rồi, cảm ơn."]],
 r:{who:"Bác sĩ Weber",acc:"de",ctx:"Bạn đi khám vì ho và sốt nhẹ từ thứ Hai.",turns:[
 ["Good morning. What seems to be the problem?","Kể: ho và sốt nhẹ, bắt đầu từ thứ Hai.","I have a cough and a slight fever. It started on Monday.",["cough|coughing","fever|temperature","monday"]],
 ["I see. Are you taking any medicine, or do you have any allergies?","Nói chỉ uống paracetamol, không dị ứng gì.","I'm only taking paracetamol, and I don't have any allergies.",["paracetamol|medicine|pills","don't have|no","allergies|allergy"]],
 ["It's a common virus. Rest, and drink a lot of water.","Hỏi khi nào khỏi và có cần quay lại không.","Okay. When will I feel better, and do I need to come back?",["when|how long","better|recover","come back|see you again"]]]},
 s:{st:"Lần ốm gần nhất → triệu chứng → đã làm gì → rút ra điều gì",k:["sick|ill","fever|cough|headache|pain","medicine|doctor|rest","now i|since then|i learned"],m:"The last time I was sick was in October. It started with a sore throat, and the next day I had a fever and a bad headache. I thought I could keep working, but that was a mistake. After three days I finally saw a doctor. She told me to rest and drink more water. I learned something simple: when your body says stop, you should stop. Now I take the first day off."}},
{t:"Tập luyện và sức khoẻ",p:[
 ["I work out three times a week.","Mình tập ba lần một tuần."],
 ["I'm trying to cut down on sugar.","Mình đang cố bớt đường."],
 ["I've lost two kilos since May.","Từ tháng Năm mình giảm được hai ký."],
 ["My back is killing me.","Lưng mình đau kinh khủng."],
 ["You don't have to run fast, just keep going.","Không cần chạy nhanh, cứ chạy đều là được."]],
 r:{who:"Kate, huấn luyện viên",acc:"gb",ctx:"Buổi đầu ở phòng gym. Bạn ngồi nhiều, hay đau lưng, rảnh tối thứ Ba và thứ Năm.",turns:[
 ["Welcome! What's your main goal?","Nói muốn khoẻ hơn và bớt đau lưng vì ngồi nhiều.","I want to get stronger and have less back pain. I sit all day.",["stronger|fitter|healthier","back","sit|sitting"]],
 ["Very common. Have you done any training before?","Nói trước đây có chạy bộ nhưng đã nghỉ một năm.","I used to run, but I stopped about a year ago.",["used to|before","run|running|jog","stopped|year"]],
 ["All right. How often can you come?","Nói hai buổi một tuần, tối thứ Ba và thứ Năm.","I can come twice a week, on Tuesday and Thursday evenings.",["twice|two times","tuesday","thursday"]]]},
 s:{st:"Bạn đang giữ sức khoẻ thế nào → khó nhất là gì → mẹo của bạn → mục tiêu",k:["exercise|work out|run|walk","difficult|hard|hardest","sleep|eat|food","goal|want to"],m:"I try to keep things simple. I walk for thirty minutes a day and I exercise at home twice a week. The hardest part is not the exercise, it's food. I love sweet drinks, so I only buy them on weekends. I also sleep better when I leave my phone in another room. My goal for this year is to run five kilometres without stopping. Right now I can do three."}},
{t:"Gọi điện và đặt lịch",p:[
 ["Hi, I'm calling to make an appointment.","Chào chị, tôi gọi để đặt lịch hẹn."],
 ["Could you speak a little slower, please?","Chị nói chậm hơn một chút được không?"],
 ["Do you have anything available on Friday?","Thứ Sáu còn chỗ nào không?"],
 ["Let me check my calendar.","Để tôi xem lịch đã."],
 ["Sorry, the line is bad. Could you repeat that?","Xin lỗi, đường truyền kém. Nhắc lại giúp tôi nhé?"]],
 r:{who:"Claire, lễ tân phòng nha",acc:"fr",ctx:"Bạn gọi đặt lịch khám răng. Bạn chỉ rảnh sau 5 giờ chiều.",turns:[
 ["Good morning, City Dental. How can I help?","Nói muốn đặt lịch kiểm tra răng trong tuần này.","Good morning. I'd like to make an appointment for a check-up this week.",["appointment","check up|checkup|dentist|teeth","this week"]],
 ["We have Thursday at two o'clock.","Nói giờ đó đang làm việc, hỏi có giờ nào sau 5 giờ.","I'm sorry, I work until five. Do you have anything after that?",["sorry|unfortunately|can't","work","after"]],
 ["Yes, Thursday at five thirty. Can I have your phone number?","Đọc số 0912 345 678 và xác nhận lại lịch.","It's zero nine one two, three four five, six seven eight. So that's Thursday at five thirty, right?",["zero nine one two|0912|09","thursday","five thirty|5 30|530|half past five"]]]},
 s:{st:"Bạn thích gọi điện hay nhắn tin → vì sao → một cuộc gọi khó bằng tiếng Anh → mẹo của bạn",k:["call|calls|phone","text|message|messages","because","repeat|slowly|slower|write down"],m:"I prefer text messages, because I have time to think before I answer. Phone calls in English are hard for me. I can't see the other person's face, and some people speak very fast. My tip is to write down two or three sentences before I call. And if I miss something, I simply say, sorry, could you repeat that slowly? Nobody has ever been angry about it."}},
{t:"Thuê nhà",p:[
 ["Is the apartment still available?","Căn hộ còn trống không ạ?"],
 ["How much is the rent, and what does it include?","Tiền thuê bao nhiêu và gồm những gì?"],
 ["How much is the deposit?","Tiền cọc bao nhiêu?"],
 ["The kitchen tap is leaking.","Vòi nước bếp bị rò."],
 ["When can I move in?","Khi nào tôi dọn vào được?"]],
 r:{who:"Mr. Harris, chủ nhà",acc:"gb",ctx:"Bạn đi xem căn hộ giá 600 đô một tháng. Bạn muốn giảm giá.",turns:[
 ["So, this is the living room. What do you think?","Khen sáng sủa, hỏi tiền thuê có gồm điện nước không.","It's nice and bright. Does the rent include water and electricity?",["nice|bright|lovely|like","rent","water|electricity|bills"]],
 ["Only water. The rent is six hundred a month.","Nói hơi cao, xin 550 nếu ký một năm.","That's a bit high for me. Would you accept five hundred and fifty if I sign for a year?",["high|expensive|too much","five hundred and fifty|five fifty|550","year"]],
 ["Hmm, five seventy, and you can move in next week.","Đồng ý, hỏi tiền cọc và xin xem hợp đồng trước.","That sounds fair. How much is the deposit, and could I read the contract first?",["fair|good|okay|deal|agree","deposit","contract"]]]},
 s:{st:"Nhà bạn đang ở → điểm thích → điểm chưa thích → ngôi nhà mơ ước",k:["live in|my apartment|my house","kitchen|bedroom|balcony|living room","but|however|problem","dream|would like|one day"],m:"I live in a small apartment on the fourth floor. My favourite part is the balcony, where I grow herbs and drink my morning coffee. The kitchen is tiny, though, so two people can't cook at the same time. The street is also quite noisy in the evening. One day I'd like to have a house with a garden, a big kitchen, and a room full of books. It doesn't need to be large, just quiet."}},
{t:"Ngân hàng và giấy tờ",p:[
 ["I'd like to open an account.","Tôi muốn mở tài khoản."],
 ["What documents do I need?","Tôi cần giấy tờ gì?"],
 ["My card has been blocked.","Thẻ của tôi bị khoá."],
 ["There's a payment here I don't recognise.","Có một khoản thanh toán tôi không nhận ra."],
 ["Where do I sign?","Tôi ký ở đâu?"]],
 r:{who:"Daniel, nhân viên ngân hàng",acc:"us",ctx:"Bạn thấy một khoản 80 đô lạ trên thẻ hôm qua và báo ngân hàng.",turns:[
 ["Thanks for waiting. What can I do for you?","Nói có một khoản 80 đô hôm qua bạn không nhận ra.","There's a payment of eighty dollars from yesterday that I don't recognise.",["payment|charge|transaction","eighty|80","don't recognise|don't recognize|didn't make|not mine"]],
 ["I'm sorry about that. Do you still have your card with you?","Nói vẫn giữ thẻ, xin khoá thẻ ngay.","Yes, I still have it. Could you block it right away, please?",["yes|still have","block|freeze|cancel","right away|now|immediately|please"]],
 ["Done. A new card will take five days.","Hỏi bao giờ được hoàn tiền và có giấy xác nhận không.","Thank you. When will I get my money back, and can I have a confirmation in writing?",["when|how long","money back|refund|refunded","confirmation|writing|email"]]]},
 s:{st:"Kể một lần làm giấy tờ rắc rối → cần gì → chuyện gì xảy ra → khuyên người khác",k:["document|documents|form|passport|paper","had to","finally|in the end","check|make sure|advice"],m:"Last year I had to renew my passport. I filled in the form, waited for an hour, and then the officer told me my photo was too old. So I had to go out, take a new photo, and wait again. In the end it took the whole morning. My advice is simple: check the list of documents the day before, and make sure you have copies of everything."}},
{t:"Gọi hỗ trợ khi đồ hỏng",p:[
 ["My internet has been down since this morning.","Mạng nhà tôi mất từ sáng."],
 ["I've already tried restarting it.","Tôi đã thử khởi động lại rồi."],
 ["It worked fine until yesterday.","Đến hôm qua vẫn chạy tốt."],
 ["Is it still under warranty?","Còn bảo hành không?"],
 ["When can someone come and fix it?","Khi nào có người đến sửa?"]],
 r:{who:"Neha, tổng đài internet",acc:"in",ctx:"Mạng nhà bạn mất từ sáng, đã khởi động lại hai lần. Bạn ở nhà sau 6 giờ tối.",turns:[
 ["Thank you for calling. Please describe the problem.","Nói mạng mất từ sáng nay, đèn đỏ nhấp nháy.","My internet has been down since this morning. There's a red light flashing.",["internet|wifi","since|this morning","red light|light"]],
 ["Have you restarted the router?","Nói đã khởi động lại hai lần mà không được.","Yes, I've restarted it twice, but it still doesn't work.",["twice|two times","but|still","doesn't work|not working|didn't work"]],
 ["Then I will send a technician tomorrow between nine and twelve.","Nói giờ đó đi làm, xin sau 6 giờ tối.","I'll be at work then. Could they come after six in the evening?",["work","could|can|possible","after six|after 6|evening"]]]},
 s:{st:"Kể một món đồ bị hỏng → hỏng thế nào → bạn sửa hay mua mới → bài học",k:["broke|broken|stopped working","tried|fixed|repair","instead|decided","cheaper|worth|expensive"],m:"Last winter my washing machine stopped working in the middle of a wash. There was water everywhere. First I tried to fix it with a video from the internet, and I made it worse. Then I called a repair man. He changed one small part, and it cost twenty dollars. A new machine would be three hundred. So now I always ask for a repair price before I buy something new."}},
{t:"Công nghệ và AI",p:[
 ["I use my phone for almost everything.","Mình dùng điện thoại cho gần như mọi thứ."],
 ["I'm trying to spend less time on screens.","Mình đang cố bớt nhìn màn hình."],
 ["AI saves me a lot of time.","AI giúp mình tiết kiệm nhiều thời gian."],
 ["I wouldn't trust it with everything.","Mình không tin nó trong mọi việc đâu."],
 ["What app can't you live without?","Ứng dụng nào bạn không thể thiếu?"]],
 r:{who:"Jake, bạn cũ",acc:"us",ctx:"Hai người nói chuyện phiếm về AI. Bạn có dùng nhưng vẫn dè dặt.",turns:[
 ["Everybody talks about AI now. Do you actually use it?","Nói có, dùng để dịch và học tiếng Anh.","Yes, I use it to translate things and to practise my English.",["yes|yeah|i use","translate|write","english"]],
 ["Cool. Don't you worry it makes us lazy?","Nêu ý kiến hai mặt: tiện nhưng cần tự nghĩ trước.","A little. It's useful, but I try to think for myself first.",["useful|helpful|convenient","but","think|myself"]],
 ["Fair point. Would you let your kids use it for homework?","Nói được, nhưng có điều kiện, và giải thích.","Yes, but only to explain things. They should still write the answers themselves.",["yes|maybe|no","only|but|if","should|themselves|because"]]]},
 s:{st:"Một công nghệ đổi cuộc sống bạn → trước và sau → mặt trái → bạn dùng thế nào cho tốt",k:["technology|phone|app|ai","before","now","problem|downside|however"],m:"The technology that changed my life the most is the map on my phone. Before that, I got lost all the time and I had to ask strangers. Now I can travel anywhere without fear. The downside is that I don't remember roads any more. If my battery dies, I'm helpless. So sometimes I turn it off on purpose and try to find the way myself. It's slower, but I notice much more."}},
{t:"Phim ảnh",p:[
 ["Have you seen anything good lately?","Dạo này bạn xem phim gì hay không?"],
 ["It's about a man who loses his memory.","Phim kể về một người đàn ông mất trí nhớ."],
 ["I didn't see that ending coming.","Mình không ngờ cái kết đó."],
 ["The acting was great, but it was too long.","Diễn xuất hay nhưng phim dài quá."],
 ["No spoilers, please!","Đừng kể trước nội dung nhé!"]],
 r:{who:"Marta, bạn cùng phòng",acc:"es",ctx:"Tối thứ Sáu, hai người chọn phim để xem. Bạn thích hài, không thích kinh dị.",turns:[
 ["I'm bored. Shall we watch a horror film?","Nói không thích phim kinh dị, đề nghị phim hài.","I don't really like horror films. How about a comedy instead?",["don't like|not a fan|hate|don't really like","how about|what about|can we","comedy|funny"]],
 ["Okay, but it has to be good. What do you suggest?","Gợi ý một phim và nói nội dung một câu.","There's one about two brothers who open a restaurant. It's really funny.",["about|called","who|where","funny|good|great"]],
 ["Sounds fun. You choose the film, so I choose the food. Pizza?","Đồng ý, xin thêm món khác và rủ bắt đầu lúc 8 giờ.","Deal! Let's get some fries too, and start at eight.",["deal|sure|great|sounds good","fries|salad|drinks|too|also","eight|8"]]]},
 s:{st:"Phim bạn thích → kể về ai, chuyện gì (không lộ kết) → vì sao thích → ai nên xem",k:["film|movie","about","character|characters|story|actor","recommend"],m:"One film I really like is about an old man who travels across the country to visit his brother. They haven't talked for ten years. Not much happens, but every conversation feels real. The main character is stubborn and funny, and he reminds me of my grandfather. I like it because it's quiet, and it made me call my family that night. I'd recommend it to anyone who is tired of action films."}},
{t:"Mạng xã hội và tin tức",p:[
 ["I scroll too much before bed.","Mình lướt điện thoại quá nhiều trước khi ngủ."],
 ["Did you hear about what happened?","Bạn nghe chuyện gì xảy ra chưa?"],
 ["I'm not sure that's true.","Mình không chắc chuyện đó đúng."],
 ["Where did you read that?","Bạn đọc ở đâu vậy?"],
 ["I deleted the app for a month.","Mình xoá ứng dụng đó một tháng."]],
 r:{who:"Ben, đồng nghiệp",acc:"gb",ctx:"Ben kể một tin giật gân đọc trên mạng. Bạn nghi ngờ.",turns:[
 ["Did you hear? They say coffee will disappear in five years!","Tỏ ý nghi ngờ và hỏi đọc ở đâu.","Really? I'm not sure that's true. Where did you read that?",["really|not sure|doubt","true","where"]],
 ["Er, somebody shared it in a group.","Khuyên nên kiểm tra nguồn trước khi chia sẻ.","You should check the source before you share it. A lot of posts are fake.",["should","check|source","share|fake|believe"]],
 ["You're right. How do you follow the news?","Nói cách của bạn: đọc một hai trang tin tin cậy mỗi sáng.","I read one or two news sites I trust every morning, and I don't read the comments.",["read|watch|listen","trust|reliable|site|sites","morning|every day|evening"]]]},
 s:{st:"Bạn dùng mạng xã hội thế nào → lợi → hại → quy tắc của bạn",k:["social media|facebook|instagram|tiktok|youtube","on the one hand|good|useful","on the other hand|bad|but","rule|limit|try to"],m:"I use social media every day, mostly to keep in touch with old friends. On the one hand, it's useful. I find events, recipes and news very quickly. On the other hand, it steals my time. I open the app for one minute, and half an hour is gone. So I have two rules. I don't use my phone at the table, and I never read the comments after ten at night. I sleep much better now."}},
{t:"Thể thao",p:[
 ["Did you watch the match last night?","Tối qua bạn có xem trận đấu không?"],
 ["We lost two one in the last minute.","Tụi mình thua hai một ở phút cuối."],
 ["They deserved to win.","Họ xứng đáng thắng."],
 ["I used to play football at school.","Hồi đi học mình hay đá bóng."],
 ["Who do you support?","Bạn cổ vũ đội nào?"]],
 r:{who:"Lukas, bạn chơi cầu lông",acc:"de",ctx:"Lukas rủ bạn đánh giải phong trào. Bạn lâu rồi không chơi.",turns:[
 ["We need one more player for the tournament. Are you in?","Nói muốn tham gia nhưng sáu tháng rồi chưa chơi.","I'd like to, but I haven't played for six months.",["like to|love to|want to","haven't played|didn't play|not played","six months"]],
 ["No problem, we can practise. When are you free?","Đề nghị hai buổi và hỏi có cần mang vợt.","I'm free on Wednesday and Saturday. Should I bring my own racket?",["free|available","wednesday|saturday|monday|tuesday|thursday|friday|sunday","racket|racquet|bring"]],
 ["Yes, bring it. By the way, the other team is really strong.","Trả lời lạc quan, nói quan trọng là vui.","That's okay. We'll do our best, and the main thing is to have fun.",["okay|fine|don't worry|no problem","best|try","fun|enjoy"]]]},
 s:{st:"Môn bạn thích → chơi hay xem → một kỷ niệm → thể thao dạy bạn điều gì",k:["play|playing|watch","team|player|match|game","remember|once|when i was","learned|teaches|taught"],m:"I don't play much sport now, but I love watching football. I remember one night when our national team won an important match. Everybody ran into the street. Strangers were hugging, and people were hitting pots and pans. I didn't sleep until three. When I was at school I played too, but I was always the goalkeeper. It taught me to stay calm, even when everyone is shouting at you."}},
{t:"Kể chuyện tuổi thơ",p:[
 ["When I was a kid, I used to climb trees.","Hồi nhỏ mình hay trèo cây."],
 ["I grew up in a small village.","Mình lớn lên ở một ngôi làng nhỏ."],
 ["I got into trouble at school once.","Có lần mình bị phạt ở trường."],
 ["We didn't have much, but we were happy.","Nhà không dư dả nhưng vui."],
 ["That brings back memories.","Chuyện đó làm mình nhớ lại ngày xưa."]],
 r:{who:"Hannah, bạn mới",acc:"us",ctx:"Hannah xem ảnh hồi nhỏ của bạn và hỏi chuyện.",turns:[
 ["Oh, is that you? How old were you?","Nói bảy tuổi, ảnh chụp ở nhà ông bà.","Yes, that's me. I was seven. It was at my grandparents' house.",["yes|that's me","seven|7","grandparents"]],
 ["So cute! What were you like as a child?","Tả tính cách hồi nhỏ và một ví dụ.","I was shy but very curious. I used to take my toys apart to see inside.",["i was","used to|always|often","shy|curious|quiet|naughty|noisy|funny"]],
 ["Ha! What do you miss most about that time?","Nói điều bạn nhớ nhất và vì sao.","I miss the long summers, because we played outside until dark.",["miss","because|when","played|play|summer|summers|food|friends"]]]},
 s:{st:"Khi đó mấy tuổi, ở đâu → chuyện gì xảy ra → cảm giác → bây giờ nghĩ lại",k:["when i was","used to|one day","felt|scared|happy|surprised","now|looking back"],m:"When I was eight, I lived near a river, and my mother told me never to swim alone. One day I went anyway with my cousin. We had a great time until we saw that someone had taken our clothes. We had to walk home in wet underwear, and the whole village laughed. I felt so embarrassed. Later I found out that my mother had taken them. Looking back, it was the best lesson ever."}},
{t:"Kỷ niệm du lịch",p:[
 ["Have you ever been to Japan?","Bạn từng đến Nhật chưa?"],
 ["The best part was the food.","Hay nhất là đồ ăn."],
 ["We missed our train and had to wait two hours.","Tụi mình lỡ tàu và phải đợi hai tiếng."],
 ["It was worth every penny.","Đáng từng đồng."],
 ["I'd go back in a heartbeat.","Có dịp là mình quay lại ngay."]],
 r:{who:"Pierre, người ngồi cạnh trên tàu",acc:"fr",ctx:"Trên tàu, Pierre bắt chuyện về du lịch.",turns:[
 ["You look like a traveller. What's the best place you have visited?","Nói một nơi và một điều đáng nhớ.","I think Hoi An, in the middle of Vietnam. At night the whole town is full of lanterns.",["i think|the best|my favourite|i loved","in|the","night|beautiful|food|people|full"]],
 ["Beautiful. Did anything go wrong on the trip?","Kể một rắc rối: mưa to, mất điện, và cách xoay xở.","Yes, there was a big storm and we lost electricity. So we had dinner with candles.",["yes|storm|rain|lost|missed","so|then|but","we|i"]],
 ["That sounds romantic! Where will you go next?","Nói nơi muốn đến tiếp và lý do.","I'd like to see the north of Spain, because I love mountains and good food.",["i'd like|i want|i'm planning|i hope","because","to"]]]},
 s:{st:"Đi đâu, với ai → khoảnh khắc nhớ nhất → rắc rối → có nên đi không",k:["went|travelled|traveled|trip","best|amazing|favourite|favorite","unfortunately|problem|lost|missed","recommend|worth|go back"],m:"Three years ago I went to the mountains in the north with two friends. We rode motorbikes for four days. The best moment was early in the morning, when the clouds opened and we suddenly saw the whole valley. Unfortunately, on the last day my bike broke down in the rain. A farmer helped us and gave us hot tea. We didn't speak the same language, but we laughed a lot. It was worth every kilometre."}},
{t:"Văn hoá Việt Nam và Tết",p:[
 ["Tet is the most important holiday in Vietnam.","Tết là dịp lễ quan trọng nhất ở Việt Nam."],
 ["Families clean the house and cook together.","Gia đình dọn nhà và nấu ăn cùng nhau."],
 ["Children get lucky money in red envelopes.","Trẻ con được lì xì trong phong bao đỏ."],
 ["It's polite to take off your shoes.","Cởi giày ra là lịch sự."],
 ["You should try sticky rice cake.","Bạn nên thử bánh chưng."]],
 r:{who:"Grace, bạn người Mỹ",acc:"us",ctx:"Grace được mời đến nhà bạn dịp Tết và hỏi phong tục.",turns:[
 ["I'm so excited! But what exactly is Tet?","Giải thích Tết: năm mới âm lịch, gia đình sum họp.","It's the Lunar New Year. Everyone goes home to be with their family.",["lunar new year|new year","family|families","home|together"]],
 ["What should I bring?","Gợi ý trái cây hoặc bánh, và đừng mang quá đắt.","Some fruit or a box of cookies is perfect. Please don't buy anything expensive.",["fruit|cookies|flowers|cakes|sweets","perfect|good|fine|nice|enough","don't|not"]],
 ["Is there anything I shouldn't do?","Nói một điều kiêng: đừng quét nhà ngày mùng Một, và lý do.","Yes, don't sweep the floor on the first day. People believe you sweep the luck away.",["don't|shouldn't","sweep|clean|broom|break","luck|lucky"]]]},
 s:{st:"Một lễ hoặc phong tục → khi nào → mọi người làm gì → nó có ý nghĩa gì với bạn",k:["holiday|festival|tradition","families|family|people","usually|always|every year","important|means|special"],m:"The most important holiday in my country is Tet, the Lunar New Year. It's usually at the end of January or in February. In the week before, people clean the house, buy flowers and cook sticky rice cakes, sometimes all night. On the first day, everyone wears new clothes and visits grandparents. Children get lucky money. For me it means one thing: the whole family sits at the same table, and nobody is in a hurry."}},
{t:"Môi trường",p:[
 ["The air quality is getting worse.","Chất lượng không khí ngày càng tệ."],
 ["I always bring my own bag.","Mình luôn mang túi riêng."],
 ["We throw away too much plastic.","Chúng ta vứt quá nhiều nhựa."],
 ["Small changes add up.","Thay đổi nhỏ cộng lại thành lớn."],
 ["It's not only the government's job.","Đó không chỉ là việc của chính phủ."]],
 r:{who:"Ingrid, tình nguyện viên",acc:"de",ctx:"Ingrid mời bạn tham gia dọn rác ở công viên.",turns:[
 ["Hi! Do you have a minute to talk about plastic waste?","Đồng ý, nói bạn cũng lo vì sông gần nhà nhiều rác.","Sure. I'm worried about it too. The river near my home is full of rubbish.",["sure|yes|okay","worried|worry|problem","river|rubbish|trash|garbage|plastic"]],
 ["What do you already do at home?","Kể hai việc bạn làm.","I bring my own bag to the shop, and I don't buy bottled water any more.",["bag|bottle|bottles|recycle","and|also","don't|less|own|stopped"]],
 ["Wonderful. We clean the park on Sunday. Can you help?","Nhận lời, hỏi giờ và cần mang gì.","Yes, I'd be happy to help. What time does it start, and what should I bring?",["happy|love|yes|sure","what time|when","bring"]]]},
 s:{st:"Vấn đề môi trường nơi bạn sống → nguyên nhân → bạn làm gì → đề xuất một điều",k:["pollution|plastic|air|waste|rubbish|trash","because|because of|caused by","i try|i use|i don't","should|could"],m:"The biggest environmental problem in my city is the air. Some mornings you can't see the buildings at the end of the street. I think it's mostly because of traffic and burning waste. I try to do my part. I take the bus twice a week and I don't use plastic cups. But personal choices aren't enough. The city should plant more trees and make public transport cheaper than parking."}},
{t:"Học hành và học tiếng Anh",p:[
 ["I've been learning English for years.","Mình học tiếng Anh nhiều năm rồi."],
 ["I understand more than I can say.","Mình hiểu nhiều hơn nói được."],
 ["I learn best by doing.","Mình học tốt nhất khi được làm."],
 ["What's the best way to remember new words?","Cách nào nhớ từ mới tốt nhất?"],
 ["Don't be afraid of making mistakes.","Đừng sợ mắc lỗi."]],
 r:{who:"Fiona, giáo viên tiếng Anh",acc:"gb",ctx:"Buổi tư vấn đầu tiên trước khóa học.",turns:[
 ["Tell me, what's the hardest part of English for you?","Nói khó nhất là nghe người nói nhanh và nói trôi chảy.","Understanding fast speech is the hardest part. I also stop a lot when I speak.",["listening|understanding|understand|fast","speak|speaking","hardest|difficult|hard|problem"]],
 ["That's very common. How do you practise now?","Kể cách luyện: mỗi ngày bao lâu, làm gì.","I practise for about thirty minutes a day. I repeat short sentences and record myself.",["minutes|hour|every day|a day","repeat|record|listen|watch|speak"," practise|practice|i "]],
 ["Excellent. What would you like to be able to do in three months?","Nêu mục tiêu cụ thể, đo được.","I'd like to talk for five minutes without stopping, and understand most of a meeting.",["i'd like|i want|my goal","minutes|without|most","talk|speak|understand"]]]},
 s:{st:"Một điều bạn đang học → vì sao → cách học → khó khăn và tiến bộ",k:["learning|learn|study","because|so that","practise|practice|every day","improve|improved|better|progress"],m:"I'm learning English, and I've been learning it for a long time. At school we only studied grammar, so I could read, but I couldn't speak. Now I practise every day for half an hour. I listen to one short sentence, repeat it, and record my voice. At first I hated hearing myself. But last week I listened to an old recording, and I could hear the difference. I still make mistakes, but I don't stop any more."}},
{t:"Cân bằng công việc và cuộc sống",p:[
 ["I've been working late all week.","Cả tuần này mình làm về muộn."],
 ["I need to learn to say no.","Mình cần học cách từ chối."],
 ["I don't check email after dinner.","Ăn tối xong mình không xem email."],
 ["You look tired. Is everything okay?","Trông bạn mệt. Có ổn không?"],
 ["Let's take a break.","Nghỉ một chút đi."]],
 r:{who:"Isabel, bạn thân",acc:"es",ctx:"Isabel thấy bạn mệt mỏi và lo cho bạn.",turns:[
 ["You look exhausted. What's going on?","Nói cả tuần làm muộn và ngủ không ngon.","I've been working late all week, and I'm not sleeping well.",["working|work","late|week","sleep|sleeping|slept|tired"]],
 ["That's not good. Can you talk to your boss?","Nói bạn định nói chuyện ngày mai, xin bớt việc.","Yes, I'm going to talk to her tomorrow. I'll ask if we can move one deadline.",["tomorrow|monday|next week","talk|ask|tell","deadline|less|help|work"]],
 ["Good. And this weekend, no laptop! Promise?","Hứa, và rủ Isabel làm một việc gì đó.","I promise. Do you want to go for a walk on Sunday?",["promise|okay|deal","do you want|would you like|let's|shall we","sunday|saturday|weekend"]]]},
 s:{st:"Bạn có cân bằng không → điều gì làm bạn mệt → bạn nghỉ ngơi thế nào → một thay đổi muốn làm",k:["balance","stress|stressed|tired|busy","relax|rest|free time","i want to|i'd like to|i'm going to"],m:"To be honest, my work-life balance isn't great. When I'm busy, I forget to eat lunch, and I think about problems in bed. What makes me tired is not the work itself, it's never stopping. To relax, I cook or walk without my phone. I'd like to change one thing this year. I'm going to finish at six, at least three days a week. The work will still be there in the morning."}},
{t:"Tiền bạc và tiết kiệm",p:[
 ["I'm saving up for a new laptop.","Mình đang để dành mua laptop mới."],
 ["I can't afford it right now.","Giờ mình chưa đủ tiền mua."],
 ["I spend too much on eating out.","Mình tốn quá nhiều tiền ăn ngoài."],
 ["Let's split the bill.","Chia tiền nhé."],
 ["Can I pay you back on Friday?","Thứ Sáu mình trả lại bạn được không?"]],
 r:{who:"Arjun, bạn cùng nhà",acc:"in",ctx:"Hai người bàn cách giảm chi tiêu chung.",turns:[
 ["We spent too much this month. Any ideas?","Đề nghị nấu ăn ở nhà nhiều hơn, ăn ngoài một lần một tuần.","Let's cook at home more and eat out only once a week.",["cook|cooking","home","once a week|less|only"]],
 ["Okay. And what about the electricity bill?","Đề nghị tắt điều hoà khi ra ngoài, dùng quạt ban đêm.","We should turn off the air conditioning when we go out, and use a fan at night.",["turn off|switch off","air conditioning|air con|ac|lights","fan|when we|night"]],
 ["Agreed. By the way, can you lend me fifty dollars until Friday?","Từ chối lịch sự hoặc cho mượn một phần, có lý do.","I can lend you twenty, but not fifty. I have to pay my rent this week.",["lend|sorry|can't|can","but|because","rent|pay|twenty|afford"]]]},
 s:{st:"Bạn là người tiêu hay để dành → khoản tốn nhất → mẹo tiết kiệm → nếu có thêm tiền sẽ làm gì",k:["spend|spending","save|saving","if i had|would","month|every month"],m:"I think I'm somewhere in the middle. I don't buy many clothes, but I spend too much on coffee and food. My trick is simple. On the day I get paid, I move some money into another account, and I pretend it doesn't exist. I save a little every month that way. If I had more money, I would travel with my parents while they are still healthy. That's worth more than a new phone."}},
{t:"Phỏng vấn xin việc",p:[
 ["Thank you for taking the time to meet me.","Cảm ơn anh chị đã dành thời gian gặp tôi."],
 ["One of my strengths is staying calm.","Một điểm mạnh của tôi là giữ bình tĩnh."],
 ["I'm looking for a new challenge.","Tôi đang tìm thử thách mới."],
 ["Could you tell me more about the team?","Anh chị nói thêm về đội được không?"],
 ["When can I expect to hear from you?","Khi nào tôi có thể nhận phản hồi?"]],
 r:{who:"Ms. Taylor, nhà tuyển dụng",acc:"us",ctx:"Phỏng vấn chung cho một vị trí bạn muốn. Trả lời ngắn, có ví dụ.",turns:[
 ["Thanks for coming in. Tell me about a problem you solved.","Kể theo thứ tự: vấn đề, bạn làm gì, kết quả.","A customer was very angry about a late delivery. I called him every day until it arrived, and he stayed with us.",["problem|customer|project|team|late","i called|i asked|i fixed|i made|i talked|i found|i ","result|stayed|finally|solved|happy|time"]],
 ["Nice. And what is your biggest weakness?","Nêu một điểm yếu thật và cách bạn đang sửa.","I sometimes take on too much work. Now I write a list and ask for help earlier.",["sometimes|weakness|not very","now|so|learning","help|list|practise|practice|improve|better"]],
 ["Good answer. Do you have any questions for me?","Hỏi hai câu: về đội và bước tiếp theo.","Yes, two. What does a normal day look like, and what are the next steps?",["what|how","team|day|role|company","next steps|hear|when"]]]},
 s:{st:"Bạn là ai → điểm mạnh kèm ví dụ → vì sao muốn việc này → câu kết",k:["experience|years","good at|strength|strengths","for example|once|last year","this job|this role|this company|your team"],m:"Thank you for having me. I have six years of experience, and I've always worked in small teams. I'm good at explaining difficult things in a simple way. For example, last year I trained four new colleagues, and they all worked alone after a month. I'm interested in this role because I want to work with customers more directly. I learn fast, I ask questions, and I finish what I start. I'd love to join your team."}},
{t:"Mục tiêu và tương lai",p:[
 ["In five years, I see myself living by the sea.","Năm năm nữa mình thấy mình sống gần biển."],
 ["I haven't decided yet.","Mình chưa quyết định."],
 ["I've always wanted to learn to dive.","Mình luôn muốn học lặn."],
 ["What's stopping you?","Điều gì đang cản bạn?"],
 ["One step at a time.","Từng bước một thôi."]],
 r:{who:"Emma, người bạn gặp Ngày 1",acc:"gb",ctx:"Gặp lại Emma sau một tháng. Lần này thử nói không nhìn gợi ý.",turns:[
 ["Hello again! Your English sounds different. What have you been doing?","Kể 30 ngày qua bạn luyện gì, thấy khác thế nào.","Thanks! I've been practising every day for thirty days. I still make mistakes, but I speak more easily now.",["practising|practicing|practised|practiced|speaking","every day|thirty|30|month","now|easier|easily|better|more"]],
 ["I can hear that. So what's next?","Nói mục tiêu ba tháng tới và bước đầu tiên.","In the next three months, I want to have a real conversation in English every week. First, I'm going to join a club.",["i want|i'd like|my goal|i'm going to","months|week|year","first|start"]],
 ["Brilliant. Want to practise with me on Thursdays?","Nhận lời và đề nghị giờ, chỗ.","I'd love that! How about seven o'clock at the café near the station?",["love|great|yes|perfect","how about|let's|can we","seven|six|eight|o'clock|café|cafe"]]]},
 s:{st:"Một mục tiêu → vì sao quan trọng → ba bước → bạn sẽ thấy thế nào khi đạt được",k:["goal|want to|dream","important|because","first","in five years|one day|when i"],m:"My biggest goal is to speak English without translating in my head. It's important to me because I want to make friends anywhere, not only at work. First, I'm going to keep speaking every day, even for ten minutes. Second, I'll find a partner and talk every week. Third, I'll travel alone for a few days and use only English. One day I want to tell a joke in English and hear people laugh. That's when I'll know I've made it."}}
];
