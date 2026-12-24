const cv=document.getElementById('cv'),x=cv.getContext('2d'),panel=document.getElementById('panel');
const R=(a,b)=>a+Math.random()*(b-a),TAU=Math.PI*2;
const S={tree:'Nordmann',scene:'Aurora',santa:'Both',snowman:'Yes',gifts:'Few',leaf:'#2e7d46',tool:'Bell',color:'#e7b84b',finish:'Glossy',top:'Star',garland:'Gold',lights:'Twinkle',theme:'Royal',size:1,width:1,wind:1,snow:60};
const sync=[];
let items=[],hist=[],drag=null,sparks=[],branches=[],sprites=[];
const GREENS={Nordmann:['#0c2a1b','#1b5232','#3f8a52'],'Blue spruce':['#14303a','#2f5f68','#7fa9a6'],Frosted:['#1d3b30','#4f7a68','#dcebe6'],'Golden fir':['#3a2a08','#8a6a1d','#e0bd55'],'Ruby red':['#3d0710','#9b1c2e','#e8606c'],'Snow white':['#8fa3b0','#cfdde6','#ffffff'],'Pink blush':['#6e2442','#c65f86','#ffc4d8'],'Royal blue':['#08184a','#1f46a8','#6f9cff'],Purple:['#240b45','#5c2a96','#b388ee']};
const THEMES={Royal:['#c3142d','#e7b84b','#7a0e22'],Frost:['#dff3ff','#6fb7e8','#b9c3d6'],Candy:['#ff4f81','#ffffff','#40c9a2'],Jewel:['#1f6feb','#8e44ec','#0fa37f'],Gold:['#f4cf6b','#fff1c9','#b9862a'],Blush:['#f2a7b8','#f7e1d7','#c9788f']};

let sec;
function group(title,key,opts,after){
  sec=document.createElement('section');sec.innerHTML=`<h2>${title}</h2>`;panel.append(sec);
  const row=document.createElement('div');row.className='row';sec.append(row);
  const btns=opts.map(v=>{const b=document.createElement('button');b.textContent=v;
    b.onclick=()=>{S[key]=v;mark();after&&after()};row.append(b);return b});
  const mark=()=>btns.forEach((b,i)=>b.setAttribute('aria-pressed',S[key]===opts[i]));
  mark();sync.push(mark);return row;
}
function slider(text,key,min,max,step,after){
  const l=document.createElement('label');l.textContent=text;const i=document.createElement('input');
  Object.assign(i,{type:'range',min,max,step,value:S[key]});i.oninput=()=>{S[key]=+i.value;after&&after()};l.append(i);sec.append(l);
}
function button(row,text,fn){const b=document.createElement('button');b.textContent=text;b.onclick=fn;row.append(b)}

function needleSprite(cols){
  const c=document.createElement('canvas');c.width=220;c.height=110;const g=c.getContext('2d');g.lineCap='round';
  const needles=(px,py,len)=>{for(let i=0;i<len;i+=2.2)for(const s of[-1,1]){
    const nx=px+i,ny=py+(i/len)**2*14;g.strokeStyle=cols[Math.random()<.12?2:Math.random()<.5?0:1];g.lineWidth=R(1,1.9);
    g.beginPath();g.moveTo(nx,ny);g.lineTo(nx+R(6,13),ny+s*R(5,17));g.stroke()}};
  for(let i=0;i<5;i++){needles(20+i*30,48-i*3+R(-4,4),R(45,70));needles(20+i*30,55+i*2,R(45,70))}
  g.strokeStyle='#3b2a18';g.lineWidth=3;g.beginPath();g.moveTo(0,52);g.quadraticCurveTo(110,45,200,66);g.stroke();
  needles(5,50,195);return c;
}
function grow(){
  sprites=[0,1,2,3].map(()=>needleSprite(GREENS[S.tree]));branches=[];
  for(let row=0;row<30;row++){
    const k=row/29,y=135+k*505,len=(28+k*215)*S.width;
    for(let j=0;j<9;j++){
      const side=(j/8)*2-1;
      branches.push({y:y+R(-9,9),a:Math.PI/2-side*1.3+R(-.12,.12),len:len*(.45+.55*Math.abs(side))*R(.82,1.1),s:sprites[(row+j)%4],p:R(0,TAU),depth:R(0,1)});
    }
  }
  branches.sort((a,b)=>b.y-a.y);
}
const sway=(y,t)=>S.wind*Math.pow(Math.max(0,690-y)/560,1.6)*(Math.sin(t/1100)*11+Math.sin(t/430+y/90)*3);

