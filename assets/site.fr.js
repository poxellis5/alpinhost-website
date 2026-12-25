
(function(){
  // Marktdaten pro Ort: Ø Auslastung und Ø Nachtpreis aller aktiven Airbnb-Inserate, Nov 2025 - Okt 2026 (GuestFavorites).
  // Der Ø Nachtpreis liegt über dem Median (grosse Chalets ziehen ihn hoch). 2 Zimmer = ca. 70 % davon, entspricht dem Median. Faktoren nach Grösse (1, 2, 3, 4+ Zimmer).
  var R = {
    grindelwald:{name:"Grindelwald", n:524, occ:0.71, adr:296},
    lauterbrunnen:{name:"Wengen, Mürren, Lauterbrunnen", n:453, occ:0.65, adr:343},
    interlaken:{name:"Interlaken", n:311, occ:0.66, adr:326},
    thun:{name:"Thoune et lac de Thoune", n:117, occ:0.68, adr:196},
    gstaad:{name:"Gstaad et Saanenland", n:218, occ:0.61, adr:290},
    luzern:{name:"Ville de Lucerne", n:231, occ:0.76, adr:277},
    vierwaldstaettersee:{name:"Lac des Quatre-Cantons (Weggis, Vitznau, Brunnen)", n:0, occ:0.68, adr:230},
    engelberg:{name:"Engelberg", n:216, occ:0.61, adr:199},
    andermatt:{name:"Andermatt", n:216, occ:0.58, adr:227},
    zermatt:{name:"Zermatt", n:865, occ:0.60, adr:389},
    verbier:{name:"Verbier", n:774, occ:0.55, adr:401},
    saasfee:{name:"Saas-Fee", n:649, occ:0.53, adr:270},
    crans:{name:"Crans-Montana", n:655, occ:0.51, adr:202},
    stmoritz:{name:"Saint-Moritz et Engadine", n:358, occ:0.57, adr:294},
    davos:{name:"Davos et Klosters", n:619, occ:0.54, adr:237},
    laax:{name:"Laax et Flims", n:251, occ:0.54, adr:230},
    arosa:{name:"Arosa et Lenzerheide", n:262, occ:0.51, adr:227},
    zuerich:{name:"Zurich", n:1326, occ:0.69, adr:191},
    bern:{name:"Berne", n:307, occ:0.67, adr:145},
    basel:{name:"Bâle", n:751, occ:0.63, adr:152},
    genf:{name:"Genève", n:668, occ:0.68, adr:149},
    lausanne:{name:"Lausanne", n:373, occ:0.68, adr:128},
    lugano:{name:"Lugano", n:530, occ:0.64, adr:145},
    locarno:{name:"Locarno et Ascona", n:226, occ:0.61, adr:160}
  };
  var SIZE_ADR = [0.55, 0.7, 0.95, 1.35], SIZE_OCC = [1.04, 1.0, 0.97, 0.92];
  var FEE = 0.155;
  function chf(n){ return "CHF " + Math.round(n).toLocaleString("de-CH").replace(/,/g,"’"); }
  function val(name){ var el=document.querySelector('input[name="'+name+'"]:checked'); return el?parseFloat(el.value):0; }
  function calc(){
    var key = document.getElementById("region").value, r = R[key];
    var i = val("rooms");
    var w = document.getElementById("warn");
    if (!r){
      document.getElementById("res").innerHTML = "Estimation personnalisée";
      document.getElementById("lines").innerHTML = "";
      document.getElementById("basis").textContent = "";
      w.hidden=false; w.innerHTML='Pour votre lieu, nous calculons gratuitement avec de vrais logements comparables du voisinage. <a href="#kontakt" style="color:inherit;font-weight:600">Faire évaluer mon logement</a>';
      return;
    }
    var occ = Math.min(r.occ*SIZE_OCC[i], 0.85);
    var adr = Math.round(r.adr*SIZE_ADR[i]/5)*5;
    var nights = Math.round(365*occ);
    var gross = nights * adr;
    var fee = gross*FEE, net = gross-fee, keep = net;
    var m = keep/12;
    document.getElementById("res").innerHTML = chf(m*0.85) + " – " + chf(m*1.15).replace("CHF ","") + " <small>par mois</small>";
    document.getElementById("lines").innerHTML =
      "<div><span>Taux d’occupation "+r.name+"</span><span>"+Math.round(occ*100)+" %</span></div>"+
      "<div><span>Nuits réservées par an</span><span>"+nights+"</span></div>"+
      "<div><span>Prix moyen par nuit</span><span>"+chf(adr)+"</span></div>"+
      "<div><span>Chiffre d’affaires annuel</span><span>"+chf(gross)+"</span></div>"+
      "<div><span>Frais de plateforme 15,5 %</span><span>− "+chf(fee).replace("CHF ","")+"</span></div>"+
      "<div><span>Revenu locatif après frais de plateforme par an</span><span>"+chf(keep)+"</span></div>";
    w.hidden=true;
    document.getElementById("basis").textContent = r.n ? "Base : "+r.n.toLocaleString("de-CH").replace(/,/g,"’")+" annonces Airbnb actives – "+r.name+", prix moyen par nuit "+chf(r.adr)+", taux d’occupation moyen "+Math.round(r.occ*100)+" %." : "Base : moyenne des annonces Airbnb de Suisse centrale, prix moyen par nuit "+chf(r.adr)+", taux d’occupation moyen "+Math.round(r.occ*100)+" %.";
  }
  var cf=document.getElementById("calcform"); if(cf){ cf.addEventListener("change", calc); calc(); }

  document.querySelectorAll("[data-copy]").forEach(function(b){
    b.addEventListener("click", function(){
      var t = document.getElementById(b.dataset.copy).textContent;
      var done = function(){ b.textContent="Copié"; setTimeout(function(){b.textContent="Copier";},1600); };
      try{ navigator.clipboard.writeText(t).then(done, function(){ selectText(b.dataset.copy); }); }catch(e){ selectText(b.dataset.copy); }
    });
  });
  function selectText(id){ var r=document.createRange(); r.selectNodeContents(document.getElementById(id)); var s=getSelection(); s.removeAllRanges(); s.addRange(r); }

  var modal=document.getElementById("pkgmodal"), lastFocus=null;
  function openModal(pkg){ lastFocus=document.activeElement; document.getElementById("m-pkgname").textContent=pkg; modal.hidden=false; document.body.style.overflow="hidden"; setTimeout(function(){document.getElementById("m-name").focus();},30); }
  function closeModal(){ modal.hidden=true; document.body.style.overflow=""; if(lastFocus&&lastFocus.focus) lastFocus.focus(); }
  document.getElementById("m-close").addEventListener("click", closeModal);
  modal.addEventListener("click", function(e){ if(e.target===modal) closeModal(); });
  document.addEventListener("keydown", function(e){ if(e.key==="Escape" && !modal.hidden) closeModal(); });
  document.querySelectorAll(".plan").forEach(function(card){
    var pkg=card.querySelector(".choose").dataset.pkg;
    card.addEventListener("click", function(e){ if(e.target.closest("summary,details p")) return; e.preventDefault(); openModal(pkg); });
  });
  // Ramon 8.12.2026: eigener Versand zuerst (Netlify-Funktion), FormSubmit nur noch als Reserve (war ab 7.12. ausgefallen).
  var EPS=["https://grindelwaldexperiences.ch/.netlify/functions/kontakt","https://formsubmit.co/ajax/info@alpinhost.ch"], WA="https://wa.me/41762758196?text=";
  function fv(id){ return document.getElementById(id).value.trim(); }
  function sendMail(data, msg, btn, waUrl){
    var old=btn.textContent; btn.disabled=true; btn.textContent="Envoi en cours …";
    data._template="table"; data._captcha="false"; data.Sprache=document.documentElement.lang; data.Seite=location.pathname;
    function post(i){ return fetch(EPS[i],{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify(data)})
      .then(function(r){ return r.json(); })
      .then(function(j){ if(String(j.success)!=="true") throw new Error("send"); })
      .catch(function(e){ if(i+1<EPS.length) return post(i+1); throw e; }); }
    post(0)
      .then(function(){ msg.innerHTML='<b>Merci, nous avons bien reçu votre demande.</b> Nous vous répondons le jour ouvrable même.'; btn.textContent="Envoyé"; })
      .catch(function(){ btn.disabled=false; btn.textContent=old; msg.innerHTML='L’envoi n’a pas fonctionné. Veuillez <a href="'+waUrl+'" target="_blank" rel="noopener" style="color:var(--lake);font-weight:600">envoyer par WhatsApp</a> ou écrire à <a href="mailto:info@alpinhost.ch?subject='+encodeURIComponent(data._subject)+'&body='+waUrl.split("text=")[1]+'" style="color:var(--lake);font-weight:600">info@alpinhost.ch</a>.'; });
  }
  function openWa(url, msg){
    window.open(url, "_blank", "noopener");
    msg.innerHTML='Votre demande est prête. <a href="'+url+'" target="_blank" rel="noopener" style="color:var(--lake);font-weight:600">Ouvrir et envoyer dans WhatsApp</a>. Vous préférez appeler ? <b>+41 76 275 81 96</b>';
  }
  function telOk(id){ var el=document.getElementById(id), t=el.value.replace(/[\s().\-\/]/g,""); if(!/^(\+|00)[1-9]\d{6,14}$/.test(t)) return false; el.value=t.replace(/^00/,"+"); return true; }
  // Paket-Fenster
  function mData(){
    var msg=document.getElementById("m-msg");
    var need=["m-name","m-tel","m-ort"].filter(function(id){return !fv(id);});
    if(need.length){ msg.textContent="Veuillez indiquer le nom, le téléphone et le lieu du logement."; document.getElementById(need[0]).focus(); return null; }
    if(!telOk("m-tel")){ msg.textContent="Veuillez saisir votre téléphone avec l’indicatif du pays, p. ex. +41 79 123 45 67."; document.getElementById("m-tel").focus(); return null; }
    var pkg=document.getElementById("m-pkgname").textContent;
    var text="Alpinhost enquiry (FR)\nPackage: "+pkg+"\nName: "+fv("m-name")+"\nPhone: "+fv("m-tel")+"\nLocation: "+fv("m-ort")+"\nRooms: "+fv("m-zi");
    return {msg:msg, wa:WA+encodeURIComponent(text), data:{_subject:"Anfrage Alpinhost: "+fv("m-ort"), Name:fv("m-name"), Telefon:fv("m-tel"), Ort:fv("m-ort"), Zimmer:fv("m-zi"), Paket:pkg}};
  }
  document.getElementById("m-form").addEventListener("submit", function(e){
    e.preventDefault();
    var d=mData(); if(!d) return;
    if(fv("m-hp")) return;
    sendMail(d.data, d.msg, e.target.querySelector('button[type="submit"]'), d.wa);
  });
  document.getElementById("m-wa").addEventListener("click", function(){ var d=mData(); if(d) openWa(d.wa, d.msg); });
  // Kontaktformular
  function fData(){
    var msg=document.getElementById("formmsg");
    var need=["f-name","f-tel","f-ort"].filter(function(id){ return !fv(id); });
    if(need.length){ msg.textContent="Veuillez indiquer le nom, le téléphone et le lieu du logement."; document.getElementById(need[0]).focus(); return null; }
    if(!telOk("f-tel")){ msg.textContent="Veuillez saisir votre téléphone avec l’indicatif du pays, p. ex. +41 79 123 45 67."; document.getElementById("f-tel").focus(); return null; }
    var text="Alpinhost enquiry (FR)\nName: "+fv("f-name")+"\nPhone: "+fv("f-tel")+(fv("f-mail")?"\nE-Mail: "+fv("f-mail"):"")+"\nLocation: "+fv("f-ort")+"\nRooms: "+fv("f-zi")+"\nStatus: "+fv("f-status")+"\nPackage: "+fv("f-pkg")+(fv("f-msg")?"\nMessage: "+fv("f-msg"):"");
    var data={_subject:"Anfrage Alpinhost: "+fv("f-ort"), Name:fv("f-name"), Telefon:fv("f-tel"), Ort:fv("f-ort"), Zimmer:fv("f-zi"), Status:fv("f-status"), Paket:fv("f-pkg")};
    if(fv("f-mail")){ data["E-Mail"]=fv("f-mail"); data._replyto=fv("f-mail"); }
    if(fv("f-msg")) data.Nachricht=fv("f-msg");
    return {msg:msg, wa:WA+encodeURIComponent(text), data:data};
  }
  var f=document.getElementById("leadform");
  if(f) f.addEventListener("submit", function(e){
    e.preventDefault();
    var d=fData(); if(!d) return;
    if(fv("f-hp")) return;
    sendMail(d.data, d.msg, f.querySelector('button[type="submit"]'), d.wa);
  });
  var fwa=document.getElementById("f-wa");
  if(fwa) fwa.addEventListener("click", function(){ var d=fData(); if(d) openWa(d.wa, d.msg); });
})();

