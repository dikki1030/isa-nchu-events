// NCHU degree students. Update the intake dates and document links together.
(()=>{
const guide=document.querySelector('.arrival-guide');
if(!guide)return;
const handbook='https://oia.nchu.edu.tw/images/File/04_Current_Student/4-1-International-Degree-and-Dual-Degree-Students/4-1-1-1-before-arrival-en/2026_Fall_Student_Handbook-compressed.pdf',schedule='https://oia.nchu.edu.tw/images/File/04_Current_Student/4-1-International-Degree-and-Dual-Degree-Students/4-1-1-1-before-arrival-en/2027_Spring_Important_Schedulenew.pdf',after='https://oia.nchu.edu.tw/index.php/4-current-student-en/4-1-international-degree-and-dual-degree-students-en/4-1-1-new-degree-students-en/4-1-1-2-after-arrival-en';
const questions=[
 [
  "Arrival",
  "When and where do I report for Spring 2027?",
  "On 18 February, 9–11 am, go to the third meeting room on floor 3 of the Administration Building. Visit your department office next. Registration closes on 5 March. All times are Taiwan time.",
  0
 ],
 [
  "Arrival",
  "Which documents go in my carry-on?",
  "Pack your admission letter, verified diploma and transcript, passport and visa. Bring a copy of each, including both passport information and visa pages, and two 2-inch photos. Check the schedule for additional copies if you already have an ARC, insurance card or scholarship certificate.",
  0
 ],
 [
  "Arrival",
  "What if I have a provisional degree from India?",
  "The registration list calls for a verified diploma. If your final certificate is pending, email OIA with your program, intake and expected issue date. Ask which substitute they can accept and when the verified original is due. Get written confirmation before relying on a provisional certificate.",
  0
 ],
 [
  "Arrival",
  "Where is orientation and what should I bring?",
  "Confirm the date with OIA before planning travel. The spring registration guide lists 19 February, 2–4 pm in the library’s seventh-floor International Conference Hall. The <a href='https://oia.nchu.edu.tw/images/File/04_Current_Student/4-1-International-Degree-and-Dual-Degree-Students/4-1-1-1-before-arrival-en/NCHU_Calendar_for_115-2.pdf'>academic calendar</a> lists degree orientation on 18 February. Check your latest welcome email. Take the papers you received at registration, personal information form, a pen and the digital handbook.",
  0
 ],
 [
  "Housing",
  "When can I collect my dorm key? What if I arrive late?",
  "Spring check-in runs 15–16 February, 8:30 am–5:30 pm. For a flight outside those hours, contact <a href=\"mailto:intldormitory@nchu.edu.tw\">intldormitory@nchu.edu.tw</a> before you travel. Include your assigned building and expected arrival time. Confirm access before booking a late transfer.",
  0
 ],
 [
  "Housing",
  "What address can I show a taxi driver?",
  "For the international dorm, show <strong lang=\"zh-Hant\">台中市南區興大路145號 中興大學學生宿舍</strong>. Add 禮齋 for Li-Zhai or 仁齋 for Ren-Zhai if that matches your assignment. Allow for a transfer with luggage. The walk from Taichung Railway Station takes around 40 minutes.",
  39
 ],
 [
  "Housing",
  "Can I cook, do laundry or find a prayer room?",
  "The dorm guide lists kitchens on 1F in Ren-Zhai and B1 in Li-Zhai, laundry on floors 1–4 and a prayer room in Ren-Zhai B1. Check opening hours and permitted appliances with the service desk.",
  58
 ],
 [
  "Housing",
  "Can I cancel my room if I rent outside campus?",
  "Email the dorm office early and ask for the cancellation deadline and refund amount in writing. Charges depend on timing. After the deadline, you may need to visit the desk and pay before applying for a refund.",
  -1
 ],
 [
  "Registration",
  "How do I get my student ID card?",
  "Pay outstanding fees before 22 February, select courses and update your student affairs record. Submit your ARC and postal account information through the official OIA upload link in the schedule. Collect the card from OIA on floor 3 of the Administration Building once cleared.",
  0
 ],
 [
  "Registration",
  "Where do I start my ARC application?",
  "Use the National Immigration Agency student application system linked by OIA. Prepare your passport, visa page, admission letter and recent photo. Confirm the documents and deadline for your entry status with OIA. Keep identity documents out of group chats.",
  -2
 ],
 [
  "Registration",
  "Where and when is the new student health check?",
  "The spring schedule lists Taichung Hospital from 18 February to 5 March. Already had a visa medical exam? Confirm with OIA whether you still need the campus examination before skipping it.",
  0
 ],
 [
  "Money",
  "What do I need for a post office account?",
  "Bring copies of your ARC and passport information and visa pages. Complete the account and CRS forms, sign them and prepare NT$100 for the opening deposit. Keep the passbook for your student record.",
  0
 ],
 [
  "Money",
  "Will my scholarship pay for my first weeks?",
  "Plan for a gap before the first payment. OIA warns that account setup can push university payments back by at least two months. Check your award letter and budget separately for housing, food, transport and any unpaid fees.",
  34
 ],
 [
  "Money",
  "Why do I still have a bill with a tuition waiver?",
  "Compare your award letter with each charge. Housing, insurance and internet can be separate. Ask OIA to confirm any disputed line before the payment deadline.",
  -2
 ],
 [
  "Courses",
  "When can I select classes as a first-year or graduate student?",
  "The <a href='https://oia.nchu.edu.tw/images/File/04_Current_Student/4-1-International-Degree-and-Dual-Degree-Students/4-1-1-1-before-arrival-en/NCHU_Calendar_for_115-2.pdf'>spring academic calendar</a> lists primary selection on 15–19 February for undergraduates and 15–17 February for graduates. Add/drop runs 22–26 February for undergraduates and 22–28 February for graduates. The new student schedule differs, especially for graduate students. Ask the <a href='mailto:course@dragon.nchu.edu.tw'>curriculum office</a> about your intake before 15 February and check the portal for your exact time.",
  -1
 ],
 [
  "Courses",
  "My course is full. Is instructor approval enough?",
  "Ask the lecturer for permission to add the class. After approval, return to course selection, add it yourself and verify that it appears in your registered timetable.",
  45
 ],
 [
  "Courses",
  "Can I take Mandarin for credit?",
  "Look up Practical Chinese in the elective listings. Check the level, course code and your department’s credit rules before enrolling.",
  47
 ],
 [
  "Campus life",
  "How can I meet other Indian students before arrival?",
  "<a href=\"https://chat.whatsapp.com/J803eDKNnQ3K01yeIHb7fl\">Join ISA on WhatsApp</a>. Share your program and arrival month. Ask if someone from your department can show you the route from the dorm to your first class.",
  null
 ],
 [
  "Campus life",
  "How can I ask about vegetarian meals or meat broth?",
  "Show the vendor <strong lang=\"zh-Hant\">請問有素食嗎？</strong> to ask about vegetarian options. To ask about pork, beef, lard or meat stock, use <strong lang=\"zh-Hant\">請問這裡面有豬肉、牛肉、豬油或肉湯嗎？</strong> For Indian groceries, ask ISA for a shop near your campus gate.",
  null
 ]
];
const isZh=document.documentElement.lang==='zh-Hant';
const translated=[["2027 年春季班要在何時、何地報到？","2 月 18 日上午 9 至 11 時，先至行政大樓 3 樓第三會議室，再到系辦公室。註冊截止日為 3 月 5 日。時間均為臺灣時間。"],["隨身行李要放哪些文件？","入學許可信、驗證過的畢業證書與成績單、護照及簽證，請準備正本與各一份影本（含護照資料頁與簽證頁），以及兩張兩吋照片。如已有居留證、健保卡或獎學金證明，請查看報到表的附加要求。"],["只有印度的臨時畢業證明怎麼辦？","報到清單要求經驗證的畢業證書。請向國際處說明學程、入學學期及正式證書預計核發日，並取得書面回覆，確認可接受的替代文件及補交期限。"],["新生說明會在哪裡？該帶什麼？","報到指南寫的是 2 月 19 日下午 2 至 4 時，地點在圖書館 7 樓國際會議廳。<a href=\"https://oia.nchu.edu.tw/images/File/04_Current_Student/4-1-International-Degree-and-Dual-Degree-Students/4-1-1-1-before-arrival-en/NCHU_Calendar_for_115-2.pdf\">行事曆</a>則列為 2 月 18 日。請向國際處確認，並查看最新來信。記得帶報到資料、個人資料表、筆和電子手冊。"],["什麼時候可領宿舍鑰匙？太晚抵達怎麼辦？","春季入住日期為 2 月 15 至 16 日，每天上午 8 時 30 分至下午 5 時 30 分。若無法在此時段抵達，請事先寄信至 <a href=\"mailto:intldormitory@nchu.edu.tw\">intldormitory@nchu.edu.tw</a>，告知宿舍名稱及預計抵達時間，確認能否入住。"],["搭計程車要給司機看哪個地址？","台中市南區興大路145號 中興大學學生宿舍。請依分配結果補上禮齋或仁齋。從臺中火車站步行約需 40 分鐘，攜帶行李時請預留轉乘時間。"],["宿舍可煮飯、洗衣或禱告嗎？","仁齋 1 樓及禮齋地下 1 樓設有廚房，洗衣空間在 1 至 4 樓，祈禱室在仁齋地下 1 樓。開放時間及電器使用規範請洽服務台。"],["改租校外時可以退宿嗎？","請盡早以電子郵件向宿舍確認退宿期限及可退金額。費用依申請時間而定，逾期可能需親自辦理，先繳費再申請退費。"],["如何領取學生證？","請於 2 月 22 日前繳清費用、完成選課並更新學務系統資料，再用國際處指定連結上傳居留證及郵局帳戶資料。核准後到行政大樓 3 樓國際處領證。"],["如何申請外僑居留證（ARC）？","請從國際處提供的移民署外國學生申請系統開始。備妥護照、簽證頁、入學許可信及近照，再依入境身分向國際處確認文件及期限。請勿將證件貼在群組。"],["新生健檢時間和地點？","春季時程表列為 2 月 18 日至 3 月 5 日，地點為臺中醫院。若已做簽證體檢，請先向國際處確認能否抵免。"],["郵局開戶要帶什麼？","請備妥居留證影本、護照資料頁及簽證頁影本，填寫並簽署開戶及 CRS 表格，另備新臺幣 100 元作為首次存款。請保留存摺。"],["剛入學就能領到獎學金嗎？","請先預留生活費。國際處提醒，開戶作業可能使首筆款項延後至少兩個月。請查閱獎學金通知並預留住宿、飲食、交通及其他費用。"],["為什麼學費已減免，卻仍收到繳費單？","住宿費、保險及網路費可能另外計收。請逐項核對獎學金通知，如有疑問請於繳費截止前聯絡國際處。"],["大一或研究所新生何時選課？","<a href=\"https://oia.nchu.edu.tw/images/File/04_Current_Student/4-1-International-Degree-and-Dual-Degree-Students/4-1-1-1-before-arrival-en/NCHU_Calendar_for_115-2.pdf\">行事曆</a>列出大學部初選為 2 月 15 至 19 日，研究所為 15 至 17 日。加退選分別為 22 至 26 日及 22 至 28 日。新生時程表有差異，請於 15 日前洽<a href=\"mailto:course@dragon.nchu.edu.tw\">課務組</a>，並以選課系統時段為準。"],["課程額滿，取得老師同意就可以了嗎？","請先取得授課老師同意，再自行回到選課系統加選，並確認課程已出現在個人課表。"],["華語課可以拿學分嗎？","請在選修課程查詢 Practical Chinese，確認程度、課號及系上的學分認列規定。"],["來臺前怎樣認識其他印度學生？","<a href=\"https://chat.whatsapp.com/J803eDKNnQ3K01yeIHb7fl\">加入 ISA WhatsApp 群組</a>，介紹自己的系所及抵達月份，找同系學長姐帶你從宿舍走到教室。"],["如何詢問素食或肉湯？","可以問「請問有素食嗎？」或「請問這裡面有豬肉、牛肉、豬油或肉湯嗎？」如需印度食材，請向學生會詢問校門附近的商店。"]];
const topics=['All',...new Set(questions.map(q=>q[0]))];
const tasks=['Pack verified records and copies','Confirm housing and arrival time','Report to OIA and department','Attend orientation','Pay fees and select courses','Complete health check','Update records and collect ID'];
const key='isa-arrival-spring27';
let done=new Set(),topic='All';
try{done=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{}
guide.innerHTML='<aside><div class="prep" id="checklist"><div class="row"><h3>Spring 2027 · Arrival checklist</h3><output></output></div><progress aria-label="Arrival checklist progress" max="'+tasks.length+'"></progress><div class="steps"></div><small>Progress stays in this browser when storage is available.</small></div><div class="guide-links"><a href="'+schedule+'">Spring schedule ↗</a><a href="'+handbook+'">Fall 2026 handbook ↗</a><a href="https://oia.nchu.edu.tw/index.php/4-current-student-en/4-1-international-degree-and-dual-degree-students-en/4-1-1-new-degree-students-en/4-1-1-1-before-arrival-en">Latest OIA updates ↗</a><a href="mailto:oia@nchu.edu.tw">Email OIA ↗</a></div></aside><div id="questions"><div class="label">Student Q&amp;A</div><h2>Find an <em>answer</em></h2><input type="search" aria-label="Search student questions" placeholder="Search for ARC, dorm, fees, classes…"><div class="years"></div><p role="status"></p><div class="answers"></div></div>';
function progress(){
  guide.querySelector('progress').value=done.size;
  guide.querySelector('output').textContent=done.size+' of '+tasks.length+' done';
}
tasks.forEach((name,i)=>{
  const label=document.createElement('label'),box=document.createElement('input');
  box.type='checkbox';box.checked=done.has(i);
  box.onchange=()=>{
    if(box.checked)done.add(i);else done.delete(i);
    try{localStorage.setItem(key,JSON.stringify([...done]))}catch{}
    progress();
  };
  label.append(box,name);guide.querySelector('.steps').append(label);
});
progress();
const input=guide.querySelector('input[type=search]'),list=guide.querySelector('.answers');
questions.forEach(([category,q,a,p],i)=>{
  if(isZh)[q,a]=translated[i];
  const d=document.createElement('details');
  const href=p===-2?after:p>0?handbook+'#page='+p:schedule+'#page='+(p===-1?2:1);
  const cite=p===null?'ISA community tip':'<a href="'+href+'" target="_blank" rel="noopener">'+(p===-2?'OIA · After arrival':p>0?'OIA handbook · PDF p. '+p:'OIA spring schedule')+' ↗</a>';
  d.open=i===0;
  d.innerHTML='<summary>'+q+'</summary><p>'+a+'</p><p><small>'+cite+'</small></p>';
  list.append(d);
});
function filter(){
  let count=0;
  const words=input.value.toLowerCase().trim().split(/\s+/);
  [...list.children].forEach((el,i)=>{
    const [cat,q,a]=questions[i];
    el.hidden=(topic!=='All'&&topic!==cat)||!words.every(w=>(cat+' '+translated[i].join(' ')+' '+q+' '+a.replace(/<[^>]*>/g,'')).toLowerCase().includes(w));
    if(!el.hidden)count++;
  });
  guide.querySelector('[role=status]').textContent=count?count+(count===1?' question':' questions'):'No matches. Try All or a shorter search.';
  guide.querySelectorAll('.years button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.topic===topic));
}
topics.forEach(name=>{
  const b=document.createElement('button');b.textContent=name;b.dataset.topic=name;
  b.onclick=()=>{topic=name;filter()};
  guide.querySelector('.years').append(b);
});

// Give each checklist step a direct route to the matching handbook answer.
const related=[1,4,0,3,14,10,8];
guide.querySelectorAll('.steps label').forEach((label,i)=>{
  const row=document.createElement('div'),go=document.createElement('button');
  row.className='step-pair';go.className='step-answer';go.type='button';
  go.textContent=isZh?'說明 ↗':'Help ↗';
  const answer=list.children[related[i]];
  go.setAttribute('aria-label',answer.querySelector('summary').textContent);
  label.before(row);row.append(label,go);
  go.onclick=()=>{
    input.value='';topic='All';filter();
    const answer=list.children[related[i]],trigger=answer.querySelector('button,summary');
    if(trigger.tagName==='SUMMARY')answer.open=true;
    else if(trigger.getAttribute('aria-expanded')!=='true')trigger.click();
    trigger.focus({preventScroll:true});
    answer.scrollIntoView({block:'start'});
    if(document.documentElement.classList.contains('play'))answer.animate([{backgroundColor:'#ffab554d'},{backgroundColor:'transparent'}],850);
  };
});
input.oninput=filter;
filter();
})();