function rect(a,b,w,h,c){x.fillStyle=c;x.fillRect(a,b,w,h)}
function scene(t){
  const n=S.scene,C={'Snow mountain':['#10254a','#7fa8cc'],Aurora:['#040a1c','#123a52'],Sunset:['#2b1b4a','#f09a72'],Village:['#0b1538','#3b4f86'],'Living room':['#6d1f24','#8e3a2e'],'Candy land':['#ffc2d8','#fff1d6']}[n];
  const g=x.createLinearGradient(0,0,0,780);g.addColorStop(0,C[0]);g.addColorStop(1,C[1]);rect(0,0,600,780,g);
  const moon=()=>ball(505,90,30,'#fff1b8',true);
  if(n==='Aurora')for(let i=0;i<3;i++){x.beginPath();for(let a=0;a<=600;a+=20)x.lineTo(a,150+i*55+Math.sin(a/110+t/2200+i*2)*45);x.strokeStyle=['#3dffb033','#56c8ff33','#b37bff2a'][i];x.lineWidth=60;x.stroke()}
  if(n==='Snow mountain'){moon();poly([[0,620],[150,330],[330,620]],'#6d8bb0');poly([[190,640],[440,270],[600,560],[600,640]],'#557299');
    poly([[150,330],[108,412],[142,395],[165,420],[198,408]],'#fff');poly([[440,270],[385,351],[425,335],[450,365],[492,348]],'#fff')}
  if(n==='Village'){moon();[[0,560,90],[85,590,80],[420,580,85],[505,545,100]].forEach(([a,b,w],i)=>{rect(a,b,w,160,['#7d2d36','#2f5d50','#8a5a32','#4a3f72'][i]);poly([[a-8,b],[a+w/2,b-55],[a+w+8,b]],'#eef4ff');
    for(const d of[14,w-34]){x.save();x.shadowColor='#ffcf5a';x.shadowBlur=14;rect(a+d,b+25,20,24,'#ffd873');x.restore()}})}
  if(n==='Candy land'){for(let i=0;i<6;i++){const a=[50,130,540,470,560,30][i],b=[560,620,560,630,300,320][i];stroke([[a,b],[a,700]],'#fff',8);ball(a,b,32,['#ff4f81','#40c9a2','#8e7bff'][i%3]);x.beginPath();x.arc(a,b,18,0,5);x.strokeStyle='#fff';x.lineWidth=5;x.stroke()}}
  if(n==='Living room'){for(let a=20;a<600;a+=50)rect(a,0,8,660,'#ffffff0d');
    rect(32,150,146,166,'#f6ead0');rect(42,160,126,146,'#10254a');for(let i=0;i<14;i++)ball(48+(i*37)%115,165+(i*29+t/40)%135,2,'#fff');rect(102,160,6,146,'#f6ead0');rect(42,230,126,6,'#f6ead0');
    rect(425,470,175,190,'#8c4a36');rect(412,452,188,24,'#f6ead0');rect(455,535,115,125,'#1a0d0a');
    for(let i=0;i<5;i++){const a=472+i*20,h=45+Math.sin(t/110+i*2)*14;poly([[a-14,655],[a,655-h],[a+14,655]],'#ff7a1a');poly([[a-7,655],[a,655-h*.55],[a+7,655]],'#ffd84d')}
    [[440,'#c3142d'],[510,'#17603a']].forEach(([a,c])=>{x.save();x.translate(a,500);DECOR.Stocking(c);x.restore()});
    rect(0,660,600,120,'#5a3019');for(let a=0;a<600;a+=75)rect(a,660,3,120,'#0004');x.fillStyle='#c8202f';x.beginPath();x.ellipse(300,718,240,50,0,0,TAU);x.fill()}
  else{x.fillStyle=n==='Candy land'?'#fff':'#e6eefb';x.beginPath();x.ellipse(300,775,520,115,0,0,TAU);x.fill()}
}
function box(a,b,w,h,c,r){rect(a,b-h,w,h,c);rect(a+w/2-4,b-h,8,h,r);rect(a-3,b-h-5,w+6,11,c);rect(a+w/2-4,b-h-5,8,11,r);
  x.save();x.translate(a+w/2,b-h-8);x.scale(.6,.6);bow(r);x.restore()}