(function(){
  var ms=document.querySelectorAll("nav.main .mi");
  ms.forEach(function(m){
    var cx=0, cy=0;
    function mv(e){ if(Math.abs(e.clientX-cx)+Math.abs(e.clientY-cy)<8) return; var t=m.querySelector(".mt"); if(t&&t.matches(":hover")) return; m.classList.remove("shut"); document.removeEventListener("mousemove",mv); }
    m.addEventListener("click",function(e){ if(e.target.closest(".sub a")){ cx=e.clientX; cy=e.clientY; m.classList.add("shut"); if(document.activeElement) document.activeElement.blur(); document.addEventListener("mousemove",mv); } });
    m.addEventListener("keydown",function(e){ if(e.key==="Escape"){ m.classList.add("shut"); var t=m.querySelector(".mt"); if(t) t.focus(); } });
    m.addEventListener("focusout",function(e){ if(!m.contains(e.relatedTarget)&&!m.matches(":hover")) m.classList.remove("shut"); });
  });
  function openFaq(){ var h=location.hash.slice(1); if(!/^frage-\d+$/.test(h)) return; var d=document.getElementById(h); if(d&&d.tagName==="DETAILS"){ d.open=true; d.scrollIntoView({block:"start"}); } }
  window.addEventListener("hashchange",openFaq); openFaq();
})();

