// =====================================================================================
// MAHAVRUKSHA PROJECT PAGES: one page per listing at www.mahavruksha.com/projects/<name>
// Used by: projects/<name>.html (the pages), 404.html (pages not uploaded yet) and index.html
// (Admin > "Project pages": makes the pages and their WhatsApp preview pictures).
// Each page loads the latest details from the database when it opens, so prices and text
// stay current. The WhatsApp preview (picture, name, price) is fixed inside the page file,
// so download the pages again from Admin after changing a project's name, price or photo.
// =====================================================================================
(function(){
"use strict";
const SITE="https://www.mahavruksha.com",PHONE="919980802017",PHONE_TXT="+91-9980802017",EMAIL="mahavruksha.contact@gmail.com";
const AGENT_RERA="PRM/KA/RERA/1251/446/AG/261103/008090";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const N=x=>Number(x).toLocaleString("en-IN");
const fmt=p=>p>=1e7?"₹"+ +(p/1e7).toFixed(2)+" Cr":p>=1e5?"₹"+ +(p/1e5).toFixed(2)+" Lakh":"₹"+Number(p).toLocaleString("en-IN");
const num=v=>+v||0;
const slug=s=>String(s||"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,70)||"project";
// The page name in the link. Saved with the listing (so renaming a project keeps old links working);
// older listings use their title.
const pslug=p=>/^[a-z0-9-]{1,80}$/.test(p.slug||"")?p.slug:slug(p.title);
const pageUrl=p=>SITE+"/projects/"+pslug(p);
const isSitePhoto=s=>/^marketing(_[a-z0-9]{1,30})?\/[\w-]{1,80}\.(jpe?g|png|webp)$/i.test(s||"");
const isData=s=>/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(s||"");
const photoSrc=s=>isData(s)?s:isSitePhoto(s)?"/"+s:"";
const lines=s=>Array.isArray(s)?s.map(String):String(s||"").split(/\r?\n/);

// Extra details for projects listed before the Configurations / Amenities / More photos boxes were added
// to Admin. When the admin saves the project in Admin, the saved text is used instead of this.
const EXTRA={
"p1796938895589":{configs:"1, 2, 3 & 4 BHK apartments | 1,063 – 2,415 sq.ft | from ₹1.65 Cr",amenities:"Clubhouse\nSwimming pools\nCricket ground\nSports courts\nWellness gardens"},
"p1797097645986":{configs:"Residential plots | 1,200 – 2,540 sq.ft | from ₹96 Lakh",amenities:"Sports amenities\nCommercial spaces within the community\n388 plots on 26.14 acres"},
"p1797097691451":{configs:"2, 3 & 4 BHK apartments | 1,240 – 2,846 sq.ft | from ₹1.8 Cr",amenities:"New York-themed township on about 33 acres\nSOBHA Madison Heights towers\nSOBHA Hamptons towers"},
"p1797100063215":{configs:"2 BHK | from 1,173 sq.ft | \n3 BHK | up to 1,866 sq.ft | ",amenities:"20,300 sq.ft clubhouse\n7,800 sq.ft swimming pool\n69 amenities\n504 homes on 8.6 acres\nClose to NICE Road"},
"p1797100064682":{configs:"3 BHK | from 1,770 sq.ft | \n4 BHK | up to 2,773 sq.ft | ",amenities:"22,500 sq.ft clubhouse\n5.5 acres of open space\nNext to Kogilu Lake\nAbout 20 km from the airport\n429 homes on 7.32 acres"},
"p1797100566852":{configs:"1 BHK | 718 – 768 sq.ft | from ₹77.56 Lakh\n2 BHK | 1,293 – 1,494 sq.ft | \n2.5 BHK | 1,787 – 1,811 sq.ft | \n3 BHK | 2,014 – 2,023 sq.ft | \n3.5 BHK | 2,295 – 2,333 sq.ft | up to ₹2.38 Cr",
 amenities:"Swimming pool\nGym\nYoga studio\nParty hall\nCo-working space\nConference room\nIndoor games\nGuest lounge\nBasketball court\nTennis court\nBadminton court\nKids' play area\nElders' seating area\nDesigner landscapes",
 photos:"marketing_meda/meda-the-water-edge.jpg"}
};
const extra=(p,k)=>p[k]!=null?p[k]:(EXTRA[p.id]||{})[k]||"";

const pmax=p=>num(p.priceMax)>num(p.price)?num(p.priceMax):num(p.price);
const isRent=p=>p.listing==="Rent";
const priceFrom=p=>!num(p.price)?"Price on request":isRent(p)?fmt(num(p.price))+" /month":"From "+fmt(num(p.price));
// Expected monthly rent, only when entered in Admin
const rentFact=p=>{const a=num(p.rentMin),b=num(p.rentMax);return isRent(p)||!a?"":fmt(a)+(b>a?" – "+fmt(b):"")+" a month*"+(p.stage&&p.stage!=="Ready to move"?" (once ready)":"")};
const priceRange=p=>!num(p.price)?"Price on request":fmt(num(p.price))+(pmax(p)>num(p.price)?" – "+fmt(pmax(p)):"")+(isRent(p)?" /month":"");
const bhk=p=>num(p.beds)?num(p.beds)+(num(p.bedsMax)>num(p.beds)?"–"+num(p.bedsMax):"")+" BHK":"";
const size=p=>num(p.area)?N(num(p.area))+(num(p.areaMax)>num(p.area)?" – "+N(num(p.areaMax)):"")+" sq.ft":"";
const typeLabel=p=>p.type==="Independent House / Building"?"Independent House / Building":(p.type||"Property")+(p.type==="Plot"?"s":p.type==="Farmland"||p.type==="Commercial"?"":"s");
const place=p=>[p.loc,p.city].filter(Boolean).join(", ");
function configs(p){const L=lines(extra(p,"configs")).map(l=>l.split("|").map(x=>x.trim())).filter(r=>r[0]);
if(L.length)return L;return [[(bhk(p)?bhk(p)+" ":"")+(p.type||""),size(p),num(p.price)?priceRange(p):""]]}
const amenities=p=>[...new Set(lines(extra(p,"amenities")).flatMap(l=>l.includes(",")&&!/\d,\d/.test(l)?l.split(","):[l]).map(x=>x.trim()).filter(Boolean))].slice(0,40);
const photos=p=>[...new Set([p.img,...lines(extra(p,"photos")).map(x=>x.trim())].filter(x=>isData(x)||isSitePhoto(x)))].slice(0,12);
const devName=p=>p.dev||"";
const ogTitle=p=>p.title+" · "+priceFrom(p);
// Deal entered in Admin (e.g. "Pay 20% now, rest on possession"); also shown in the home page's top banner.
// With an end date (offerEnd "2026-12-31") the deal disappears on its own after that day.
const isDay=s=>/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(s||"");
const todayIso=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const offer=p=>isDay(p.offerEnd)&&p.offerEnd<todayIso()?"":String(p.offer||"").trim().slice(0,70);
const dayLabel=s=>isDay(s)?+s.slice(8)+" "+MON[+s.slice(5,7)-1]+" "+s.slice(0,4):"";
const offerTill=p=>offer(p)&&isDay(p.offerEnd)?` <small>· valid till ${dayLabel(p.offerEnd)}</small>`:"";
// Google shows about 65 letters of a title and 160 of a description: use the fullest wording that fits
const fit=(L,n)=>L.find(x=>x.length<=n)||(x=>x.length<=n?x:x.slice(0,n-1).replace(/\s+\S*$/,"")+"…")(L[L.length-1]);
const shortLoc=p=>String(p.loc||p.city||"").replace(/\s*\([^)]*\)/g,"").split(",")[0].trim();
function seoTitle(p){const t=String(p.title||"").trim(),s=t.replace(/\s*\([^)]*\)/g,"").trim(),l=shortLoc(p),at=l&&!t.toLowerCase().includes(l.toLowerCase())?", "+l:"",pr=num(p.price)?" | "+priceFrom(p):"",M=" | MahaVruksha";
return fit([t+at+pr+M,s+at+pr+M,t+at+M,s+at+M,t+pr+M,s+pr+M,t+M,s+M,s],65)}
function seoDesc(p){const t=String(p.title||"").trim(),k=[bhk(p),typeLabel(p)].filter(Boolean).join(" "),l=place(p),sl=shortLoc(p)+(p.loc&&p.city?", "+p.city:""),b=devName(p)?" by "+devName(p):"",pr=num(p.price)?" "+priceFrom(p)+".":"",sz=size(p)?", "+size(p):"",C=" Call MahaVruksha: "+PHONE_TXT+".";
return fit([t+b+": "+k+sz+" at "+l+"."+pr+C,t+": "+k+sz+" at "+l+"."+pr+C,t+": "+k+sz+" at "+sl+"."+pr+C,t+": "+k+" at "+sl+"."+pr+C,t+": "+k+"."+pr+C,t+"."+pr+C],165).replace(/ at (Off|Near) /,(m,w)=>" "+w.toLowerCase()+" ")}
function ogDesc(p){return (offer(p)?"🎉 "+offer(p)+". ":"")+[[bhk(p),typeLabel(p)].filter(Boolean).join(" "),size(p),place(p)].filter(Boolean).join(" · ")+"."+(devName(p)?" By "+devName(p)+".":"")+" Call or WhatsApp MahaVruksha Realty and Developers: "+PHONE_TXT+"."}
// Changes to these fields change the page file or its preview picture (used to tell the admin a page needs uploading again)
function sig(p){const s=JSON.stringify([pslug(p),p.title,p.listing,num(p.price),num(p.priceMax),p.loc,p.city,p.type,num(p.beds),num(p.bedsMax),num(p.area),num(p.areaMax),p.dev||"",p.stage||"",p.img||""])+(offer(p)?"|"+offer(p):"")+(rentFact(p)?"|r"+rentFact(p):"")+"|d2";
let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(36)}
const waText=p=>"Hello MahaVruksha, I am interested in "+p.title+" ("+place(p)+"). Please share the price list, floor plans and site-visit details.\n"+pageUrl(p);
const waLink=t=>"https://wa.me/"+PHONE+"?text="+encodeURIComponent(t);
const mapLink=p=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent([p.title,p.loc,p.city].filter(Boolean).join(", "));
// Project stages (same list as STAGES in index.html): badge colour and the note under the price
const STAGE={"Pre-launch":["","#6b3fa0","🚀 Pre-launch project: early-bird prices before the official launch."],"New launch":["nl","#b8860b","✨ New launch: just opened for booking, with the widest choice of homes."],
"Ongoing":["og","#1f64a3","🏗️ Ongoing project: under construction and open for booking."],"Ready to move":["rm","#2e9b64","🔑 Ready to move: construction is complete. Call us to see the homes."],
"Upcoming":["up","#c2571a","🕒 Upcoming project: not open for booking yet. Call us to register your interest."]};
const stageNote=p=>(STAGE[p.stage]||[])[2]||"";
// Possession: saved in Admin as year-month ("2028-12"); Ready-to-move projects always show "Ready to move"
const MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const isPoss=s=>/^\d{4}-(0[1-9]|1[0-2])$/.test(s||"");
const possLabel=p=>p.stage==="Ready to move"?"Ready to move":isPoss(p.possession)?MON[+p.possession.slice(5)-1]+" "+p.possession.slice(0,4):"";

// ---------- Shortlist and recently viewed: kept in the visitor's browser only (no login, nothing sent to us) ----------
const getIds=k=>{try{const a=JSON.parse(localStorage.getItem(k)||"[]");return Array.isArray(a)?a.filter(x=>typeof x==="string"&&/^[\w-]{1,40}$/.test(x)):[]}catch(e){return []}};
const setIds=(k,a)=>{try{localStorage.setItem(k,JSON.stringify(a))}catch(e){}};
const favs=()=>getIds("mvFav");
function toggleFav(id){const a=favs(),on=a.includes(id);setIds("mvFav",on?a.filter(x=>x!==id):[id,...a].slice(0,30));return !on}
function addRecent(id){if(!/^[\w-]{1,40}$/.test(id||""))return;setIds("mvRecent",[id,...getIds("mvRecent").filter(x=>x!==id)].slice(0,12))}

// ---------- EMI, stamp duty and registration estimate (project page) ----------
// Karnataka rates, same as Vruksha Mitra's "Stamp duty" answer in index.html. CHECK THESE WHEN THE RULES CHANGE.
// Stamp duty by property value: 2% up to ₹20 lakh, 3% up to ₹45 lakh, 5% above; plus cess (10% of the duty) and surcharge (2% of the duty).
// Registration fee 2%. GST 5% on under-construction homes (1% for affordable homes); none on ready homes with OC or on plots.
const KA_CITY=/^(bengaluru|mysuru|mangaluru|hubballi|dharwad|belagavi|kalaburagi|tumakuru|shivamogga|davanagere|ballari|udupi|hoskote|devanahalli|anekal|doddaballapur|chikkaballapur|nelamangala|ramanagara|kolar|bidadi)$/i;
const RATE={duty:v=>v<=2e6?.02:v<=4.5e6?.03:.05,cess:.10,surcharge:.02,reg:.02,gst:.05,loan:8.5,down:20,years:20};
const isKA=p=>KA_CITY.test(String(p.city||"").trim());
const hasGst=p=>p.stage!=="Ready to move"&&!["Plot","Farmland"].includes(p.type);
function calcHtml(p){return `<section class="calc sans" id="calc" data-ka="${isKA(p)?1:0}" data-gst="${hasGst(p)?1:0}"><h2>EMI${isKA(p)?" &amp; registration cost":""} calculator</h2>
<div class="cg"><label>Property price (₹)<input id="cpr" type="number" min="0" step="100000" inputmode="numeric" value="${num(p.price)||""}" placeholder="e.g. 15000000"></label>
<label>Down payment (%)<input id="cdp" type="number" min="0" max="100" step="5" inputmode="decimal" value="${RATE.down}"></label>
<label>Interest rate (% a year)<input id="crt" type="number" min="1" max="20" step="0.05" inputmode="decimal" value="${RATE.loan}"></label>
<label>Loan tenure (years)<input id="cyr" type="number" min="1" max="30" inputmode="numeric" value="${RATE.years}"></label></div>
${num(p.price)?"":`<p class="small mut" style="margin:10px 0 0">The price of this project is on request. Type the amount you have in mind to see the EMI and costs.</p>`}<div class="cout" id="cout"></div>
<div class="mut small">An estimate to help you plan, not a quote. Banks set the final loan amount and rate${isKA(p)?"; stamp duty is charged on the higher of the price and the government guidance value":""}. We confirm the exact costs before you book.</div></section>`}
function calcRun(){const s=document.getElementById("calc");if(!s)return;const g=id=>Math.max(0,+document.getElementById(id).value||0);
const v=g("cpr"),dp=Math.min(100,g("cdp")),rt=g("crt"),yr=Math.min(30,g("cyr")),L=v*(1-dp/100),n=yr*12,r=rt/1200;
const emi=!L||!n?0:r?L*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1):L/n,R=x=>"₹"+Math.round(x).toLocaleString("en-IN");
const rows=[["Loan amount",v?fmt(L):"–"],["Monthly EMI",emi?R(emi):"–"],["Total interest over "+yr+" years",emi?fmt(emi*n-L):"–"]];
let up=v*dp/100;const extra=[];
if(s.dataset.ka==="1"&&v){const d=v*RATE.duty(v),duty=d*(1+RATE.cess+RATE.surcharge),reg=v*RATE.reg;up+=duty+reg;
extra.push(["Stamp duty "+Math.round(RATE.duty(v)*100)+"% + cess + surcharge",fmt(duty)],["Registration fee 2%",fmt(reg)])}
if(s.dataset.gst==="1"&&v)extra.push(["GST 5% if not included in the price (1% for affordable homes)",fmt(v*RATE.gst)]);
document.getElementById("cout").innerHTML=`<div class="ce"><small>Monthly EMI</small><b>${emi?R(emi):"–"}</b></div><table>${rows.slice(0,1).concat(rows.slice(2),extra).map(x=>`<tr><td>${esc(x[0])}</td><td><b>${esc(x[1])}</b></td></tr>`).join("")}
${v?`<tr class="tot"><td>Cash needed before the loan starts (down payment${s.dataset.ka==="1"?", duty and registration":""})</td><td><b>${esc(fmt(up))}</b></td></tr>`:""}</table>`}