function shape(d,c){x.fillStyle=c;x.fill(new Path2D(d))}
function santa(){
  const red=x.createLinearGradient(-40,0,40,0);red.addColorStop(0,'#8f0a20');red.addColorStop(.45,'#e3213b');red.addColorStop(1,'#9d0c25');
  shape('M-48 -62Q-62 -20 -36 -8Q-20 -40 -28 -70Z','#7a4a22');ball(-46,-58,20,'#96602e');
  shape('M-22 -4H-4V20H-22ZM4 -4H22V20H4Z',red);shape('M-28 26Q-28 13 -16 13H-3V26ZM3 26V13H16Q28 13 28 26Z','#1c1418');
  shape('M-28 -72Q0 -86 28 -72Q46 -36 36 4H-36Q-46 -36 -28 -72Z',red);
  shape('M-36 -3H36V9H-36ZM-7 -70H7V-3H-7Z','#fff8f0');rect(-40,-30,80,11,'#1c1418');rect(-10,-33,20,17,'#f4c64f');rect(-5,-29,10,9,'#1c1418');
  stroke([[-26,-66],[-40,-38],[-34,-22]],'#c4153b',14);ball(-33,-20,9,'#17603a');
  x.fillStyle='#ffd3b5';x.beginPath();x.arc(0,-97,22,0,TAU);x.fill();
  shape('M-23 -96Q-36 -66 -18 -58Q-14 -44 0 -48Q14 -44 18 -58Q36 -66 23 -96Q12 -78 0 -86Q-12 -78 -23 -96Z','#ffffff');
  shape('M0 -88Q-10 -96 -23 -82Q-10 -76 0 -84Q10 -76 23 -82Q10 -96 0 -88Z','#eef1f6');
  shape('M-5 -79Q0 -73 5 -79Z','#8f0a20');
  x.fillStyle='#ff8f8f88';for(const a of[-14,14]){x.beginPath();x.arc(a,-93,6,0,TAU);x.fill()}
  ball(0,-91,6,'#f29b86');
  for(const a of[-9,9]){stroke([[a-4,-100],[a,-103],[a+4,-100]],'#3a2418',2.5);stroke([[a-6,-108],[a,-111],[a+6,-108]],'#fff',4)}
  shape('M-24 -112Q-8 -150 22 -144Q42 -140 44 -112Q32 -128 20 -126L24 -112Z',red);
  shape('M-27 -118Q0 -128 27 -118V-108Q0 -116 -27 -108Z','#fff8f0');ball(44,-110,9,'#f4f4f4');
}
function sleigh(t){
  x.save();x.translate((t/12)%900-150,70+Math.sin(t/500)*14);x.scale(.55,.55);
  for(let i=0;i<3;i++){const a=70+i*55,b=Math.sin(t/150+i)*6;stroke([[0,10],[a,b]],'#f4cf6b',1.5);ball(a,b,14,'#8a5a32');ball(a+15,b-12,8,'#8a5a32');
    stroke([[a+14,b-18],[a+8,b-32],[a+18,b-28]],'#e8cf8a',2);stroke([[a-8,b+10],[a-14,b+26]],'#8a5a32',4);stroke([[a+8,b+10],[a+16,b+24]],'#8a5a32',4)}
  ball(208,-10,4,'#ff2a2a',true);x.save();x.translate(-12,-4);x.scale(.5,.5);santa();x.restore();
  poly([[-45,-5],[20,5],[12,30],[-35,30]],'#c4153b');stroke([[-48,40],[20,40],[32,28]],'#f4cf6b',4);x.restore();
}
function extras(t){
  if(S.santa==='Standing'||S.santa==='Both'){x.save();x.translate(80,665+Math.sin(t/600)*2);santa();
    stroke([[24,-52],[46,-78+Math.sin(t/220)*9]],'#c4153b',11);ball(47,-81+Math.sin(t/220)*9,9,'#17603a');x.restore()}
  if(S.santa==='Flying sleigh'||S.santa==='Both')sleigh(t);
  if(S.gifts!=='None'){box(62,728,62,48,'#c8202f','#f4cf6b');box(72,675,42,32,'#17603a','#fff');box(128,742,52,38,'#fff','#c8202f')}
  if(S.gifts==='More'){box(188,752,40,32,'#1f6feb','#fff');box(18,748,44,40,'#8e44ec','#f4cf6b');box(372,744,48,36,'#17603a','#c8202f')}
  if(S.gifts!=='None'&&S.scene!=='Living room')for(const[a,b]of[[55,742],[100,746],[160,752]]){x.fillStyle='#f4f8ff';x.beginPath();x.ellipse(a,b,34,10,0,0,TAU);x.fill()}
  if(S.snowman!=='Yes')return;
  x.save();x.translate(505,705);
  ball(0,0,48,'#eef3fb');ball(0,-62,35,'#eef3fb');x.translate(Math.sin(t/900)*3,0);ball(0,-112,26,'#eef3fb');
  stroke([[-30,-68],[-62,-90],[-72,-84]],'#6b4226',4);const w=Math.sin(t/250)*8;stroke([[30,-68],[58,-95+w],[62,-112+w]],'#6b4226',4);
  stroke([[-22,-91],[0,-84],[22,-91]],'#c8202f',11);stroke([[12,-86],[20,-52]],'#c8202f',10);
  ball(-9,-118,3,'#111');ball(9,-118,3,'#111');poly([[0,-112],[26,-106],[0,-104]],'#ff8a1f');
  stroke([[-10,-99],[-4,-95],[4,-95],[10,-99]],'#333',2);for(const b of[-72,-56,-40])ball(0,b,4,'#222');
  rect(-28,-139,56,8,'#17432b');rect(-18,-170,36,32,'#17432b');rect(-18,-148,36,7,'#c8202f');
  x.restore();
}
function ball(a,b,r,c,glow){
  x.save();if(glow){x.shadowColor=c;x.shadowBlur=r*3}
  const g=x.createRadialGradient(a-r*.35,b-r*.4,r*.1,a,b,r);g.addColorStop(0,'#fff');g.addColorStop(.3,c);g.addColorStop(1,glow?c:'#12060a');
  x.fillStyle=g;x.beginPath();x.arc(a,b,r,0,TAU);x.fill();x.restore();
}
function poly(p,c){x.beginPath();p.forEach(q=>x.lineTo(...q));x.closePath();x.fillStyle=c;x.fill()}
function stroke(p,c,w){x.beginPath();p.forEach(q=>x.lineTo(...q));x.strokeStyle=c;x.lineWidth=w;x.lineCap=x.lineJoin='round';x.stroke()}
function star(r,c){for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,b=a+Math.PI/5,q=i%2?r*.42:r,n=i%2?r:r*.42;
  poly([[0,0],[Math.cos(a)*q,Math.sin(a)*q],[Math.cos(b)*n,Math.sin(b)*n]],c);if(i%2)poly([[0,0],[Math.cos(a)*q,Math.sin(a)*q],[Math.cos(b)*n,Math.sin(b)*n]],'#0004')}}
