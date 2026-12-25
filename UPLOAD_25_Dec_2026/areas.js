// =====================================================================================
// BENGALURU AREAS: used by Vruksha Mitra (index.html) and the locality pages
// (www.mahavruksha.com/localities/<s>, made in project.js).
// UPDATE THE RATES EVERY FEW MONTHS so suggestions and locality pages stay realistic.
//   n = name   s = page name in the link (keep it unchanged once pages are live)   z = zone
//   apt / plot = indicative ₹ per sq.ft [low, high]   (plot:null = few plots available)
//   g = growth outlook, y = rental demand, i = ready infrastructure  (scores 1 to 10)
//   r = risk   v:0 = not a villa market   k = words that point to this area (lowercase)
//   d = reasons shown as Vruksha Mitra's growth view
// =====================================================================================
// The month the rates were last checked: shown on the locality pages. Change it when you update the rates.
window.MV_AREAS_ASOF="December 2026";
// The public website shows only projects in this city. Admin still sees every listing.
// To show all cities again, change it to "" (empty) and upload this file.
window.MV_SITE_CITY="Bengaluru";
window.MV_inSite=function(p){var c=String(window.MV_SITE_CITY||"").trim().toLowerCase();if(!c)return true;var x=String(p&&p.city||"").trim().toLowerCase().replace(/^bangalore\b/,"bengaluru");return x===c||x.indexOf(c+" ")===0};
// ---------- Projects without a RERA number are kept off the public website ----------
// A project still being built or not yet launched is shown only when its description has a project
// RERA number (one with /PR/ in it; /AG/ numbers belong to agents). Ready-to-move homes are not affected.
// To show a hidden project: Admin > Edit > add a line "K-RERA: PRM/KA/RERA/..../PR/..../...." to the description > Save.
window.MV_reraNo=function(p){return /RERA\/[0-9\/]+\/PR\/[0-9]+\/[0-9]+/i.test(String(p&&p.desc||""))};
window.MV_reraOk=function(p){if(!p||p.listing==="Rent"||window.MV_reraNo(p))return true;var s=String(p.stage||"").trim();
if(s==="Ready to move"||s==="Resale")return true;return !s&&!String(p.dev||"").trim()};
window.MV_show=function(p){return window.MV_inSite(p)&&window.MV_reraOk(p)};
// Numbers and completion dates from the Karnataka RERA website (rera.karnataka.gov.in, checked 25 December 2026)
// for listings that did not have them. Used only until the description has its own number, or a possession month is chosen.
window.MV_RERA={
"p1796940547059":{d:"K-RERA: PRM/KA/RERA/1251/446/PR/040524/006855\nRERA completion date: 31 December 2027",pos:"2027-12"},
"p1797200000001":{d:"K-RERA: PRM/KA/RERA/1251/308/PR/260526/008686\nRERA completion date: 29 February 2032"},
"p1797200000002":{d:"K-RERA: PRM/KA/RERA/1251/308/PR/100125/007377 (Phase 1) and PRM/KA/RERA/1251/308/PR/200825/008011 (Phase 2)\nRERA completion dates: 26 January 2030 (Phase 1) and 31 August 2030 (Phase 2)"},
"p1797200000003":{d:"K-RERA: PRM/KA/RERA/1251/308/PR/161024/007147\nRERA completion date: 30 September 2029",pos:"2029-09"},
"p1797200000006":{d:"K-RERA: PRM/KA/RERA/1251/308/PR/220202/004665"},
"m5-echelon":{pos:"2031-12"}};
window.MV_prep=function(p){var x=p&&window.MV_RERA[p.id];if(!x)return p;if(x.d&&!window.MV_reraNo(p))p.desc=(String(p.desc||"").trim()+"\n\n"+x.d).trim();if(x.pos&&!p.possession)p.possession=x.pos;return p};
window.MV_AREAS=[
{n:"Devanahalli & Airport Road",s:"devanahalli-airport-road",z:"North",apt:[6500,9500],plot:[3500,7000],g:9,y:4,i:5,r:"Medium",k:["devanahalli","airport","chikkajala","bettahalasur"],
 d:["Next to Kempegowda International Airport, with the Aerospace Park and IT parks of KIADB","Airport metro line (Blue line) under construction, targeted around 2028","Satellite Town Ring Road (STRR) under construction; big employers such as Foxconn coming up nearby"]},
{n:"Yelahanka & Jakkur",s:"yelahanka-jakkur",z:"North",apt:[7500,11000],plot:[6500,11000],g:8,y:6,i:7,r:"Low–Medium",k:["yelahanka","jakkur","kogilu","puttenahalli"],
 d:["On the airport corridor with good schools and hospitals already in place","Upcoming Blue line metro stations along the airport road","Steady demand from airport, Manyata and Air Force families"]},
{n:"Hebbal, Thanisandra & Hennur",s:"hebbal-thanisandra-hennur",z:"North",apt:[8500,14000],plot:[9000,15000],g:8,y:7,i:8,r:"Low",k:["hebbal","thanisandra","hennur","nagawara","manyata","kothanur"],
 d:["Manyata Tech Park nearby, one of the city's largest job hubs","Hebbal is planned as a major metro interchange","Quick access to the airport and Outer Ring Road"]},
{n:"Doddaballapur Road & Foxconn belt",s:"doddaballapur-road",z:"North",apt:[4500,6500],plot:[2000,4000],g:8,y:3,i:3,r:"Higher",k:["doddaballapur","rajanukunte"],
 d:["Foxconn plant and the Information Technology Investment Region (ITIR) coming up","STRR (Satellite Town Ring Road) under construction","Early-stage area: lowest entry price, best for a 7–10 year hold"]},
{n:"Whitefield",s:"whitefield",z:"East",apt:[8500,13000],plot:[9000,14000],g:6,y:8,i:9,r:"Low",k:["whitefield","kannamangala","itpl","kadugodi","brookefield","hoodi"],
 d:["ITPL and many large IT parks: very strong rental demand","Purple line metro already running to Whitefield","Mature area with malls, schools and hospitals"]},
{n:"Budigere Cross & Old Madras Road",s:"budigere-cross-old-madras-road",z:"East",apt:[6500,9000],plot:[3500,6000],g:8,y:5,i:5,r:"Medium",k:["budigere","old madras","kr puram","avalahalli","bidarahalli"],
 d:["Between Whitefield and the airport: two job hubs within reach","Purple line metro at KR Puram/Whitefield; STRR nearby","Prices still below Whitefield, so more room to grow"]},
{n:"Hoskote",s:"hoskote",z:"East",apt:[5000,7000],plot:[2500,4500],g:7,y:3,i:4,r:"Higher",k:["hoskote"],
 d:["On the Bengaluru–Chennai Expressway and STRR","Industrial and warehousing growth along the highway","Affordable entry; best for a long hold"]},
{n:"Sarjapur Road",s:"sarjapur-road",z:"East",apt:[8000,12000],plot:[5500,9500],g:8,y:7,i:7,r:"Medium",k:["chikka tirupathi","sarjapur","dommasandra","carmelaram","kodathi","chikkabellandur"],
 d:["Close to the ORR tech parks and Wipro's large campus","A metro line to Sarjapur is proposed in Phase 3","Top international schools; strong family demand"]},
{n:"Bellandur & Marathahalli (ORR)",s:"bellandur-marathahalli",z:"East",apt:[9500,14000],plot:null,v:0,g:6,y:9,i:8,r:"Low",k:["bellandur","marathahalli","kadubeesanahalli","outer ring road"],
 d:["Heart of the Outer Ring Road tech corridor: among the best rents in the city","Blue line metro (Silk Board–KR Puram) in trial runs, opening targeted for mid-2027","Very easy to rent out; growth is steadier as prices are already high"]},
{n:"Varthur & Gunjur",s:"varthur-gunjur",z:"East",apt:[7500,10000],plot:[6000,9000],g:7,y:6,i:5,r:"Medium",k:["varthur","gunjur","panathur"],
 d:["Next to Whitefield and ORR job hubs","Many new gated projects launching","Roads still improving, so prices lag neighbours"]},
{n:"Electronic City",s:"electronic-city",z:"South",apt:[6000,8500],plot:[4000,7000],g:7,y:8,i:7,r:"Low–Medium",k:["electronic city","e-city","ecity","hosur road","bommasandra"],
 d:["Infosys and many IT/manufacturing employers: high rental demand","Yellow line metro now running to Electronic City","Elevated expressway and NICE road access"]},
{n:"Chandapura, Attibele & Anekal",s:"chandapura-attibele-anekal",z:"South",apt:[4500,6500],plot:[2500,4500],g:7,y:4,i:4,r:"Higher",k:["chandapura","attibele","anekal","jigani"],
 d:["Just beyond the Yellow line metro end at Bommasandra","Hosur industrial belt and STRR nearby","Most affordable plots in South Bengaluru; long-term play"]},
{n:"Kanakapura Road",s:"kanakapura-road",z:"South",apt:[7000,10500],plot:[5000,8500],g:7,y:6,i:7,r:"Low–Medium",k:["kanakapura","banashankari","talaghattapura","thalaghattapura","konanakunte"],
 d:["Green line metro already running along the road","NICE road connects to Mysore Road and Electronic City","Green surroundings, popular with families"]},
{n:"JP Nagar & Bannerghatta Road",s:"jp-nagar-bannerghatta-road",z:"South",apt:[9000,13500],plot:[12000,20000],g:6,y:7,i:9,r:"Low",k:["jp nagar","bannerghatta","btm","arekere","hulimavu"],
 d:["Pink line metro now running along Bannerghatta Road (elevated section, opened Nov 2026)","Established hospitals, schools and IIM Bangalore","Mature locality: safe, steady value growth"]},
{n:"Mysore Road & Kengeri",s:"mysore-road-kengeri",z:"West",apt:[6500,9000],plot:[5000,8000],g:7,y:6,i:7,r:"Low–Medium",k:["mysore road","kengeri","rr nagar","rajarajeshwari"],
 d:["Purple line metro already running to Challaghatta","Bengaluru–Mysuru Expressway and NICE road","Good value compared to East and North"]},
{n:"Tumkur Road & Nelamangala",s:"tumkur-road-nelamangala",z:"West",apt:[6000,8500],plot:[2500,5000],g:7,y:5,i:5,r:"Medium",k:["tumkur","nelamangala","madavara","dasanapura"],
 d:["Green line metro running up to Madavara; extension towards Tumakuru studied","Peenya–Dabaspet industrial belt nearby","STRR and highway connectivity"]},
{n:"Central Bengaluru (Indiranagar, Koramangala, HSR, Jayanagar)",s:"central-bengaluru",z:"Central",apt:[14000,28000],plot:[25000,45000],v:0,g:5,y:8,i:10,r:"Low",k:["indiranagar","koramangala","hsr","jayanagar","malleshwaram","central"],
 d:["Prime location with top rental demand","Scarce land keeps values firm","Best for self-use and safe, steady returns"]}];
