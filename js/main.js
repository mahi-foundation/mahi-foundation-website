/* ============================================================
   MAIN — mobile menu, search, gallery stories, page renderers
   and form handling (email / WhatsApp / browser database).
   ============================================================ */
(function(){
  "use strict";
  var CFG = window.MAHI_CONFIG || {};
  var DATA = window.MAHI_DATA || {gallery:[],news:[],events:[],focus:[],searchIndex:[]};
  var $ = function(s, c){ return (c||document).querySelector(s); };
  /* Admin content edits (saved in Admin Panel > Content Editor) override defaults. */
  try {
    var __ov = JSON.parse(localStorage.getItem("mahi_content_overrides") || "{}");
    if (__ov.galleryStories) DATA.gallery.forEach(function(g){ if (__ov.galleryStories[g.img]) g.story = __ov.galleryStories[g.img]; });
    if (__ov.eventWhen) DATA.events.forEach(function(ev){ if (__ov.eventWhen[ev.title]) ev.when = __ov.eventWhen[ev.title]; });
    if (__ov.newsText) DATA.news.forEach(function(n){ if (__ov.newsText[n.title]) n.text = __ov.newsText[n.title]; });
  } catch(e){}
  var $$ = function(s, c){ return Array.prototype.slice.call((c||document).querySelectorAll(s)); };

  /* ---------- Mobile menu ---------- */
  var menuBtn = $("#menuBtn"), mainNav = $("#mainNav");
  if (menuBtn && mainNav) menuBtn.addEventListener("click", function(){ mainNav.classList.toggle("open"); });

  /* ---------- Floating WhatsApp + contact icon links ---------- */
  $$("[data-wa]").forEach(function(a){
    var msg = a.getAttribute("data-wa") || "Hello Mahi Foundation, I would like to know more about your work.";
    a.href = "https://wa.me/" + CFG.WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg);
    a.target = "_blank"; a.rel = "noopener";
  });
  $$("[data-tel]").forEach(function(a){ a.href = "tel:+" + CFG.WHATSAPP_NUMBER; });
  $$("[data-mail]").forEach(function(a){
    a.href = "mailto:" + CFG.CONTACT_EMAIL + "?subject=" + encodeURIComponent(a.getAttribute("data-mail") || "Enquiry — Mahi Foundation");
  });

  /* ---------- Search ---------- */
  var panel = $("#searchPanel"), box = $("#siteSearch"), results = $("#searchResults"), sBtn = $("#searchBtn");
  function runSearch(q){
    q = q.trim().toLowerCase();
    if (!results) return;
    if (q.length < 2){ results.innerHTML = '<span class="none">Type at least 2 letters — e.g. “cycles”, “volunteer”, “Vidya Bengude”.</span>'; return; }
    var hits = DATA.searchIndex.filter(function(r){
      return (r.t + " " + r.k).toLowerCase().indexOf(q) !== -1;
    });
    results.innerHTML = hits.length
      ? hits.map(function(r){ return '<a href="'+r.p+'">'+r.t+'<small>'+r.p.split("#")[0]+'</small></a>'; }).join("")
      : '<span class="none">No match found. Try “education”, “camp” or “contact”.</span>';
  }
  if (sBtn && panel){
    sBtn.addEventListener("click", function(){ panel.classList.toggle("open"); if (panel.classList.contains("open")) box.focus(); });
    box.addEventListener("input", function(){ runSearch(box.value); });
    $("#searchForm").addEventListener("submit", function(e){ e.preventDefault(); runSearch(box.value); });
  }

  /* ---------- Focus cards (home + about) ---------- */
  var ICONS = {
    book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4H6.5A2.5 2.5 0 0 0 4 6.5v13zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>',
    health:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-4.6-9.5-9A5.5 5.5 0 0 1 12 6.2 5.5 5.5 0 0 1 21.5 12C19 16.4 12 21 12 21z"/><path d="M12 8v6M9 11h6"/></svg>',
    women:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="3.5"/><path d="M5 21v-1.5C5 16 8.1 14 12 14s7 2 7 5.5V21"/></svg>',
    work:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/></svg>',
    child:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="7" r="3"/><path d="M6 21v-2a6 6 0 0 1 12 0v2M12 10v4"/></svg>',
    home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11 12 3l9 8M5 10v10h14V10"/></svg>',
    leaf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 19C5 10 11 4 20 4c0 9-5 15-13 15M5 19c3-6 7-9 11-11"/></svg>',
    pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-6-5.5-6-11a6 6 0 1 1 12 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>'
  };
  window.MAHI_ICONS = ICONS;
  var focusHost = $("#focusGrid");
  if (focusHost) focusHost.innerHTML = DATA.focus.map(function(f){
    return '<div class="card"><div class="icon '+f.bg+'">'+(ICONS[f.icon]||"")+'</div><h3>'+f.title+'</h3><p>'+f.text+'</p></div>';
  }).join("");

  /* ---------- Gallery + story modal ---------- */
  function photoCard(g, i){
    return '<div class="photo-card"><button type="button" class="ph" data-gallery-index="'+i+'" aria-label="Read the story behind: '+g.title+'">'
      + '<img src="'+g.img+'" alt="'+g.title+'" loading="lazy"></button>'
      + '<div class="cap"><b>'+g.title+'</b><span>'+g.short+'</span><br><span class="tap">Tap photo to read its story</span></div></div>';
  }
  var galleryHost = $("#galleryGrid");
  if (galleryHost) galleryHost.innerHTML = DATA.gallery.map(photoCard).join("");
  var homeGallery = $("#homeGalleryGrid");
  if (homeGallery) homeGallery.innerHTML = DATA.gallery.slice(0,6).map(function(g,i){ return photoCard(g,i); }).join("");

  var modal = $("#storyModal");
  function openStory(g){
    if (!modal) return;
    $("#storyImg").src = g.img; $("#storyImg").alt = g.title;
    $("#storyTitle").textContent = g.title;
    $("#storyText").textContent = g.story;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeStory(){ if (modal){ modal.classList.remove("open"); document.body.style.overflow = ""; } }
  document.addEventListener("click", function(e){
    var b = e.target.closest ? e.target.closest("[data-gallery-index]") : null;
    if (b) openStory(DATA.gallery[Number(b.getAttribute("data-gallery-index"))]);
    if (e.target === modal || (e.target.closest ? e.target.closest("[data-close-story]") : null)) closeStory();
  });
  document.addEventListener("keydown", function(e){ if (e.key === "Escape") closeStory(); });

  /* ---------- News ---------- */
  var newsHost = $("#newsGrid");
  if (newsHost) newsHost.innerHTML = DATA.news.map(function(n){
    return '<article class="news-card"><img src="'+n.img+'" alt="'+n.title+'" loading="lazy"><div class="body">'
      + '<span class="tag">'+n.tag+'</span><div class="date">'+n.date+'</div><h3>'+n.title+'</h3><p>'+n.excerpt+'</p>'
      + '<p>'+n.text+'</p></div></article>';
  }).join("");

  /* ---------- Events ---------- */
  var evHost = $("#eventsGrid");
  if (evHost) evHost.innerHTML = DATA.events.map(function(ev){
    return '<div class="event-card"><div class="when">'+ICONS.cal+' '+ev.when+'</div><h3>'+ev.title+'</h3>'
      + '<p><b>Where:</b> '+ev.where+'</p><p>'+ev.text+'</p>'
      + '<a class="btn btn-green" data-wa="Hello Mahi Foundation, I want to register for: '+ev.title+'. Please share details.">Register interest on WhatsApp</a></div>';
  }).join("");
  $$("#eventsGrid [data-wa]").forEach(function(a){
    a.href = "https://wa.me/" + CFG.WHATSAPP_NUMBER + "?text=" + encodeURIComponent(a.getAttribute("data-wa"));
    a.target = "_blank"; a.rel = "noopener";
  });

  /* ---------- Testimonials (seed + admin-approved reviews) ---------- */
  function loadDB(key){ try { return JSON.parse(localStorage.getItem(key) || "[]"); } catch(e){ return []; } }
  window.MAHI_DB = loadDB;
  var testiHost = $("#testiGrid");
  if (testiHost){
    var seed = (window.MAHI_TESTIMONIALS_SEED || []);
    var approved = loadDB("mahi_reviews").filter(function(r){ return r.status === "approved"; });
    var html = seed.map(function(t){
      return '<article class="testi"><div class="stars">'+"★".repeat(t.stars||5)+'</div><h3 style="color:var(--blue-dark);margin:.4rem 0">'+t.title+'</h3>'
        + '<blockquote>'+t.paragraphs.map(function(p){ return "<p>"+p+"</p>"; }).join("")+'</blockquote>'
        + '<div class="who">'+t.name+'<small>'+t.role+'</small></div></article>';
    }).join("");
    html += approved.map(function(r){
      return '<article class="testi"><div class="stars">'+"★".repeat(r.stars||5)+'</div><blockquote><p>“'+String(r.text||"").replace(/</g,"&lt;")+'”</p></blockquote>'
        + '<div class="who">'+String(r.name||"").replace(/</g,"&lt;")+'<small>'+String(r.role||"Community member").replace(/</g,"&lt;")+'</small></div></article>';
    }).join("");
    testiHost.innerHTML = html;
  }

  /* ---------- Forms: save to DB, email it, WhatsApp it ---------- */
  function saveRecord(type, rec){
    var key = "mahi_" + type;
    var arr = loadDB(key); rec.id = Date.now().toString(36); rec.at = new Date().toISOString();
    if (type === "reviews") rec.status = "pending";
    arr.push(rec);
    try { localStorage.setItem(key, JSON.stringify(arr)); } catch(e){}
    return rec;
  }
  window.MAHI_SAVE = saveRecord;

  $$("form[data-mahi-form]").forEach(function(form){
    form.addEventListener("submit", function(e){
      e.preventDefault();
      var type = form.getAttribute("data-mahi-form");
      var data = {};
      $$("[name]", form).forEach(function(f){ data[f.name] = f.value.trim(); });
      saveRecord(type, data);

      var subject = data.subject || (type === "contact" ? "Website enquiry — " + (data.name||"") :
        type === "volunteers" ? "Volunteer signup — " + (data.name||"") :
        type === "pledges" ? "Donation pledge — " + (data.name||"") :
        "Review — " + (data.name||""));
      var lines = Object.keys(data).map(function(k){ return k + ": " + data[k]; }).join("\n");
      lines += "\n\n(Sent from the Mahi Foundation website form.)";

      var ok = form.parentElement.querySelector(".form-ok") || form.querySelector(".form-ok");
      function showOk(extra){
        if (ok){ ok.style.display = "block"; ok.innerHTML = extra; }
      }
var endpoint = type === "contact"
        ? CFG.CONTACT_FORM_ENDPOINT
        : (type === "volunteers" || type === "pledges")
          ? CFG.VOLUNTEER_FORM_ENDPOINT
          : "";

      if (endpoint){
        fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify(Object.assign({
            _subject: subject,
            _template: "table"
          }, data))
        })
        .then(function(response){
          if (!response.ok) throw new Error("Submission failed");
          showOk("Thank you! Your submission has been sent to Mahi Foundation. We will contact you soon.");
          form.reset();
        })
        .catch(function(){
          showOk("Submission could not be sent. Please contact mahifoundation00@gmail.com or use WhatsApp.");
        });
      } else {
        window.location.href = "mailto:" + CFG.CONTACT_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines);
        showOk("Your email app opened with the message addressed to <b>"+CFG.CONTACT_EMAIL+"</b> — just press Send. Thank you!");
        form.reset();
      }
    });
  });

  /* Footer year */
  var yr = $("#yearNow"); if (yr) yr.textContent = new Date().getFullYear();
})();