function flake(r,c){for(let i=0;i<6;i++){x.save();x.rotate(i*TAU/6);stroke([[0,0],[0,-r]],c,2.5);stroke([[-r*.3,-r*.8],[0,-r*.55],[r*.3,-r*.8]],c,2);x.restore()}}
function bow(c){for(const s of[-1,1]){poly([[0,0],[s*22,-13],[s*25,9]],c);poly([[0,0],[s*14,27],[s*5,30]],c);stroke([[s*4,-2],[s*20,-9]],'#fff6',2)}ball(0,0,6,c)}

const DECOR={
  Bauble(c,f){stroke([[0,-22],[0,-14]],'#e8cf8a',1.5);x.fillStyle='#d4af55';x.fillRect(-4,-17,8,6);
    if(f==='Matte'){x.fillStyle=c;x.beginPath();x.arc(0,0,13,0,TAU);x.fill()}else ball(0,0,13,c);
    if(f==='Striped'){stroke([[-12,-3],[0,1],[12,-3]],'#fff',3);stroke([[-10,6],[0,9],[10,6]],'#f4cf6b',2)}
    if(f==='Glitter')for(let i=0;i<14;i++)ball(Math.cos(i*2.4)*i*.8,Math.sin(i*2.4)*i*.8,1.3,'#fff')},
  Star(c){star(17,c)},
  Snowflake(c){flake(16,c)},
  Bow(c){bow(c)},
  Bell(c){x.beginPath();x.moveTo(-16,13);x.quadraticCurveTo(-9,9,-10,-3);x.arc(0,-3,10,Math.PI,0);x.quadraticCurveTo(9,9,16,13);x.fillStyle=c;x.fill();stroke([[-5,-7],[-6,8]],'#fff8',3);ball(0,16,4,'#e7b84b')},
  'Candy cane'(c){x.beginPath();x.moveTo(7,20);x.lineTo(7,-9);x.arc(0,-9,7,0,Math.PI,true);x.strokeStyle='#fff';x.lineWidth=6;x.stroke();x.setLineDash([5,6]);x.strokeStyle=c;x.stroke();x.setLineDash([])},
  Pinecone(){for(let r=0;r<5;r++)for(let i=0;i<=Math.min(r,4-r)+1;i++)ball((i-(Math.min(r,4-r)+1)/2)*7,r*6-12,5,'#8a5a32')},
  Gift(c){x.fillStyle=c;x.fillRect(-13,-9,26,23);x.fillStyle='#f4cf6b';x.fillRect(-3,-9,6,23);x.save();x.translate(0,-11);x.scale(.45,.45);bow('#f4cf6b');x.restore()},
  Stocking(c){poly([[-9,-14],[7,-14],[7,6],[0,16],[-14,16],[-15,8],[-9,5]],c);x.fillStyle='#fff';x.fillRect(-11,-18,20,7)},
  Gingerbread(){const c='#b9713a';ball(0,-11,7,c);stroke([[-12,-2],[12,-2]],c,7);stroke([[-8,15],[0,0],[8,15]],c,8);stroke([[-3,-9],[0,-7],[3,-9]],'#fff',1.5);ball(0,1,2,'#fff')},
  Heart(c){x.beginPath();x.moveTo(0,14);x.bezierCurveTo(-24,-2,-10,-22,0,-7);x.bezierCurveTo(10,-22,24,-2,0,14);x.fillStyle=c;x.fill();ball(-6,-6,3,'#fff')},
  Light(c,f,t,i){const on=S.lights!=='Off'&&(S.lights!=='Twinkle'||Math.sin(t/260+i*2)>-.3)&&(S.lights!=='Chase'||(Math.floor(t/180)+i)%3===0);
    ball(0,0,5,S.lights==='Rainbow'?`hsl(${(t/10+i*40)%360},100%,65%)`:on?c:'#4a4f55',on||S.lights==='Rainbow')}
};
function garland(t){
  if(S.garland==='None')return;
  [255,370,485,590].forEach((y,n)=>{
    const w=(28+(y-135)/505*200)*S.width*.85;
    for(let i=0;i<=36;i++){const k=i/36,a=300-w+2*w*k+sway(y,t),b=y-25+k*30+Math.sin(k*Math.PI)*28;
      if(S.garland==='Pearls')ball(a,b,4,'#f3ede0');
      else if(S.garland==='Fairy lights'){if(i%3===0)ball(a,b,3.5,`hsla(45,100%,70%,${S.lights==='Off'?.25:.6+.4*Math.sin(t/300+i+n)})`,S.lights!=='Off')}
      else{const c=S.garland==='Gold'?'#e7b84b':'#d92643';for(let j=0;j<4;j++)stroke([[a,b],[a+Math.cos(i*3+j*1.7)*9,b+Math.sin(i*5+j*2)*9]],j?c:'#fff8',1.3)}}
  });
}
const snow=Array.from({length:200},()=>({x:R(0,600),y:R(0,780),z:R(.2,1)}));
function draw(t){
  scene(t);
  x.fillStyle='#0005';x.beginPath();x.ellipse(300,705,190,24,0,0,TAU);x.fill();
  poly([[288,150],[312,150],[326,665],[274,665]],'#3a2616');
  poly([[248,648],[352,648],[332,715],[268,715]],'#8e1f2c');x.fillStyle='#e7b84b';x.fillRect(245,645,110,12);
  branches.forEach(b=>{x.save();x.translate(300+sway(b.y,t),b.y);x.rotate(b.a+Math.sin(t/650+b.p)*.022*S.wind);
    const h=b.len*.52;x.drawImage(b.s,0,-h/2,b.len,h);x.restore()});
  garland(t);
  items.forEach((o,i)=>{x.save();const pop=Math.min(1,(t-o.born)/350);
    x.translate(o.x+sway(o.y,t),o.y-18*o.s);x.rotate(o.type==='Light'?0:Math.sin(t/600+i)*.09*S.wind);
    x.translate(0,18*o.s);const k=o.s*(pop+Math.sin(pop*Math.PI)*.35);x.scale(k,k);
    x.shadowColor='#0008';x.shadowBlur=6;x.shadowOffsetY=4;DECOR[o.type](o.color,o.finish,t,i);x.restore()});
  x.save();x.translate(300+sway(135,t),128);x.shadowColor='#ffd86b';x.shadowBlur=30+Math.sin(t/300)*12;
  if(S.top==='Star')star(36,'#ffd86b');if(S.top==='Snowflake')flake(36,'#eaf8ff');
  if(S.top==='Bow'){x.scale(1.5,1.5);bow('#c3142d')}
  if(S.top==='Angel'){for(const s of[-1,1])poly([[0,0],[s*36,-18],[s*28,14]],'#fff');poly([[0,-8],[18,34],[-18,34]],'#f7e6b5');ball(0,-14,9,'#f2c9a5');stroke([[-10,-27],[0,-30],[10,-27]],'#ffd86b',3)}
  x.restore();
  extras(t);
  snow.slice(0,S.scene==='Living room'?0:S.snow).forEach(f=>{f.y=(f.y+f.z*.8)%780;f.x=(f.x+Math.sin(t/1500+f.z*9)*.25+S.wind*f.z*.15+600)%600;x.fillStyle=`rgba(255,255,255,${f.z*.7})`;x.beginPath();x.arc(f.x,f.y,f.z*2.6,0,TAU);x.fill()});
  sparks=sparks.filter(p=>p.life>0);sparks.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.08;p.life-=.025;x.globalAlpha=Math.max(0,p.life);ball(p.x,p.y,2.5,'#ffe08a')});x.globalAlpha=1;
}