// ---------- Group B: floor plans, location, "Why buy here", FAQs, site visits ----------
// Admin boxes, one item per line:  plans  "2 BHK, 1,250 sq.ft | marketing_sobha/plan-2bhk.jpg"
//   nearby "IT park | Wipro Sarjapur campus | 2.5 km"   why "Short reason"   faqs "Question? | Answer"
const rows=(p,k,n)=>lines(extra(p,k)).map(l=>l.split("|").map(x=>x.trim())).filter(r=>r[0]&&r.length>=n);
const plans=p=>rows(p,"plans",2).filter(r=>isSitePhoto(r[1])).slice(0,12);
const nearby=p=>rows(p,"nearby",2).slice(0,20);
const whyList=p=>lines(extra(p,"why")).map(x=>x.trim().replace(/^[-•*]\s*/,"")).filter(Boolean).slice(0,10);
const NEAR_ICON=[[/metro|rail|station|bus|transport/i,"🚇"],[/airport/i,"✈️"],[/nature|lake|garden|beach/i,"🌳"],[/\bit\b|tech|office|business|sez|campus|corridor/i,"💼"],[/school|college|university|academy/i,"🎓"],[/hospital|clinic|medical|health/i,"🏥"],[/mall|shop|market|retail|leisure/i,"🛍️"],[/road|highway|ring|expressway|junction|flyover/i,"🛣️"]];
// Icon from the type first ("Hospital"), then from the place name
const nearIcon=(c,n)=>(NEAR_ICON.find(([re])=>re.test(c))||NEAR_ICON.find(([re])=>re.test(n))||[,"📍"])[1];
const mapEmbed=p=>"https://maps.google.com/maps?q="+encodeURIComponent([p.title,p.loc,p.city].filter(Boolean).join(", "))+"&z=14&output=embed";
const reraNo=p=>(String(p.desc||"").match(/(?:K-RERA|RERA)[^:\n]{0,30}:\s*([^\n]+?)(?:\.\s|\.$|\n|$)/)||[])[1]||"";
// FAQs: the admin's own questions first, then answers made from the listing's details
function faqs(p){const own=rows(p,"faqs",2).map(r=>[r[0],r.slice(1).join(" | ")]),t=p.title,cf=configs(p).filter(r=>r[0]),pl=possLabel(p),appr=(p.approvals||[]).filter(Boolean),out=[...own];
const has=q=>own.some(r=>r[0].toLowerCase().includes(q));
if(!has("price")&&num(p.price))out.push([`What is the price of ${t}?`,`${isRent(p)?"Rent starts at":"Prices start at"} ${priceRange(p)}${isRent(p)?"":", as published by the developer. GST, stamp duty, registration and other charges are extra unless stated"}. Prices change; call or WhatsApp us for the current price list.`]);
if(!has("configur")&&cf.length)out.push([`What home types are available in ${t}?`,cf.map(r=>[r[0],r[1]].filter(Boolean).join(", ")).join("; ")+"."]);
if(!has("possession")&&!isRent(p))out.push([`When is possession of ${t}?`,pl==="Ready to move"?"It is ready to move: construction is complete. Call us to see the homes.":pl?`Possession is planned for ${pl}, as published by the developer. Dates can change; we confirm the latest date before you book.`:"The developer has not published a date we can confirm yet. Call or WhatsApp us for the latest possession date."]);
if(!has("rera")&&appr.includes("RERA"))out.push([`Is ${t} RERA registered?`,"Yes."+(reraNo(p)?" RERA number: "+reraNo(p)+".":"")+" You can check the registration on the state RERA website."]);
if(!has("where")&&!has("locat"))out.push([`Where is ${t}?`,`${t} is at ${place(p)}${devName(p)?", by "+devName(p):""}. See the map above for directions.`]);
if(!has("loan")&&!isRent(p))out.push(["Can I get a home loan for this project?","Home loans depend on the bank's approval of the project and your own eligibility. Use the EMI calculator above for an estimate, and ask us which banks have approved this project."]);
if(!has("visit"))out.push(["How do I book a site visit?","Pick a date and time in the \"Book a site visit\" box on this page, or call or WhatsApp us on "+PHONE_TXT+". We call you to confirm the visit."]);
return out.slice(0,14)}
function faqLd(p){return JSON.stringify({"@context":"https://schema.org","@type":"FAQPage",mainEntity:faqs(p).map(([q,a])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))}).replace(/</g,"\\u003c")}
const brochureText=p=>"Hello MahaVruksha, please send me the brochure and floor plans of "+p.title+" ("+place(p)+").\n"+pageUrl(p);
const SLOTS=["Morning (10 am – 1 pm)","Afternoon (1 – 4 pm)","Evening (4 – 6 pm)"];
const dayStr=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
function visitHtml(p){const t=new Date(),a=new Date(t.getFullYear(),t.getMonth(),t.getDate()+1),b=new Date(t.getFullYear(),t.getMonth(),t.getDate()+60);
return `<div class="visit sans" id="visit"><b>📅 Book a site visit</b><div class="mut small">Pick a day and time. We call you to confirm, and can arrange a meeting at the site with the builder's team.</div>
<form id="vf" onsubmit="return false" data-t="${Date.now()}"><input id="vw" tabindex="-1" autocomplete="off" aria-hidden="true" class="hp">
<div class="vr"><label>Date<input id="vd" type="date" min="${dayStr(a)}" max="${dayStr(b)}" value="${dayStr(a)}"></label><label>Time<select id="vs">${SLOTS.map(s=>`<option>${s}</option>`).join("")}</select></label></div>
<input id="vn" placeholder="Your name" maxlength="60" autocomplete="name"><input id="vp" inputmode="numeric" placeholder="10-digit mobile number" maxlength="14" autocomplete="tel">
<label class="ck small"><input type="checkbox" id="vc"> <span>I agree to be contacted by MahaVruksha Realty and Developers about this visit. See our <a href="/#privacy" target="_blank" rel="noopener">Privacy Policy</a>.</span></label>
<button class="btn" id="vb" type="button">Book site visit</button><div class="small" id="vm" role="status"></div></form></div>`}
async function bookVisit(){const g=id=>document.getElementById(id),m=g("vm"),p=cur;if(!p)return;
const name=g("vn").value.trim(),date=g("vd").value,slot=g("vs").value;let ph=g("vp").value.replace(/\D/g,"");if(ph.length===12&&ph.startsWith("91"))ph=ph.slice(2);
if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||date<g("vd").min||date>g("vd").max){m.textContent="Please pick a date from tomorrow up to 60 days ahead.";return}
if(name.length<2){m.textContent="Please enter your name.";return}
if(!/^[6-9]\d{9}$/.test(ph)){m.textContent="Enter a valid 10-digit mobile number.";return}
if(!g("vc").checked){m.textContent="Please tick the box to agree to be contacted.";return}
const when=new Date(date+"T00:00").toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short",year:"numeric"}),wa=waLink("Hello MahaVruksha, I booked a site visit.\nProject: "+p.title+" ("+place(p)+")\nDate: "+when+"\nTime: "+slot+"\nName: "+name+"\nMobile: "+ph+"\n"+pageUrl(p));
const done=saved=>{g("visit").innerHTML=`<b>📅 ${saved?"Site visit booked ✓":"Almost done"}</b><div class="small">${esc(p.title)}<br>${esc(when)}, ${esc(slot)}</div><div class="small mut">${saved?"We'll call you on "+esc(ph)+" to confirm. To reach us faster, send it on WhatsApp too:":"We couldn't save your booking just now. Please send it to us on WhatsApp:"}</div><a class="btn wa" href="${esc(wa)}" target="_blank" rel="noopener">💬 Send on WhatsApp</a>`};
if(g("vw").value){done(true);return}
if(Date.now()-+g("vf").dataset.t<2500){m.textContent="Please check your details and press the button again.";return}
let hist=[];try{hist=JSON.parse(localStorage.getItem("mvv")||"[]").filter(t=>Date.now()-t<864e5)}catch(x){}
if(hist.length>=5){m.textContent="Daily limit reached on this device. Please call us on "+PHONE_TXT+".";return}
const b=fsRoot();if(!b){done(false);return}
g("vb").disabled=true;m.textContent="Booking…";
const S=v=>({stringValue:v}),id=p.id+"_"+ph+"_"+date.replace(/-/g,"");
try{const r=await fetch(b+"/visits?documentId="+encodeURIComponent(id)+"&key="+firebaseConfig.apiKey,{method:"POST",headers:{"Content-Type":"application/json"},
body:JSON.stringify({fields:{projectId:S(p.id),project:S(String(p.title).slice(0,120)),name:S(name),phone:S(ph),date:S(date),slot:S(slot),consent:{booleanValue:true},createdAt:{integerValue:String(Date.now())}}})});
if(r.status===409){m.textContent="";done(true);return} // already booked this day: treat as booked
if(!r.ok)throw new Error("HTTP "+r.status);try{hist.push(Date.now());localStorage.setItem("mvv",JSON.stringify(hist))}catch(x){}done(true)}
catch(x){console.warn("Site visit not saved",x);done(false)}}

