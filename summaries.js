// Daily summaries: one source for the portal page, the FulfilPro summary, the reports and the email, so the numbers always agree.
// Sample data only. A summary never holds a phone, an email or a contact name.
const SDAY={1:'Mon 1 Feb',2:'Tue 2 Feb',3:'Wed 3 Feb',4:'Thu 4 Feb',5:'Fri 5 Feb',8:'Mon 8 Feb',9:'Tue 9 Feb'},SDAYS=[1,2,3,4,5,8,9];
const LONG={Mon:'Monday',Tue:'Tuesday',Wed:'Wednesday',Thu:'Thursday',Fri:'Friday'},longDay=d=>`${LONG[SDAY[d].slice(0,3)]} ${d} February 2027`;
const esc_=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
// given, completed, not finished, new clients, interested, quotes, opportunities
const SUMN={'Daniel Reyes':{1:[48,46,2,3,9,4,5],2:[47,46,1,2,8,3,4],3:[48,45,3,3,9,3,5],4:[46,44,2,2,7,2,3],5:[48,47,1,3,9,4,5],8:[48,45,3,3,10,4,5],9:[50,32,0,5,10,5,7]},
'Priya Nair':{1:[40,38,2,1,7,2,3],2:[39,38,1,2,6,2,3],3:[40,39,1,1,6,2,2],4:[37,36,1,2,6,2,3],5:[40,38,2,1,7,2,3],8:[40,38,2,2,8,3,4],9:[40,28,0,2,7,2,4]}};
// signed in, sent, what the contractor added. No sent time: it went by itself at midnight.
const SUMT={'Daniel Reyes':{1:['8:29 am','4:36 pm','Good first day. Schools ask for prices before anything else.'],2:['8:30 am','4:21 pm',''],3:['8:32 am','',''],4:['8:28 am','4:15 pm','Many clubs train on Thursday, so nobody answers after 3 pm.'],5:['8:31 am','4:48 pm','Three people asked if we do beanies for winter.'],8:['8:30 am','4:41 pm','Clubs answer best after 2 pm. Two of them asked if we can print names on the back of the caps.'],9:['8:31 am','','']},
'Priya Nair':{1:['9:01 am','2:55 pm',''],2:['9:00 am','2:49 pm','Companies want to know how long embroidery takes.'],3:['9:03 am','2:58 pm',''],4:['9:02 am','2:40 pm','Slow morning, many offices were closed.'],5:['9:00 am','2:57 pm',''],8:['9:01 am','2:52 pm','Mining companies ask for samples before they talk about price.'],9:['9:02 am','','']}};
const SNOTE={'Daniel Reyes8':{'Wandoo Football Club':'Call after 6 pm, they work during the day.'},'Priya Nair8':{'Millbrook High School':'They may need hats for the sports team next year.'}};
const PRE='Acacia Bay,Amberline,Ashgrove,Bankside,Bellbird,Blackbutt,Bluegum,Brookvale,Calder,Cedar Point,Clifton Hill,Corella,Dalwood,Driftwood,Eastgate,Elmhurst,Fairwater,Fernleigh,Flametree,Gable,Glenrock,Grevillea,Harrow,Heathmont,Honeyeater,Inverloch,Jarrah,Juniper,Kingfisher,Kookaburra,Lakemont,Larkspur,Linton,Magpie,Maplewood,Marlow,Mirrabay,Mooringa,Nerida,Oakdale,Paperbark,Pelican,Quarry Hill,Rainbow,Ridgeline,Rosewood,Saltbush,Silverdale,Stonebridge,Tallowood,Tranby,Waratah,Yarrabend'.split(',');
const SUF=[['Public School','Primary','High School','College'],['Netball Club','Football Club','Cricket Club','Bowls Club','Swim Club'],['Plumbing','Electrical','Joinery','Transport','Dental','Landscaping','Motors']];
const sname=(seed,i)=>{const s=SUF[(i+seed)%3];return PRE[(i*7+seed*11)%53]+' '+s[((i/3|0)+seed)%s.length]};
const REST=['Not interested','Call back later','No answer','Not interested','Left a message','Call back later','Not interested','No answer','Not interested','Left a message'];
const srow=(c,r,n='',d='',own=0)=>({c,r,n,d,own});
// Daniel, today, before the open call is completed: 31 clients from the office, newest first, then his own.
const T9=[['Dunmore Joinery','Not interested'],['Harbourline Marine','Interested','','Office calls 12 Feb'],['Ridge Road Primary','Call back later','','Call again 15 Feb'],['Cooper Street Primary','Interested','Catalogue','Call again 15 Feb'],['Ashgrove Bowls Club','Interested','Quote','Call again 11 Feb'],['Vista Plumbing','No answer'],['Torrens Park School','Interested','Quote','Call again 10 Feb'],['Kingfisher Transport','Interested','Quote','Call again 16 Feb'],['Paperbark Primary','Interested','','Call again 17 Feb']].map(x=>srow(...x));
T9.push(...Array.from({length:22},(_,i)=>{const r=REST[i%10];return srow(sname(4,i+2),r,'',r==='Call back later'?'Call again '+(15+i%5)+' Feb':'')}));
const T9own=[['Marsh & Sons Building','Interested','','Call again 15 Feb',1],['Lowanna Netball Club','Call back later','','',1],['Westbrook Surf Club','Interested','Quote','',1],['Fernhill Golf Club','Interested','Sample','Call again 12 Feb',2],['Oakfield Early Learning','Call back later','','Call again 11 Feb',1],['Delta Signs','Not interested','','',1]].map(x=>srow(...x));
const sameRow=srow('Northvale Grammar School','Interested','Quote','Call again 15 Feb');
/** One contractor's summary for one day. A summary sent from the portal in this browser replaces today's sample. */
function sumOf(w,d){d=+d;let live=null;if(d===9&&w==='Daniel Reyes')try{live=JSON.parse(localStorage.getItem('fp-sum'))}catch{}
const t=SUMT[w][d],n=SUMN[w][d],base={w,d,inn:t[0]};
if(live)return{...base,...live,sent:true};
if(d===9)return{...base,n,sent:false,rows:w==='Daniel Reyes'?[sameRow,...T9]:[],own:w==='Daniel Reyes'?T9own:[],left:[],text:'',notes:{}};
const seed=d*3+(w==='Priya Nair'?1:0),own=n[3],oi=Math.min(own-1,2),gi=n[4]-oi,fix=w+d==='Daniel Reyes8'?srow('Wandoo Football Club','Call back later','','Call again 10 Feb'):w+d==='Priya Nair8'?srow('Millbrook High School','Not interested'):null;
const nx=i=>'Call again '+(d+7+(i%2?7:0))+' Feb',rows=Array.from({length:n[1]-(fix?1:0)},(_,i)=>{const r=i<gi?'Interested':REST[(i-gi)%10];return srow(sname(seed,i),r,i<n[5]?'Quote':i===n[5]&&i<gi?'Sample':'',r==='Interested'||r==='Call back later'?nx(i):'')});
if(fix)rows.splice(gi,0,fix);
return{...base,n,sent:true,auto:!t[1],out:t[1],text:t[2],notes:SNOTE[w+d]||{},rows,own:Array.from({length:own},(_,i)=>w+d==='Daniel Reyes8'&&!i?srow('Fernhill Golf Club','Interested','Sample','Call again 12 Feb',1):srow(sname(seed,47+i),i<oi?'Interested':'Call back later','',i<oi?nx(i):'',1)),left:Array.from({length:n[2]},(_,i)=>sname(seed,50+i))}}
const RESC={Interested:'green','Call back later':'amber','Wrong number':'red'};