let ac;
function chime(f){ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime;
  o.frequency.value=f;g.gain.setValueAtTime(.08,n);g.gain.exponentialRampToValueAtTime(.001,n+.5);o.connect(g).connect(ac.destination);o.start();o.stop(n+.5)}
const keep=()=>{hist.push(JSON.stringify(items));if(hist.length>50)hist.shift()};
const make=(a,y,type,color)=>({x:a,y,type,color,finish:S.finish,s:S.size,born:performance.now()});
function auto(){
  keep();items=[];const types=['Bauble','Light','Bauble','Light',...Object.keys(DECOR)],cols=THEMES[S.theme];
  for(let n=0;n<4000&&items.length<60;n++){
    const y=R(190,625),half=(20+(y-135)/505*180)*S.width,a=300+R(-half,half);
    if(items.every(o=>Math.hypot(o.x-a,o.y-y)>32)){const i=items.length;items.push(make(a,y,types[i%types.length],cols[i%3]))}
  }
}
cv.onpointerdown=e=>{
  const r=cv.getBoundingClientRect(),a=(e.clientX-r.left-8)*600/(r.width-16),y=(e.clientY-r.top-8)*780/(r.height-16),sx=a-sway(y,performance.now());
  let i=items.length-1;while(i>=0&&Math.hypot(items[i].x-sx,items[i].y-y)>18*items[i].s)i--;
  keep();
  if(S.tool==='Remove'){if(i>=0)items.splice(i,1);return}
  if(i>=0){drag=items[i];drag.color=S.color;drag.finish=S.finish;cv.setPointerCapture(e.pointerId);return}
  items.push(make(sx,y,S.tool,S.color));chime(R(700,1300));
  for(let n=0;n<14;n++)sparks.push({x:a,y,vx:R(-2,2),vy:R(-3,1),life:1});
};
cv.onpointermove=e=>{if(!drag)return;const r=cv.getBoundingClientRect(),y=(e.clientY-r.top-8)*780/(r.height-16);
  drag.x=(e.clientX-r.left-8)*600/(r.width-16)-sway(y,performance.now());drag.y=y};
