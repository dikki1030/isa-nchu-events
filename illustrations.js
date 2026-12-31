// Shared small illustrations, assembled only on pages that use them.
(()=>{
const badge=document.querySelector('.wheel');
if(badge){
  const rings=[
 [
  "spin",
  "#ffb447",
  "#f275171c",
  36,
  "M0 -218Q-35 -245 0 -282Q35 -245 0 -218M0 -231Q-19 -247 0 -266Q19 -247 0 -231"
 ],
 [
  "reverse",
  "#ff8750",
  "#d83b2666",
  18,
  "M0 -113C-78 -172 -11 -210 0 -242C11 -210 78 -172 0 -113M0 -131Q-42 -180 0 -221Q42 -180 0 -131"
 ],
 [
  "spin",
  "#ffdc88",
  "#ffae38a0",
  24,
  "M0 -151L-13 -174L0 -202L13 -174Z M0 -214v14"
 ],
 [
  "reverse",
  "#63eddd",
  "#0e585f",
  12,
  "M0 -64Q-70 -114 0 -173Q70 -114 0 -64M0 -94Q-40 -119 0 -151Q40 -119 0 -94"
 ],
 [
  "spin",
  "#ffe49e",
  "#ef692c",
  24,
  "M0 -47Q-22 -83 0 -116Q22 -83 0 -47"
 ],
 [
  "reverse",
  "#ffd964",
  "#ff8436",
  12,
  "M0 0Q-27 -34 0 -58Q27 -34 0 0"
 ]
];
  const shapes=rings.map(([cls,line,fill,n,path],i)=>{
    const rim=i===5?'<circle r="64" fill="#101930" stroke="#ffcb6b" stroke-width="4"/>':'';
    const petals=Array.from({length:n},(_,j)=>'<path transform="rotate('+j*360/n+')" d="'+path+'"/>').join('');
    return rim+'<g class="'+cls+'" stroke="'+line+'" stroke-width="1.4" fill="'+fill+'">'+petals+'</g>';
  }).join('');
  badge.innerHTML='<svg class="rangoli" aria-hidden="true" viewBox="0 0 600 600"><g transform="translate(300 300)">'+shapes+'<circle r="15" fill="#fff6b2"/></g></svg>';
}
const illustrations=["<svg class=\"art\" aria-hidden=\"true\" viewBox=\"0 0 400 210\" fill=\"#ffdb82\"><rect width=\"400\" height=\"210\" fill=\"#76263e\"/>\n<g stroke=\"#ffdb82\" fill=\"none\" opacity=\".45\"><circle cx=\"200\" cy=\"175\" r=\"135\"/><circle cx=\"200\" cy=\"175\" r=\"146\"/><circle cx=\"200\" cy=\"175\" r=\"157\"/><circle cx=\"200\" cy=\"175\" r=\"168\"/><circle cx=\"200\" cy=\"175\" r=\"179\"/></g>\n<path transform=\"translate(39 72) scale(0.6)\" d=\"M0-13Q1 0 11 0Q0 2 0 13Q-1 0-11 0Q0-1 0-13\"/><path transform=\"translate(85 138) scale(1)\" d=\"M0-13Q1 0 11 0Q0 2 0 13Q-1 0-11 0Q0-1 0-13\"/><path transform=\"translate(66 186) scale(0.6)\" d=\"M0-13Q1 0 11 0Q0 2 0 13Q-1 0-11 0Q0-1 0-13\"/><path transform=\"translate(125 44) scale(1)\" d=\"M0-13Q1 0 11 0Q0 2 0 13Q-1 0-11 0Q0-1 0-13\"/><path transform=\"translate(275 44) scale(0.6)\" d=\"M0-13Q1 0 11 0Q0 2 0 13Q-1 0-11 0Q0-1 0-13\"/><path transform=\"translate(334 186) scale(1)\" d=\"M0-13Q1 0 11 0Q0 2 0 13Q-1 0-11 0Q0-1 0-13\"/><path transform=\"translate(315 138) scale(0.6)\" d=\"M0-13Q1 0 11 0Q0 2 0 13Q-1 0-11 0Q0-1 0-13\"/><path transform=\"translate(361 72) scale(1)\" d=\"M0-13Q1 0 11 0Q0 2 0 13Q-1 0-11 0Q0-1 0-13\"/>\n<path d=\"M200 122Q151 103 203 32Q194 61 219 80Q239 110 200 122\"/><ellipse cx=\"200\" cy=\"179\" rx=\"79\" ry=\"5\"/><path fill=\"#f98447\" d=\"M111 118H289Q263 176 200 176Q137 176 111 118\"/><path fill=\"none\" stroke=\"#ffdb82\" stroke-width=\"5\" d=\"M117 124q14 24 28 0q14 24 28 0q14 24 28 0q14 24 28 0q14 24 28 0q14 24 26 0\"/></svg>","<svg class=\"art\" aria-hidden=\"true\" viewBox=\"0 0 400 210\" fill=\"#ffd487\"><rect width=\"400\" height=\"210\" fill=\"#176357\"/>\n<g stroke=\"#ffd487\" fill=\"none\" opacity=\".45\"><circle cx=\"200\" cy=\"175\" r=\"135\"/><circle cx=\"200\" cy=\"175\" r=\"146\"/><circle cx=\"200\" cy=\"175\" r=\"157\"/><circle cx=\"200\" cy=\"175\" r=\"168\"/><circle cx=\"200\" cy=\"175\" r=\"179\"/></g>\n<path transform=\"translate(39 72) scale(0.6)\" d=\"M0-13Q1 0 11 0Q0 2 0 13Q-1 0-11 0Q0-1 0-13\"/><path transform=\"translate(85 138) scale(1)\" d=\"M0-13Q1 0 11 0Q0 2 0 13Q-1 0-11 0Q0-1 0-13\"/><path transform=\"translate(66 186) scale(0.6)\" d=\"M0-13Q1 0 11 0Q0 2 0 13Q-1 0-11 0Q0-1 0-13\"/><path transform=\"translate(125 44) scale(1)\" d=\"M0-13Q1 0 11 0Q0 2 0 13Q-1 0-11 0Q0-1 0-13\"/><path transform=\"translate(275 44) scale(0.6)\" d=\"M0-13Q1 0 11 0Q0 2 0 13Q-1 0-11 0Q0-1 0-13\"/><path transform=\"translate(334 186) scale(1)\" d=\"M0-13Q1 0 11 0Q0 2 0 13Q-1 0-11 0Q0-1 0-13\"/><path transform=\"translate(315 138) scale(0.6)\" d=\"M0-13Q1 0 11 0Q0 2 0 13Q-1 0-11 0Q0-1 0-13\"/><path transform=\"translate(361 72) scale(1)\" d=\"M0-13Q1 0 11 0Q0 2 0 13Q-1 0-11 0Q0-1 0-13\"/>\n<circle cx=\"200\" cy=\"85\" r=\"53\"/><path fill=\"#99d2ac\" d=\"M92 175V112L200 80L308 112V175Z\"/><path fill=\"#176357\" d=\"M118 175v-43h26v43h21v-54h70v54h21v-43h26v43\"/><path d=\"M70 173h260v5H70z\"/><path fill=\"#176357\" d=\"M200 20l6 18 22 6-22 5-6 18-6-18-22-5 22-6Z\"/></svg>","<svg class=\"art\" aria-hidden=\"true\" viewBox=\"0 0 400 210\" fill=\"#ffd89f\"><rect width=\"400\" height=\"210\" fill=\"#263c66\"/>\n<g stroke=\"#ffd89f\" fill=\"none\" opacity=\".45\"><circle cx=\"200\" cy=\"175\" r=\"135\"/><circle cx=\"200\" cy=\"175\" r=\"146\"/><circle cx=\"200\" cy=\"175\" r=\"157\"/><circle cx=\"200\" cy=\"175\" r=\"168\"/><circle cx=\"200\" cy=\"175\" r=\"179\"/></g>\n<path transform=\"translate(39 72) scale(0.6)\" d=\"M0-13Q1 0 11 0Q0 2 0 13Q-1 0-11 0Q0-1 0-13\"/><path transform=\"translate(85 138) scale(1)\" d=\"M0-13Q1 0 11 0Q0 2 0 13Q-1 0-11 0Q0-1 0-13\"/><path transform=\"translate(66 186) scale(0.6)\" d=\"M0-13Q1 0 11 0Q0 2 0 13Q-1 0-11 0Q0-1 0-13\"/><path transform=\"translate(125 44) scale(1)\" d=\"M0-13Q1 0 11 0Q0 2 0 13Q-1 0-11 0Q0-1 0-13\"/><path transform=\"translate(275 44) scale(0.6)\" d=\"M0-13Q1 0 11 0Q0 2 0 13Q-1 0-11 0Q0-1 0-13\"/><path transform=\"translate(334 186) scale(1)\" d=\"M0-13Q1 0 11 0Q0 2 0 13Q-1 0-11 0Q0-1 0-13\"/><path transform=\"translate(315 138) scale(0.6)\" d=\"M0-13Q1 0 11 0Q0 2 0 13Q-1 0-11 0Q0-1 0-13\"/><path transform=\"translate(361 72) scale(1)\" d=\"M0-13Q1 0 11 0Q0 2 0 13Q-1 0-11 0Q0-1 0-13\"/>\n<g transform=\"translate(200 106)\"><path transform=\"rotate(0)\" fill=\"#ffd89f\" d=\"M0-19Q-30-50 0-94Q30-50 0-19\"/><path transform=\"rotate(22.5)\" fill=\"#f17542\" d=\"M0-19Q-30-50 0-94Q30-50 0-19\"/><path transform=\"rotate(45)\" fill=\"#ffd89f\" d=\"M0-19Q-30-50 0-94Q30-50 0-19\"/><path transform=\"rotate(67.5)\" fill=\"#f17542\" d=\"M0-19Q-30-50 0-94Q30-50 0-19\"/><path transform=\"rotate(90)\" fill=\"#ffd89f\" d=\"M0-19Q-30-50 0-94Q30-50 0-19\"/><path transform=\"rotate(112.5)\" fill=\"#f17542\" d=\"M0-19Q-30-50 0-94Q30-50 0-19\"/><path transform=\"rotate(135)\" fill=\"#ffd89f\" d=\"M0-19Q-30-50 0-94Q30-50 0-19\"/><path transform=\"rotate(157.5)\" fill=\"#f17542\" d=\"M0-19Q-30-50 0-94Q30-50 0-19\"/><path transform=\"rotate(180)\" fill=\"#ffd89f\" d=\"M0-19Q-30-50 0-94Q30-50 0-19\"/><path transform=\"rotate(202.5)\" fill=\"#f17542\" d=\"M0-19Q-30-50 0-94Q30-50 0-19\"/><path transform=\"rotate(225)\" fill=\"#ffd89f\" d=\"M0-19Q-30-50 0-94Q30-50 0-19\"/><path transform=\"rotate(247.5)\" fill=\"#f17542\" d=\"M0-19Q-30-50 0-94Q30-50 0-19\"/><path transform=\"rotate(270)\" fill=\"#ffd89f\" d=\"M0-19Q-30-50 0-94Q30-50 0-19\"/><path transform=\"rotate(292.5)\" fill=\"#f17542\" d=\"M0-19Q-30-50 0-94Q30-50 0-19\"/><path transform=\"rotate(315)\" fill=\"#ffd89f\" d=\"M0-19Q-30-50 0-94Q30-50 0-19\"/><path transform=\"rotate(337.5)\" fill=\"#f17542\" d=\"M0-19Q-30-50 0-94Q30-50 0-19\"/><circle r=\"46\" fill=\"#263c66\"/><path d=\"M-10-20L23-28V12a13 10 0 1 1-6-9v-18l-21 6v29a13 10 0 1 1-6-9Z\"/></g></svg>"];
document.querySelectorAll('[data-scene]').forEach(el=>{
  el.innerHTML=illustrations[Number(el.dataset.scene)];
  const svg=el.firstElementChild;
  svg.querySelectorAll(':scope > path[transform]').forEach((star,i)=>star.style.setProperty('--beat',(-i*.43)+'s'));
  if(el.dataset.scene==='2'){
    const flower=svg.lastElementChild;
    flower.querySelectorAll('path[transform]').forEach((petal,i)=>petal.style.setProperty('--beat',(-i*.12)+'s'));
  }
});
})();