(function(){
  var EP="https://grindelwaldexperiences.ch/api/stats",SRC="direct",L=document.documentElement.lang||"de";
  try{ var NQ=new URLSearchParams(location.search).get("nostat"); if(NQ==="1") localStorage.setItem("nostat","1"); if(NQ==="0") localStorage.removeItem("nostat"); }catch(x){}
  function hit(e,t,x){ try{ if(!/alpinhost\.ch$/.test(location.hostname)||navigator.webdriver||localStorage.getItem("nostat")==="1") return; navigator.sendBeacon(EP,JSON.stringify(Object.assign({e:e,s:SRC,l:L,w:"alpinhost",p:location.pathname,t:t||""},x||{}))); }catch(x){} }
  try{ SRC=sessionStorage.getItem("ah-src")||""; if(!SRC){
    var us=(new URLSearchParams(location.search).get("utm_source")||"").toLowerCase(),rh="";
    try{ rh=document.referrer?new URL(document.referrer).hostname.replace(/^www\./,""):""; }catch(x){}
    var KN=[["chatgpt","chatgpt"],["openai","chatgpt"],["perplexity","perplexity"],["gemini","gemini"],["copilot","copilot"],["claude.ai","claude"],["google","google"],["bing","bing"],["duckduckgo","duckduckgo"],["yahoo","yahoo"],["grindelwaldexperiences","grindelwaldexperiences"],["jungfrauflights","oberlandflights"],["oberlandflights","oberlandflights"],["linkedin","linkedin"],["instagram","instagram"],["facebook","facebook"]],kn=function(x){ if(x) for(var k=0;k<KN.length;k++) if(x.indexOf(KN[k][0])>=0) return KN[k][1]; return ""; },own=rh.indexOf("alpinhost")>=0;
    /* Ramon 26.12.2026 (wie GE 21.12.): verweisende Website zaehlt vor utm_source */
    if(!own) SRC=kn(rh); if(!SRC&&rh&&!own) SRC=("ref:"+rh).slice(0,40); if(!SRC) SRC=kn(us)||(us?("utm:"+us).slice(0,40):"direct");
    sessionStorage.setItem("ah-src",SRC); hit("visit","",{bl:navigator.language||"",r:rh&&rh.indexOf("alpinhost")<0?document.referrer.split(/[?#]/)[0]:""}); } else hit("page"); }catch(x){ SRC=SRC||"direct"; }
  var lf=document.getElementById("leadform"); if(lf) lf.addEventListener("submit",function(){ hit("lead"); });
  document.addEventListener("click",function(e){ var a=e.target.closest&&e.target.closest('a[href*="wa.me"],a[href^="tel:"],a[href^="mailto:"]'); if(a) hit("lead"); },true);
 (function(){var t0=Date.now(),mx=0,sent=0;function sc(){try{var d=document.documentElement,v=(window.scrollY+window.innerHeight)/Math.max(d.scrollHeight,1);if(v>mx)mx=v}catch(x){}}window.addEventListener("scroll",sc,{passive:true});sc();function go(){if(sent)return;sent=1;hit("stay","",{d:Math.round((Date.now()-t0)/1000),sc:Math.min(100,Math.round(mx*100))})}window.addEventListener("pagehide",go);document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden")go()})})();
})();