cv.onpointerup=cv.onpointercancel=()=>drag=null;

const SONGS={'Jingle Bells':'E E E2 E E E2 E G C D E4 F F F F F E E E E D D E D2 G2',
'We Wish You':'D G G.5 A.5 G.5 X.5 E E E A A.5 B.5 A.5 G.5 X D D B B.5 c.5 B.5 A.5 G E D.5 D.5 E A X G2',
'Silent Night':'G1.5 A.5 G E3 G1.5 A.5 G E3 d2 d B3 c2 c G3',
'Deck the Halls':'G1.5 F.5 E D C D E C D.5 E.5 F.5 D.5 E1.5 D.5 C j C2'};
const HZ={j:247,C:262,D:294,E:330,F:349,X:370,G:392,A:440,B:494,c:523,d:587};
let player=null;S.song='Off';
const mine=new Audio();mine.loop=true;
function play(){
  mine.pause();
  if(player){player.close();player=null}
  if(S.song==='Off')return;
  const me=player=new AudioContext();let t=me.currentTime+.05,last;
  SONGS[S.song].split(' ').forEach(n=>{const len=(parseFloat(n.slice(1))||1)*(S.song==='Silent Night'?.5:.3),f=HZ[n[0]]*2;
    [[1,.14,'sine'],[2,.04,'sine'],[3,.012,'sine'],[.25,.07,'triangle']].forEach(([m,v,w])=>{const o=me.createOscillator(),g=me.createGain();
      o.type=w;o.frequency.value=f*m;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+len*1.6);
      o.connect(g).connect(me.destination);o.start(t);o.stop(t+len*1.6);last=o});
    t+=len});
  last.onended=()=>{if(player===me)play()};
}
function swatches(key,cols){
  const row=document.createElement('div');row.className='row';sec.append(row);
  cols.forEach(c=>{const b=document.createElement('button');b.className='swatch';b.style.background=c;b.setAttribute('aria-label','Colour '+c);
    b.onclick=()=>{S[key]=c;[...row.children].forEach(o=>o.setAttribute('aria-pressed',o===b))};b.setAttribute('aria-pressed',S[key]===c);row.append(b)});
  const i=document.createElement('input');i.type='color';i.value=S[key];i.setAttribute('aria-label','Any colour');
  i.oninput=()=>{S[key]=i.value;[...row.children].forEach(o=>o.setAttribute('aria-pressed',false))};row.append(i);
}
const others=Object.keys(DECOR).filter(k=>k!=='Bell');
group('Add decorations (tap the tree)','tool',['Bell',...others,'Remove']);
swatches('color',['#e7b84b','#c4153b','#d9dde3','#1f6feb','#17a05a','#ff70c0','#8e44ec','#ffffff']);
slider('Size','size',.6,1.8,.1);
group('Music','song',['Off',...Object.keys(SONGS)],play);
const own=document.createElement('input');own.type='file';own.accept='audio/*';
own.onchange=()=>{if(!own.files[0])return;S.song='Off';play();sync.forEach(f=>f());mine.src=URL.createObjectURL(own.files[0]);mine.play()};
const ol=document.createElement('label');ol.textContent='Play your own song file ';ol.append(own);sec.append(ol);
group('Santa','santa',['Standing','Flying sleigh','Both','None']);
group('Background','scene',['Aurora','Snow mountain','Living room','Village','Sunset','Candy land']);
const treeRow=group('Tree colour','tree',Object.keys(GREENS),grow);
const leaf=document.createElement('input');leaf.type='color';leaf.value=S.leaf;
leaf.oninput=()=>{const mix=(to,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(leaf.value.substr(i,2),16)*(1-k)+to*k).toString(16).padStart(2,'0')).join('');
  GREENS.Custom=[mix(0,.55),leaf.value,mix(255,.4)];S.tree='Custom';[...treeRow.children].forEach(c=>c.setAttribute('aria-pressed',false));grow()};