// ---------- Similar projects: same city, then nearby locality, similar budget and type ----------
const words=s=>new Set(String(s||"").toLowerCase().split(/[^a-z]+/).filter(w=>w.length>3&&!/^(road|near|main|cross|layout|phase|nagar|bengaluru|north|south|east|west|greater|city|sector|off)$/.test(w)));
function similar(p,all){const pl=words(p.loc),pr=num(p.price);
return all.filter(x=>x.id!==p.id&&isRent(x)===isRent(p)&&x.city===p.city&&x.title).map(x=>{let s=0;words(x.loc).forEach(w=>{if(pl.has(w))s+=3});const xp=num(x.price);
if(pr&&xp){const k=xp/pr;s+=k>.7&&k<1.4?2:k>.5&&k<2?1:0}if(x.type===p.type)s+=1;if(x.stage===p.stage)s+=.5;return [s,x]}).sort((a,b)=>b[0]-a[0]).slice(0,4).map(a=>a[1])}
function simHtml(L){return `<h2>Similar projects</h2><div class="simg sans">${L.map(x=>{const ph=photoSrc(photos(x)[0]||"");return `<a class="sc" href="/projects/${esc(pslug(x))}"><div class="si"${ph?` style="background-image:url('${esc(ph)}')"`:""}>${ph?"":"🏙️"}</div><div class="sb"><b>${esc(x.title)}</b><span class="mut small">${esc(place(x))}</span><span class="spr">${esc(priceFrom(x))}</span>${possLabel(x)?`<span class="small mut">🔑 ${possLabel(x)==="Ready to move"?"Ready to move":"Possession "+esc(possLabel(x))}</span>`:""}</div></a>`}).join("")}</div>`}

