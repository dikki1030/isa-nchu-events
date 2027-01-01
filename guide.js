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
    el.hidden=(topic!=='All'&&topic!==cat)||!words.every(w=>(cat+' '+q+' '+a.replace(/<[^>]*>/g,'')).toLowerCase().includes(w));
    if(!el.hidden)count++;
  });
  guide.querySelector('[role=status]').textContent=count?count+(count===1?' question':' questions'):'No matches. Try All or a shorter search.';
  guide.querySelectorAll('.years button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===topic));
}
topics.forEach(name=>{
  const b=document.createElement('button');b.textContent=name;
  b.onclick=()=>{topic=name;filter()};
  guide.querySelector('.years').append(b);
});
input.oninput=filter;
filter();
})();