const ll=document.createElement('label');ll.textContent='Your own tree colour ';ll.append(leaf);sec.append(ll);
slider('Fullness','width',.7,1.2,.05,grow);slider('Wind','wind',0,2.5,.1);slider('Snow','snow',0,200,10);
group('Bauble finish','finish',['Glossy','Matte','Striped','Glitter']);
group('Topper','top',['Star','Angel','Snowflake','Bow','None']);
group('Garland','garland',['Gold','Red tinsel','Pearls','Fairy lights','None']);
group('Lights','lights',['Steady','Twinkle','Chase','Rainbow','Off']);
group('Snowman','snowman',['Yes','No']);
group('Gifts','gifts',['Few','More','None']);
const acts=group('Colour theme','theme',Object.keys(THEMES),auto);
button(acts,'✨ Decorate for me',auto);
button(acts,'🌲 Plain green tree',()=>{keep();items=[];Object.assign(S,{tree:'Nordmann',garland:'None',top:'None'});sync.forEach(f=>f());grow()});
button(acts,'Undo',()=>{if(hist.length)items=JSON.parse(hist.pop())});
button(acts,'Clear decorations',()=>{keep();items=[]});
button(acts,'Save picture',()=>{const a=document.createElement('a');a.download='my-tree.png';a.href=cv.toDataURL();a.click()});

grow();auto();hist=[];
requestAnimationFrame(function loop(t){draw(t);requestAnimationFrame(loop)});