// ---------- Locality pages: www.mahavruksha.com/localities/<s>, one per Bengaluru area in areas.js ----------
// Each page shows the area's indicative prices, Vruksha Mitra's growth view and the projects we list there.
const AREAS=()=>Array.isArray(window.MV_AREAS)?window.MV_AREAS:[];
const ASOF=()=>window.MV_AREAS_ASOF||"";
const areaUrl=a=>SITE+"/localities/"+a.s;
const BLR_CITY=/^(bengaluru|hoskote|devanahalli|anekal|attibele|chandapura|doddaballapur|nelamangala)$/i;
// The area a listing belongs to: the area word that appears first in its locality (then in its title)
function areaOf(p){if(!BLR_CITY.test(String(p.city||"").trim()))return null;
for(const t of [p.loc,p.title]){const s=String(t||"").toLowerCase();let best=null,bi=1e9;
for(const a of AREAS())for(const k of a.k||[]){const i=s.indexOf(k);if(i>=0&&i<bi){bi=i;best=a}}if(best)return best}return null}
const areaProjects=(a,all)=>all.filter(p=>p.title&&areaOf(p)===a).sort((x,y)=>(!!y.featured-!!x.featured)||(y.t||0)-(x.t||0));
const gLbl=g=>g>=8?"High":g>=6?"Good":"Steady",yLbl=y=>y>=8?"Strong":y>=6?"Good":y>=4?"Moderate":"Low",iLbl=i=>i>=8?"Well developed":i>=6?"Developing well":i>=4?"Developing":"Early stage";
const rng=r=>r?"₹"+N(r[0])+" – "+N(r[1]):"";
const est=(r,sq)=>r?fmt(Math.round(r[0]*sq/1e5)*1e5)+" – "+fmt(Math.round(r[1]*sq/1e5)*1e5):"";
const areaTitle=a=>a.n+", Bengaluru: property prices, growth outlook and projects";
function areaFaqs(a,L){const n=a.n,d=a.d||[],metro=d.find(x=>/metro|rail|road|expressway|strr/i.test(x));
const out=[[`Is ${n} a good place to buy property?`,`Vruksha Mitra rates the growth outlook in ${n} as ${gLbl(a.g).toLowerCase()} (${a.g}/10), with ${a.r.toLowerCase()} risk. ${d.join(". ")}. This is a general view, not financial advice: the right choice depends on your budget, how long you plan to hold and the project itself.`],
[`What is the price per sq.ft in ${n}?`,`Apartments are indicatively ${rng(a.apt)} per sq.ft${a.plot?` and plots ${rng(a.plot)} per sq.ft`:""}${ASOF()?" (as of "+ASOF()+")":""}. Prices vary by project, floor and facing; call us for current prices of specific projects.`],
[`Is ${n} good for rental income?`,`Rental demand in ${n} is ${yLbl(a.y).toLowerCase()} (${a.y}/10)${a.y>=7?", helped by nearby job hubs":""}.`]];
if(metro)out.push([`How is the connectivity in ${n}?`,metro+"."]);
out.push([`Which projects in ${n} does MahaVruksha offer?`,L.length?L.slice(0,8).map(p=>p.title).join(", ")+(L.length>8?" and more":"")+". See the list on this page, or call us on "+PHONE_TXT+".":`We have no listed projects in ${n} right now. Call or WhatsApp us on ${PHONE_TXT} and we'll share current options.`]);
return out}
const areaFaqLd=(a,L)=>JSON.stringify({"@context":"https://schema.org","@type":"FAQPage",mainEntity:areaFaqs(a,L).map(([q,x])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:x}}))}).replace(/</g,"\\u003c");
const meter=(lbl,v,txt)=>`<div class="mt"><span>${lbl}</span><div class="mb"><i style="width:${Math.max(0,Math.min(10,v))*10}%"></i></div><b>${esc(txt)}</b></div>`;
function areaCard(x){const ph=photoSrc(photos(x)[0]||"");return `<a class="sc" href="/projects/${esc(pslug(x))}"><div class="si"${ph?` style="background-image:url('${esc(ph)}')"`:""}>${ph?"":"🏙️"}</div><div class="sb"><b>${esc(x.title)}</b><span class="mut small">${esc(place(x))}</span><span class="spr">${esc(priceFrom(x))}</span>${possLabel(x)?`<span class="small mut">🔑 ${possLabel(x)==="Ready to move"?"Ready to move":"Possession "+esc(possLabel(x))}</span>`:""}</div></a>`}
function areaBody(a,L){const others=AREAS().filter(x=>x!==a).sort((x,y)=>(y.z===a.z)-(x.z===a.z));
const wa=waLink("Hello MahaVruksha, I am looking for property in "+a.n+", Bengaluru. Please share suitable options.\n"+areaUrl(a));
return `<nav class="crumb sans"><a href="/">Home</a> › <a href="/localities/">Bengaluru localities</a> › <span>${esc(a.n)}</span></nav>
<div class="loc-hd"><div class="dev sans">${esc(a.z)} Bengaluru</div><h1>${esc(a.n)}</h1><p class="sans mut">Property prices, Vruksha Mitra's growth view and the projects we offer in ${esc(a.n)}.</p></div>
<div class="pgrid"><div class="pmain">
<section class="lgv sans"><h2>🌳 Vruksha Mitra's growth view</h2>
<div class="mts">${meter("Growth outlook",a.g,gLbl(a.g))}${meter("Rental demand",a.y,yLbl(a.y))}${meter("Infrastructure",a.i,iLbl(a.i))}</div>
<div class="lrisk">Risk: <b>${esc(a.r)}</b></div>
<ul class="why">${(a.d||[]).map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
<div class="small mut">An indicative view from public infrastructure plans and market rates${ASOF()?" as of "+esc(ASOF()):""}. Not financial advice; we confirm current prices and approvals before you decide.</div></section>
<section><h2>Indicative prices</h2><div class="tw"><table class="sans"><tr><th>Property</th><th>Per sq.ft</th><th>Example</th></tr>
<tr><td><b>Apartment</b></td><td>${rng(a.apt)}</td><td>1,200 sq.ft ≈ ${est(a.apt,1200)}</td></tr>
${a.plot?`<tr><td><b>Plot</b></td><td>${rng(a.plot)}</td><td>1,200 sq.ft (30×40) ≈ ${est(a.plot,1200)}</td></tr>`:""}</table></div>
<div class="mut sans small">Ranges vary by project, floor, facing and approvals. GST, stamp duty and registration are extra.</div></section>
<section><h2>Projects in ${esc(a.n)}</h2><div id="lproj">${L.length?`<div class="simg sans">${L.map(areaCard).join("")}</div>`:`<p class="sans mut">No projects listed here right now. <a href="${esc(wa)}" target="_blank" rel="noopener">Ask us on WhatsApp</a> for current options.</p>`}</div></section>
<section class="faq"><h2>Frequently asked questions</h2>${areaFaqs(a,L).map(([q,x],i)=>`<details class="sans"${i?"":" open"}><summary>${esc(q)}</summary><p>${esc(x)}</p></details>`).join("")}</section>
<section><h2>Other Bengaluru localities</h2><div class="lchips sans">${others.map(x=>`<a href="/localities/${esc(x.s)}">${esc(x.n)}</a>`).join("")}</div></section>
</div>
<aside class="pside"><div class="enq" id="enquire"><b class="sans">Looking in ${esc(a.n)}?</b><div class="sans mut small">Tell us your budget; we'll share projects that fit, with current prices.</div>
<a class="btn wa" href="${esc(wa)}" target="_blank" rel="noopener">💬 WhatsApp us</a><a class="btn o" href="tel:+${PHONE}">📞 Call ${PHONE_TXT}</a><a class="btn o" href="/#mitra">🌳 Ask Vruksha Mitra</a></div></aside></div>
<div class="mbar sans"><a class="btn o" href="tel:+${PHONE}">📞 Call</a><a class="btn wa" href="${esc(wa)}" target="_blank" rel="noopener">💬 WhatsApp</a></div>`}
// The list of all localities (www.mahavruksha.com/localities/)
function areasIndexBody(all){const Z=["North","East","South","West","Central"];
return `<nav class="crumb sans"><a href="/">Home</a> › <span>Bengaluru localities</span></nav>
<div class="loc-hd"><h1>Bengaluru localities</h1><p class="sans mut">Indicative prices, Vruksha Mitra's growth view and our projects in each part of Bengaluru${ASOF()?" (rates as of "+esc(ASOF())+")":""}.</p></div>
${Z.map(z=>{const L=AREAS().filter(a=>a.z===z);return L.length?`<section><h2>${z} Bengaluru</h2><div class="lgrid sans">${L.map(a=>{const c=areaProjects(a,all).length;return `<a class="lcard" href="/localities/${esc(a.s)}"><b>${esc(a.n)}</b><span>Flats ${rng(a.apt)}/sq.ft</span><span>Growth: ${gLbl(a.g)} · Rent: ${yLbl(a.y)}</span><small>${c?c+" project"+(c>1?"s":"")+" listed":"Ask us for options"} →</small></a>`}).join("")}</div></section>`:""}).join("")}
<p class="sans small mut">Not financial advice. Prices are indicative ranges; we confirm current prices before you decide.</p>`}
// "Back to your search" on a project page, when the visitor came from a search on the Properties page in this tab (index.html saves it)
function backSearch(){let s=null;try{s=typeof sessionStorage!=="undefined"&&JSON.parse(sessionStorage.getItem("mvF")||"null")}catch(e){}
// "Change search" / "Search more properties" open the search box on the Properties page (?find=1), with the last filters filled in
const has=!!(s&&s.F),ch=`<a class="bks bks2 sans" href="/?find=1#properties">${has?"✎ Change search":"🔍 Search more properties"}</a>`;
// Wide screens: the same search as a panel fixed in the empty space left of the page, with a "Top of page" button
const rail=has?`<aside class="srail sans" aria-label="Your search"><div class="srh">Your search</div><div class="src">${s.n||0} result${s.n==1?"":"s"}</div>${s.label?`<div class="srchips">${s.label.split(" · ").map(x=>`<span>${esc(x)}</span>`).join("")}</div>`:`<div class="src">No filters</div>`}<a class="srb" href="/#properties">← Back to results</a><a class="srb o" href="/?find=1#properties">✎ Change search</a><a class="srb o" href="#" data-top>↑ Top of page</a></aside>`:"";
return rail+`<button class="totop" data-top aria-label="Back to the top of the page" title="Back to the top">↑</button><div class="bkr${has?" hasrail":""}">${has?`<a class="bks sans" href="/#properties">← Back<span class="bkx"> to your search</span>${s.label?": <b>"+esc(s.label)+"</b>":""}${s.n?" ("+s.n+"<span class=\"bkx\"> result"+(s.n==1?"":"s")+"</span>)":""}</a>`:""}${ch}</div>`}
const areaName=a=>a?a.n.replace(/\s*\([^)]*\)/g,""):"";
function areaSeo(a){const an=areaName(a);return a?fit([an+(/bengaluru/i.test(an)?"":", Bengaluru")+": Property Prices & Projects | MahaVruksha",an+": Property Prices & Projects | MahaVruksha",an+": Property Prices | MahaVruksha",an+" Property | MahaVruksha"],65):"Bengaluru Localities: Property Prices & Growth | MahaVruksha"}
function areaHead(a,L){const u=a?areaUrl(a):SITE+"/localities/",an=areaName(a),t=areaSeo(a);
const dsc=a?fit([0,1,2].map(i=>`${an}${/bengaluru/i.test(an)?"":", Bengaluru"}: flats ${rng(a.apt)} per sq.ft${a.plot?", plots "+rng(a.plot)+" per sq.ft":""}.${i<2?` Growth outlook ${gLbl(a.g).toLowerCase()}, rental demand ${yLbl(a.y).toLowerCase()}.`:""}${i<1&&L.length?" "+L.length+" project"+(L.length==1?"":"s")+" listed.":""} Call MahaVruksha: ${PHONE_TXT}.`),165):"Compare Bengaluru localities: indicative prices per sq.ft, growth outlook, rental demand and the projects we offer in each area.";
return `<title>${esc(t)}</title>
<meta name="description" content="${esc(dsc)}">
<link rel="canonical" href="${esc(u)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="MahaVruksha Realty and Developers">
<meta property="og:title" content="${esc(t)}">
<meta property="og:description" content="${esc(dsc)}">
<meta property="og:url" content="${esc(u)}">
<meta property="og:image" content="${SITE}/og-image.jpg">
<meta name="twitter:card" content="summary_large_image">${a?`\n<script type="application/ld+json" id="faqld">${areaFaqLd(a,L)}</script>`:""}`}
function areaPageHtml(a,all){const L=a?areaProjects(a,all):[];
return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
${areaHead(a,L)}
<meta name="theme-color" content="#0f4a32">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Inter:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="/project.css">
</head>
<body>
${HEADER}
<main id="pg" data-area="${a?esc(a.s):"*"}">
${a?areaBody(a,L):areasIndexBody(all)}
</main>
${FOOTER}
<script src="/firebase-config.js"></script>
<script src="/areas.js"></script>
<script src="/project.js"></script>
</body>
</html>
`}
// On a locality page: shows the latest projects from the database
async function runArea(s){const m=document.getElementById("pg");const a=s==="*"?null:AREAS().find(x=>x.s===s);
if(s!=="*"&&!a){m.innerHTML=`<div class="gone"><h1>Locality not found</h1><p><a class="btn" href="/localities/">See all Bengaluru localities</a></p></div>`;document.title="Locality not found | MahaVruksha";return}
let all=[];try{all=allP=await fetchAll()}catch(x){console.warn("Could not load projects",x)}
if(a){m.innerHTML=areaBody(a,areaProjects(a,all));document.title=areaSeo(a);
let ld=document.getElementById("faqld");if(!ld){ld=document.createElement("script");ld.type="application/ld+json";ld.id="faqld";document.head.appendChild(ld)}ld.textContent=areaFaqLd(a,areaProjects(a,all))}
else{m.innerHTML=areasIndexBody(all);document.title=areaSeo(null)}}
// Project pages uploaded before locality pages existed don't load areas.js: load it when needed
function needAreas(){return window.MV_AREAS?Promise.resolve():new Promise(r=>{const s=document.createElement("script");s.src="/areas.js";s.onload=s.onerror=()=>r();document.head.appendChild(s)})}
async function fillAreaLink(p){await needAreas();const a=areaOf(p),el=document.getElementById("arl");if(el&&a&&cur&&cur.id===p.id)el.innerHTML=`<a href="/localities/${esc(a.s)}">📈 ${esc(a.n)}: prices and growth outlook →</a>`}

// ---------- The page content (the part between the site header and footer) ----------
function body(p){
const ph=photos(p),cf=configs(p),am=amenities(p),appr=(p.approvals||[]).filter(Boolean),d=String(p.desc||"").trim();
const rera=(d.match(/K-RERA:\s*([^\n]+?)(?:\.\s|\.$|\n|$)/)||[])[1]||"";
const facts=[["Price",priceRange(p)],["Expected rent",rentFact(p)],["Configuration",bhk(p)?bhk(p)+" "+(p.type||""):p.type||""],["Size",size(p)],["Possession",possLabel(p)],["Location",place(p)],["Developer",devName(p)],["Approvals",appr.join(", ")]].filter(f=>f[1]);
const opt=cf.map(r=>r[0]).filter(Boolean);
return `<nav class="crumb sans"><a href="/">Home</a> › <a href="/#properties">Properties</a>${devName(p)?` › <a href="/#developer/${esc(slug(devName(p)))}">${esc(devName(p))}</a>`:""} › <span>${esc(p.title)}</span></nav>${backSearch()}
<div class="pgrid"><div class="pmain">
<div class="gal">${ph.length?`<img id="gmain" src="${esc(photoSrc(ph[0]))}" alt="${esc(p.title)}">`:`<div class="noimg">🏙️</div>`}${STAGE[p.stage]?`<span class="stg ${STAGE[p.stage][0]}">${esc(p.stage)}</span>`:""}</div>
${ph.length>1?`<div class="thumbs">${ph.map((s,i)=>`<button type="button" class="th${i?"":" on"}" data-src="${esc(photoSrc(s))}" aria-label="Photo ${i+1}"><img src="${esc(photoSrc(s))}" alt="" loading="lazy"></button>`).join("")}</div>`:""}
<div class="ptop">${devName(p)?`<div class="dev sans">${esc(devName(p))}</div>`:""}<h1>${esc(p.title)}</h1>
<div class="loc sans">📍 ${esc(place(p))} · <a href="${esc(mapLink(p))}" target="_blank" rel="noopener">View on map</a></div>
<div class="pr">${esc(priceFrom(p))}</div>${pmax(p)>num(p.price)?`<div class="sans mut">${esc(priceRange(p))}</div>`:""}${offer(p)?`<div class="offer sans">🎉 ${esc(offer(p))}${offerTill(p)}</div>`:""}
<div class="badges sans">${p.listing?`<span>${isRent(p)?"For rent":"For sale"}</span>`:""}${p.type?`<span>${esc(p.type)}</span>`:""}${possLabel(p)&&p.stage!=="Ready to move"?`<span>🔑 Possession ${esc(possLabel(p))}</span>`:""}${appr.map(a=>`<span class="ok">✓ ${esc(a)} approved</span>`).join("")}</div>
${stageNote(p)?`<div class="note sans">${esc(stageNote(p))}</div>`:""}</div>
<div class="facts sans">${facts.map(f=>`<div><small>${f[0]}</small><b>${esc(f[1])}</b></div>`).join("")}</div>${rentFact(p)?`<p class="sans" style="font-size:13px;color:var(--mut);margin:8px 0 0">* Expected rent is indicative and not guaranteed. It depends on the unit, furnishing and demand.</p>`:""}
<section><h2>Configurations &amp; prices</h2><div class="tw"><table class="sans"><tr><th>Home type</th><th>Size</th><th>Price</th></tr>${cf.map(r=>`<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1]||"–")}</td><td>${esc(r[2]||"Call for price")}</td></tr>`).join("")}</table></div>
<div class="mut sans small">${isRent(p)?"Rent per month; deposit and maintenance as agreed with the owner.":"Prices are starting prices published by the developer and can change. GST, stamp duty, registration and other charges are extra unless stated."}</div></section>
${whyList(p).length?`<section><h2>Why buy here</h2><ul class="why sans">${whyList(p).map(a=>`<li>${esc(a)}</li>`).join("")}</ul></section>`:""}
${am.length?`<section><h2>Amenities &amp; highlights</h2><ul class="am sans">${am.map(a=>`<li>${esc(a)}</li>`).join("")}</ul></section>`:""}
${plans(p).length?`<section><h2>Floor plans</h2><div class="plans sans">${plans(p).map(r=>`<a href="${esc(photoSrc(r[1]))}" target="_blank" rel="noopener"><img src="${esc(photoSrc(r[1]))}" alt="${esc(r[0])} floor plan" loading="lazy"><span>${esc(r[0])}</span></a>`).join("")}</div></section>`:""}
${isRent(p)?"":`<div class="bro sans"><span>📄 Want the full brochure and all floor plans?</span><a class="btn wa" href="${esc(waLink(brochureText(p)))}" target="_blank" rel="noopener">Get brochure on WhatsApp</a></div>`}
<section><h2>Location</h2><div class="mapw"><iframe src="${esc(mapEmbed(p))}" title="Map: ${esc(p.title)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
<div class="sans small mut mapl">📍 ${esc(place(p))} · <a href="${esc(mapLink(p))}" target="_blank" rel="noopener">Open in Google Maps</a></div><div class="sans small arl" id="arl"></div>
${nearby(p).length?`<h3 class="sans nh">Nearby</h3><ul class="near sans">${nearby(p).map(r=>`<li><i>${nearIcon(r[0],r[1])}</i><span><b>${esc(r[1])}</b><small>${esc(r[0])}</small></span>${r[2]?`<em>${esc(r[2])}</em>`:""}</li>`).join("")}</ul><div class="sans small mut">Distances and travel times are approximate, as published by the developer${nearby(p).some(r=>/≈/.test(r[2]||""))?"; ≈ marks a straight-line distance measured from the developer's map, and the road is usually longer":""}.</div>`:""}</section>
${d?`<section><h2>About ${esc(p.title)}</h2>${d.split(/\n\s*\n|\n/).filter(x=>x.trim()).map(x=>`<p>${esc(x.trim())}</p>`).join("")}</section>`:""}
${rera?`<section class="sans small mut">Project K-RERA: <b>${esc(rera)}</b></section>`:""}
${isRent(p)?"":calcHtml(p)}
<section class="faq"><h2>Frequently asked questions</h2>${faqs(p).map(([q,a],i)=>`<details class="sans"${i?"":" open"}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</section>
<section id="sim" hidden></section>
</div>
<aside class="pside"><div class="enq" id="enquire"><div class="pr">${esc(priceFrom(p))}</div>${offer(p)?`<div class="offer sans">🎉 ${esc(offer(p))}${offerTill(p)}</div>`:""}<div class="sans mut small">${esc(p.title)}, ${esc(p.loc||p.city||"")}</div>
<a class="btn wa" href="${esc(waLink(waText(p)))}" target="_blank" rel="noopener">💬 WhatsApp enquiry</a><a class="btn o" href="tel:+${PHONE}">📞 Call ${PHONE_TXT}</a>
<form id="eqf" class="sans" onsubmit="return false"><b>Get the price list &amp; floor plans</b>
<input id="eqn" placeholder="Your name" maxlength="60" autocomplete="name">
${opt.length>1?`<select id="eqc"><option value="">Interested in (optional)</option>${opt.map(o=>`<option>${esc(o)}</option>`).join("")}</select>`:""}
<textarea id="eqm" rows="2" maxlength="300" placeholder="Your question (optional)"></textarea>
<button class="btn" id="eqs" type="button">Send enquiry on WhatsApp</button><div class="mut small">Opens WhatsApp with your message to MahaVruksha. We don't store these details on the website.</div></form>
<div class="sans small mut">Or email <a href="mailto:${EMAIL}?subject=${encodeURIComponent("Enquiry: "+p.title)}">${EMAIL}</a></div>
<button class="btn o fav" id="fav" type="button" data-id="${esc(p.id)}" aria-pressed="false">♡ Save to shortlist</button><a class="sans small" id="favl" href="/#shortlist" hidden>View your shortlist &amp; compare →</a>
<button class="btn o" id="shr" type="button">🔗 Share this project</button><div class="sans small mut" id="shm"></div></div>
${visitHtml(p)}
${p.group?`<div class="gbox sans"><b>🤝 Group deal open</b><div class="small">Join other buyers of this project and let MahaVruksha ask the builder for a bulk deal. Discounts are not guaranteed.</div><a class="btn" href="/#join/${esc(p.id)}">Join group deal</a></div>`:""}
</aside></div>
<div class="mbar sans"><a class="btn o" href="tel:+${PHONE}">📞 Call</a><a class="btn o" href="#visit">📅 Visit</a><a class="btn wa" href="${esc(waLink(waText(p)))}" target="_blank" rel="noopener">💬 WhatsApp</a></div>`}

// ---------- The whole page file (projects/<name>.html), with the WhatsApp preview tags ----------
const WA_SVG='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3a.4.4 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/></svg>';
const GREV="https://share.google/CyGmuWKH6llvCCUhg";
const HEADER=`<header><a class="logo" href="/" aria-label="MahaVruksha Realty and Developers, home"><img class="lmk lmk-l" src="/logo-mark.svg" alt="" width="48" height="48"><img class="lmk lmk-d" src="/logo-mark-dark.svg" alt="" width="48" height="48"><span><b>MahaVruksha</b><small>Realty &amp; Developers</small></span></a><nav aria-label="Main"><a href="/">Home</a><a href="/#properties">Properties</a><a href="/#groupdeals">Group Deals</a><a href="/#construction">Construction</a><a href="/#sell">List Property</a><a href="/#about">About</a></nav><a class="hwa" href="https://wa.me/${PHONE}?text=${encodeURIComponent("Hello MahaVruksha, I am looking for a property.")}" rel="noopener">${WA_SVG}<span>WhatsApp Us</span></a></header>`;
const FOOTER=`<footer><div class="fw"><div><h3>MahaVruksha Realty &amp; Developers</h3><p>Your Trust, Our Commitment. Apartments, villas, independent houses, plots and farmland across Bengaluru, with group deals and honest guidance.</p><p>Call or WhatsApp: <a href="tel:+${PHONE}">${PHONE_TXT}</a></p><p>Email: <a href="mailto:${EMAIL}">${EMAIL}</a></p></div><div><h3>Explore</h3><p><a href="/#properties">All projects</a></p><p><a href="/localities/">Bengaluru localities</a></p><p><a href="/#groupdeals">Group deals</a></p><p><a href="/#construction">Home construction</a></p><p><a href="/#sell">List your property</a></p></div><div><h3>Company</h3><p><a href="/#about">About us</a></p><p><a href="${GREV}" rel="noopener">Google reviews</a></p><p><a href="/#mitra">Ask Vruksha Mitra</a></p><p><a href="/#privacy">Privacy Policy</a></p></div></div><div class="flegal">K-RERA Agent Reg. No: ${AGENT_RERA} · © MahaVruksha Realty and Developers. All rights reserved.</div></footer>`;
function headTags(p,ver){const u=pageUrl(p),img=SITE+"/projects/img/"+pslug(p)+".jpg?v="+ver,t=ogTitle(p),dsc=ogDesc(p);
return `<title>${esc(seoTitle(p))}</title>
<meta name="description" content="${esc(seoDesc(p))}">
<link rel="canonical" href="${esc(u)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="MahaVruksha Realty and Developers">
<meta property="og:title" content="${esc(t)}">
<meta property="og:description" content="${esc(dsc)}">
<meta property="og:url" content="${esc(u)}">
<meta property="og:image" content="${esc(img)}">
<meta property="og:image:secure_url" content="${esc(img)}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(t)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(t)}">
<meta name="twitter:description" content="${esc(dsc)}">
<meta name="twitter:image" content="${esc(img)}">
<script type="application/ld+json" id="faqld">${faqLd(p)}</script>`}
function pageHtml(p){const v=sig(p),data={id:p.id,slug:pslug(p),title:p.title,loc:p.loc,city:p.city,listing:p.listing,price:num(p.price),priceMax:num(p.priceMax)};
return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
${headTags(p,v)}
<meta name="mv-page" content="${esc(v)}">
<meta name="theme-color" content="#0f4a32">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Inter:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="/project.css">
</head>
<body>
${HEADER}
<main id="pg" data-id="${esc(p.id)}">
${body(p)}
</main>
${FOOTER}
<script>window.MV_PROJECT=${JSON.stringify(data).replace(/</g,"\\u003c")};</script>
<script src="/firebase-config.js"></script>
<script src="/areas.js"></script>
<script src="/project.js"></script>
</body>
</html>
`}

// ---------- WhatsApp preview picture: 1200 x 630 photo with the name, place and price ----------
function loadImg(src){return new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>rej(new Error("Could not load "+String(src).slice(0,60)));im.src=src})}
function fitText(c,t,max,font,startPx,minPx){let px=startPx;do{c.font=font.replace("{px}",px);if(c.measureText(t).width<=max)return px;px-=2}while(px>minPx);c.font=font.replace("{px}",minPx);return minPx}
function wrap2(c,t,max){const w=String(t).split(/\s+/);let a="",i=0;for(;i<w.length;i++){const x=a?a+" "+w[i]:w[i];if(c.measureText(x).width>max&&a)break;a=x}
let b=w.slice(i).join(" ");if(b&&c.measureText(b).width>max){while(b.length>1&&c.measureText(b+"…").width>max)b=b.slice(0,-1);b+="…"}return b?[a,b]:[a]}
async function previewBlob(p){const W=1200,H=630,cv=document.createElement("canvas");cv.width=W;cv.height=H;const c=cv.getContext("2d");
c.fillStyle="#0f4a32";c.fillRect(0,0,W,H);
const src=photoSrc(photos(p)[0]||"");if(src){try{const im=await loadImg(src),k=Math.max(W/im.width,H/im.height),w=im.width*k,h=im.height*k;c.drawImage(im,(W-w)/2,(H-h)/2,w,h)}catch(x){console.warn(x)}}
let g=c.createLinearGradient(0,H*.3,0,H);g.addColorStop(0,"rgba(6,30,19,0)");g.addColorStop(.45,"rgba(6,30,19,.72)");g.addColorStop(1,"rgba(6,30,19,.95)");c.fillStyle=g;c.fillRect(0,0,W,H);
g=c.createLinearGradient(0,0,0,120);g.addColorStop(0,"rgba(6,30,19,.55)");g.addColorStop(1,"rgba(6,30,19,0)");c.fillStyle=g;c.fillRect(0,0,W,120);
// brand pill, top left
try{const lg=await loadImg("/logo-mark.svg");c.fillStyle="rgba(255,255,255,.94)";rr(c,28,24,330,64,32);c.fill();c.drawImage(lg,38,28,56,56)}catch(x){c.fillStyle="rgba(255,255,255,.94)";rr(c,28,24,330,64,32);c.fill()}
c.fillStyle="#0f4a32";c.font="600 24px Georgia, serif";c.textBaseline="middle";c.fillText("MahaVruksha",100,48);c.font="italic 15px Georgia, serif";c.fillStyle="#62758a";c.fillText("Realty and Developers",101,72);
if(STAGE[p.stage]){c.font="600 22px system-ui, sans-serif";const t=p.stage.toUpperCase(),w=c.measureText(t).width+36;c.fillStyle=STAGE[p.stage][1];rr(c,W-28-w,30,w,44,22);c.fill();c.fillStyle="#fff";c.fillText(t,W-28-w+18,53)}
// text, bottom left
const X=48,MAXW=W-96;let y=H-48;c.textBaseline="alphabetic";
c.font="500 26px system-ui, sans-serif";c.fillStyle="rgba(255,255,255,.9)";const pl="📍 "+place(p);let pls=pl;while(pls.length>3&&c.measureText(pls).width>MAXW-360)pls=pls.slice(0,-2);if(pls!==pl)pls=pls.replace(/.$/,"…");c.fillText(pls,X,y);
c.font="600 24px system-ui, sans-serif";c.fillStyle="rgba(255,255,255,.85)";c.textAlign="right";c.fillText("mahavruksha.com",W-48,y);c.textAlign="left";
y-=58;const pt=priceFrom(p);c.font="700 38px system-ui, sans-serif";const pw=c.measureText(pt).width+44;c.fillStyle="#c99a4b";rr(c,X,y-44,pw,62,31);c.fill();c.fillStyle="#fff";c.fillText(pt,X+22,y);
const bt=[bhk(p),p.type].filter(Boolean).join(" ");if(bt){c.font="600 28px system-ui, sans-serif";c.fillStyle="#fff";c.fillText(bt,X+pw+22,y-2)}
y-=58;c.fillStyle="#fff";const tf="700 {px}px Georgia, serif";const px=fitText(c,p.title,MAXW,tf,64,44);let tl=[p.title];if(c.measureText(p.title).width>MAXW){c.font=tf.replace("{px}",44);tl=wrap2(c,p.title,MAXW)}
for(let i=tl.length-1;i>=0;i--){c.fillText(tl[i],X,y);y-=(tl.length>1?50:px+4)}
if(devName(p)){c.font="700 22px system-ui, sans-serif";c.fillStyle="#e7c27f";c.fillText(("BY "+devName(p)).toUpperCase().split("").join(String.fromCharCode(8202)),X,y-4)}
for(const q of [.86,.78,.7,.6,.5]){const b=await new Promise(r=>cv.toBlob(r,"image/jpeg",q));if(b&&b.size<280000)return b}
return await new Promise(r=>cv.toBlob(r,"image/jpeg",.45))}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}

// ---------- Make every page + picture, and pack them into one .zip for GitHub ----------
// opt.pic(p) = false skips that project's picture (used by the automatic GitHub build for unchanged projects)
async function buildAll(list,opt){const out=[],seen=new Set(),pic=opt&&opt.pic||(()=>true);
for(const p of list){const s=pslug(p);if(seen.has(s))continue;seen.add(s);
out.push({path:"projects/"+s+".html",data:new TextEncoder().encode(pageHtml(p))});
if(pic(p))out.push({path:"projects/img/"+s+".jpg",data:new Uint8Array(await (await previewBlob(p)).arrayBuffer())})}
const urls=["/"].concat([...seen].map(s=>"/projects/"+s));
// Locality pages: localities/index.html (the list) and one page per area
if(AREAS().length){out.push({path:"localities/index.html",data:new TextEncoder().encode(areaPageHtml(null,list))});urls.push("/localities/");
for(const a of AREAS()){out.push({path:"localities/"+a.s+".html",data:new TextEncoder().encode(areaPageHtml(a,list))});urls.push("/localities/"+a.s)}}
out.push({path:"sitemap.xml",data:new TextEncoder().encode(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u=>`<url><loc>${SITE}${u}</loc></url>`).join("\n")}\n</urlset>\n`)});
return out}
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const crc32=d=>{let c=0xFFFFFFFF;for(let i=0;i<d.length;i++)c=CRC[(c^d[i])&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0};
function zip(files){const parts=[],cen=[];let off=0;const now=new Date(),dt=((now.getHours()<<11)|(now.getMinutes()<<5)|(now.getSeconds()>>1))&0xFFFF,dd=(((now.getFullYear()-1980)<<9)|((now.getMonth()+1)<<5)|now.getDate())&0xFFFF;
for(const f of files){const name=new TextEncoder().encode(f.path),d=f.data,crc=crc32(d);
const h=new DataView(new ArrayBuffer(30));h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(8,0,true);h.setUint16(10,dt,true);h.setUint16(12,dd,true);h.setUint32(14,crc,true);h.setUint32(18,d.length,true);h.setUint32(22,d.length,true);h.setUint16(26,name.length,true);h.setUint16(28,0,true);
parts.push(h.buffer,name,d);
const cdh=new DataView(new ArrayBuffer(46));cdh.setUint32(0,0x02014b50,true);cdh.setUint16(4,20,true);cdh.setUint16(6,20,true);cdh.setUint16(8,0x0800,true);cdh.setUint16(10,0,true);cdh.setUint16(12,dt,true);cdh.setUint16(14,dd,true);cdh.setUint32(16,crc,true);cdh.setUint32(20,d.length,true);cdh.setUint32(24,d.length,true);cdh.setUint16(28,name.length,true);cdh.setUint32(42,off,true);
cen.push(cdh.buffer,name);off+=30+name.length+d.length}
const cs=cen.reduce((a,b)=>a+(b.byteLength??b.length),0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cs,true);e.setUint32(16,off,true);
return new Blob([...parts,...cen,e.buffer],{type:"application/zip"})}

// ---------- Reading listings from the database (no login needed: listings are public) ----------
function fromFs(v){if(!v)return null;if("stringValue" in v)return v.stringValue;if("integerValue" in v)return +v.integerValue;if("doubleValue" in v)return v.doubleValue;if("booleanValue" in v)return v.booleanValue;
if("arrayValue" in v)return (v.arrayValue.values||[]).map(fromFs);if("mapValue" in v){const o={};for(const k in v.mapValue.fields||{})o[k]=fromFs(v.mapValue.fields[k]);return o}return null}
// Same city spelling as the home page (Bangalore -> Bengaluru), see cityName in index.html
const CITY={bangalore:"Bengaluru",bengalore:"Bengaluru",bengalooru:"Bengaluru",banglore:"Bengaluru",blr:"Bengaluru",bengaluru:"Bengaluru",mysore:"Mysuru",mangalore:"Mangaluru",hubli:"Hubballi",belgaum:"Belagavi",gulbarga:"Kalaburagi",tumkur:"Tumakuru",shimoga:"Shivamogga"};
function docToProp(d){const o={};for(const k in d.fields||{})o[k]=fromFs(d.fields[k]);if(!o.id)o.id=d.name.split("/").pop();const c=String(o.city||"").trim();o.city=CITY[c.toLowerCase()]||c;return window.MV_prep?window.MV_prep(o):o}
const fsBase=()=>typeof firebaseConfig!=="undefined"&&firebaseConfig.projectId&&!String(firebaseConfig.apiKey).startsWith("PASTE")?"https://firestore.googleapis.com/v1/projects/"+firebaseConfig.projectId+"/databases/(default)/documents/properties":"";
const fsRoot=()=>fsBase().replace(/\/properties$/,"");
async function fetchOne(id){const b=fsBase();if(!b)return undefined;const r=await fetch(b+"/"+encodeURIComponent(id)+"?key="+firebaseConfig.apiKey);if(r.status===404)return null;if(!r.ok)throw new Error("HTTP "+r.status);const p=docToProp(await r.json());return inSite(p)?p:null}
// Only the projects the public website shows (see MV_SITE_CITY and MV_show in areas.js)
const inSite=p=>typeof window.MV_show!=="function"||window.MV_show(p);
async function fetchAll(){const b=fsBase();if(!b)return [];let out=[],tok="";do{const r=await fetch(b+"?pageSize=300&key="+firebaseConfig.apiKey+(tok?"&pageToken="+encodeURIComponent(tok):""));if(!r.ok)throw new Error("HTTP "+r.status);const j=await r.json();out=out.concat((j.documents||[]).map(docToProp));tok=j.nextPageToken||""}while(tok);return out.filter(inSite)}

// ---------- Running on a project page ----------
function show(p){const m=document.getElementById("pg");m.dataset.id=p.id;m.innerHTML=body(p);
document.title=seoTitle(p);cur=p;addRecent(p.id);favUI();calcRun();loadSimilar(p);fillAreaLink(p);
// FAQ details for Google search results
let ld=document.getElementById("faqld");if(!ld){ld=document.createElement("script");ld.type="application/ld+json";ld.id="faqld";document.head.appendChild(ld)}ld.textContent=faqLd(p)}
let cur=null,allP=null;
function favUI(){const b=document.getElementById("fav");if(!b)return;const on=favs().includes(b.dataset.id),n=favs().length;
b.textContent=on?"❤️ Saved to shortlist":"♡ Save to shortlist";b.setAttribute("aria-pressed",on);b.classList.toggle("on",on);const l=document.getElementById("favl");if(l){l.hidden=!n;l.textContent="View your shortlist"+(n>1?" ("+n+") & compare":"")+" →"}}
// Loads every listing once (in the background) to suggest similar projects
async function loadSimilar(p){try{if(!allP)allP=await fetchAll();const L=similar(p,allP),s=document.getElementById("sim");if(s&&L.length&&cur&&cur.id===p.id){s.innerHTML=simHtml(L);s.hidden=false}}catch(x){console.warn("Similar projects not available",x)}}
// A project that is not on the website (sold out, removed or outside Bengaluru): go straight to the property list
function gone(){location.replace("/#properties")}
function wire(){document.addEventListener("input",e=>{if(e.target.closest("#calc"))calcRun()});
addEventListener("scroll",()=>{const b=document.querySelector(".totop");if(b)b.classList.toggle("show",scrollY>innerHeight*.8)},{passive:true}); // ↑ button after scrolling down
document.addEventListener("click",async e=>{const t=e.target,th=t.closest(".th");
if(t.closest("#fav")){toggleFav(t.closest("#fav").dataset.id);favUI();return}
if(t.closest("#vb")){await bookVisit();return}
if(t.closest("[data-top]")){e.preventDefault();scrollTo({top:0,behavior:"smooth"});return}
if(th){const g=document.getElementById("gmain");if(g)g.src=th.dataset.src;document.querySelectorAll(".th").forEach(x=>x.classList.toggle("on",x===th))}
else if(t.closest("#eqs")&&cur){const v=id=>(document.getElementById(id)?.value||"").trim(),n=v("eqn");
const msg="Hello MahaVruksha, I am interested in "+cur.title+" ("+place(cur)+")."+(n?"\nName: "+n:"")+(v("eqc")?"\nInterested in: "+v("eqc"):"")+(v("eqv")?"\nSite visit: "+v("eqv"):"")+(v("eqm")?"\nQuestion: "+v("eqm"):"")+"\nPlease share the price list and floor plans.\n"+pageUrl(cur);
window.open(waLink(msg),"_blank","noopener")}
else if(t.closest("#shr")&&cur){const u=pageUrl(cur),txt=cur.title+" · "+priceFrom(cur)+" · "+place(cur);
if(navigator.share){try{await navigator.share({title:cur.title,text:txt,url:u})}catch(x){}return}
try{await navigator.clipboard.writeText(u);document.getElementById("shm").innerHTML='Link copied ✓ · <a target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(txt+"\n"+u)+'">Share on WhatsApp</a>'}catch(x){window.open("https://wa.me/?text="+encodeURIComponent(txt+"\n"+u),"_blank","noopener")}}})}
async function runPage(){const m=document.getElementById("pg");if(!m)return;
const ls=m.dataset.area||(location.pathname.match(/^\/localities(?:\/([a-z0-9-]{1,80}))?(?:\.html|\/)?$/)||[])[1]||(/^\/localities\/?$/.test(location.pathname)?"*":"");
if(ls){await needAreas();await runArea(ls);return}
wire();
if(window.MV_PROJECT)cur=window.MV_PROJECT;if(m.dataset.id){addRecent(m.dataset.id);favUI();calcRun()}
try{if(m.dataset.id){const p=await fetchOne(m.dataset.id);if(p===null)gone();else if(p)show(p)}
else{const s=(location.pathname.match(/^\/projects\/([a-z0-9-]{1,80})(?:\.html)?\/?$/)||[])[1];if(!s)return;
m.innerHTML='<div class="gone mut">Loading project…</div>';const all=allP=await fetchAll(),p=all.find(x=>pslug(x)===s);if(p)show(p);else gone()}}
catch(x){console.warn("Could not load the latest project details",x);if(!m.dataset.id)gone()}}

window.MVP={slug,pslug,pageUrl,sig,pageHtml,previewBlob,buildAll,zip,fetchAll,priceFrom,extra,EXTRA,isSitePhoto,possLabel,isPoss,favs,toggleFav,addRecent,show,current:()=>cur,areaOf,areaProjects,recent:()=>getIds("mvRecent")};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",runPage);else runPage();
})();
