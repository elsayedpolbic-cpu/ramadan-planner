/* مواقيت الصلاة محسوبة على الجهاز: مصر (الهيئة المصرية 19.5/17.5)، السعودية (أم القرى 18.5، والعشاء بعد المغرب 90 دقيقة، و120 في رمضان) */
const CITIES=(()=>{const o={},add=(c,tz,s)=>s.split(';').forEach(r=>{const[n,a,b]=r.split(',');o[n]={c,tz,lat:+a,lng:+b}});
add('مصر','Africa/Cairo','القاهرة,30.0444,31.2357;الجيزة,30.0131,31.2089;الإسكندرية,31.2001,29.9187;المنصورة,31.0409,31.3785;طنطا,30.7865,31.0004;الزقازيق,30.5877,31.502;بورسعيد,31.2653,32.3019;السويس,29.9668,32.5498;الفيوم,29.3084,30.8428;المنيا,28.1099,30.7503;أسيوط,27.181,31.1837;الأقصر,25.6872,32.6396;أسوان,24.0889,32.8998');
add('السعودية','Asia/Riyadh','الرياض,24.7136,46.6753;مكة المكرمة,21.4225,39.8262;المدينة المنورة,24.4672,39.6111;جدة,21.4858,39.1925;الدمام,26.4207,50.0888;الطائف,21.2703,40.4158;بريدة,26.326,43.975;تبوك,28.3838,36.555;حائل,27.5114,41.7208;أبها,18.2164,42.5053;جازان,16.8892,42.5511;نجران,17.4917,44.1322');return o})();
function tzOff(t,tz){const p={};for(const x of(tzOff[tz]??=new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric'})).formatToParts(t))p[x.type]=+x.value;return Math.round((Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute)-Math.floor(t/6e4)*6e4)/6e4)}
function prayerTimes(d,c,ram){
 const R=Math.PI/180,sn=x=>Math.sin(x*R),cs=x=>Math.cos(x*R),mid=Date.parse(d+'T00:00Z'),eg=c.tz==='Africa/Cairo';
 const sun=h=>{const D=(mid/864e5+2440587.5)-2451545+h/24,g=357.529+.98560028*D,q=280.459+.98564736*D,L=q+1.915*sn(g)+.02*sn(2*g),e=23.439-.00000036*D;let ra=Math.atan2(cs(e)*sn(L),cs(L))/R/15;let E=q/15-ra;E-=24*Math.round(E/24);return[Math.asin(sn(e)*sn(L))/R,E]};
 const noon=h=>12-c.lng/15-sun(h)[1];
 const at=(alt,s)=>{let h=12-c.lng/15+s*6;for(let i=0;i<4;i++){const dc=sun(h)[0],A=typeof alt==='function'?alt(dc):alt;h=noon(h)+s*Math.acos((sn(A)-sn(dc)*sn(c.lat))/(cs(dc)*cs(c.lat)))/R/15}return h};
 const ms=h=>mid+Math.round(h*60)*6e4,mg=at(-.833,1);
 return{fajr:ms(at(eg?-19.5:-18.5,-1)),sunrise:ms(at(-.833,-1)),dhuhr:ms(noon(12-c.lng/15)),asr:ms(at(dc=>Math.atan(1/(1+Math.tan(Math.abs(c.lat-dc)*R)))/R,1)),maghrib:ms(mg),isha:eg?ms(at(-17.5,1)):ms(mg)+(ram?120:90)*6e4}}
