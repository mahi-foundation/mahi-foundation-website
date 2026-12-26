/* ============================================================
   LANGUAGE OPTIONS — English / हिन्दी (Hindi) / मराठी (Marathi)
   The selector is in the top strip of every page. The chosen
   language is remembered in this browser (localStorage).
   To translate more text: add the English wording exactly as
   it appears on the page as a key, with Hindi and Marathi
   values. See EDITING-GUIDE.md ("Languages").
   ============================================================ */
(function(){
  "use strict";
  var DICT = {
    hi: {
      "About Us":"हमारे बारे में","Our Work":"हमारा काम","Aims":"उद्देश्य","Gallery":"गैलरी","News":"समाचार","Events":"कार्यक्रम","Get Involved":"जुड़ें","Login":"लॉगिन",
      "Registered NGO":"पंजीकृत NGO","Explore Our Work":"हमारा काम देखें","Donate a Pledge":"दान का संकल्प लें","Welcome":"स्वागत है","Our Focus":"हमारा ध्यान",
      "Education":"शिक्षा","Health Care":"स्वास्थ्य सेवा","Women Empowerment":"महिला सशक्तिकरण","Livelihood":"आजीविका","Child Welfare":"बाल कल्याण","Rural Development":"ग्रामीण विकास","Environment":"पर्यावरण",
      "View Full Gallery":"पूरी गैलरी देखें","Open Photo Gallery":"गैलरी खोलें","Photo Gallery":"फोटो गैलरी","News & Press":"समाचार और प्रेस",
      "About Mahi Foundation":"माही फाउंडेशन के बारे में","Aims and Objectives of Mahi Foundation":"माही फाउंडेशन के उद्देश्य","Key Activities & Achievements":"मुख्य गतिविधियाँ और उपलब्धियाँ",
      "Upcoming Events & Camps":"आगामी कार्यक्रम और शिविर","Get Involved with Mahi Foundation":"माही फाउंडेशन से जुड़ें","Testimonials & Experiences":"प्रशंसापत्र और अनुभव",
      "Contact Mahi Foundation":"माही फाउंडेशन से संपर्क करें","Office Login":"कार्यालय लॉगिन","Admin login":"एडमिन लॉगिन","User ID":"यूज़र आईडी","Password":"पासवर्ड",
      "Login to Admin Panel":"एडमिन पैनल में लॉगिन करें","Full name":"पूरा नाम","Your name":"आपका नाम","Your email":"आपका ईमेल","Email (optional)":"ईमेल (वैकल्पिक)",
      "Mobile / WhatsApp number":"मोबाइल / WhatsApp नंबर","Phone / WhatsApp (optional)":"फ़ोन / WhatsApp (वैकल्पिक)","Message (optional)":"संदेश (वैकल्पिक)","Message":"संदेश",
      "Subject":"विषय","I Want to Volunteer":"स्वयंसेवक बनें","Send My Pledge":"मेरा संकल्प भेजें","Send Email":"ईमेल भेजें","Send on WhatsApp":"WhatsApp पर भेजें",
      "Submit Review for Approval":"समीक्षा स्वीकृति हेतु भेजें","Volunteer with us":"हमारे साथ स्वयंसेवक बनें","Make a donation pledge":"दान का संकल्प लें",
      "Share your experience":"अपना अनुभव साझा करें","Send us a message":"हमें संदेश भेजें","Find Us":"हमें खोजें","Explore":"जानें",
      "Send us a message":"हमें संदेश भेजें","Email us":"हमें ईमेल करें","Call / WhatsApp":"कॉल / WhatsApp","Visit us":"हमसे मिलने आएँ","Office hours":"कार्यालय समय",
      "Tap photo to read its story":"कहानी पढ़ने के लिए फोटो पर क्लिक करें","Mahi Foundation on the map":"मानचित्र पर माही फाउंडेशन",
      "Read our story →":"हमारी कहानी पढ़ें →","See the gallery →":"गैलरी देखें →","Read the news →":"समाचार पढ़ें →","See events →":"कार्यक्रम देखें →","Contact page →":"संपर्क पृष्ठ →"
    },
    mr: {
      "About Us":"आमच्याविषयी","Our Work":"आमचे काम","Aims":"उद्दिष्टे","Gallery":"गॅलरी","News":"बातम्या","Events":"कार्यक्रम","Get Involved":"सहभागी व्हा","Login":"लॉगिन",
      "Registered NGO":"नोंदणीकृत NGO","Explore Our Work":"आमचे काम पहा","Donate a Pledge":"देणगीचा संकल्प करा","Welcome":"स्वागत आहे","Our Focus":"आमचे लक्ष",
      "Education":"शिक्षण","Health Care":"आरोग्य सेवा","Women Empowerment":"महिला सक्षमीकरण","Livelihood":"उपजीविका","Child Welfare":"बालकल्याण","Rural Development":"ग्रामीण विकास","Environment":"पर्यावरण",
      "View Full Gallery":"संपूर्ण गॅलरी पहा","Open Photo Gallery":"गॅलरी उघडा","Photo Gallery":"फोटो गॅलरी","News & Press":"बातम्या व प्रसारमाध्यमे",
      "About Mahi Foundation":"माही फाउंडेशनविषयी","Aims and Objectives of Mahi Foundation":"माही फाउंडेशनची उद्दिष्टे","Key Activities & Achievements":"प्रमुख उपक्रम व यश",
      "Upcoming Events & Camps":"आगामी कार्यक्रम व शिबिरे","Get Involved with Mahi Foundation":"माही फाउंडेशनशी जोडा","Testimonials & Experiences":"प्रशंसापत्रे व अनुभव",
      "Contact Mahi Foundation":"माही फाउंडेशनशी संपर्क करा","Office Login":"कार्यालय लॉगिन","Admin login":"अॅडमिन लॉगिन","User ID":"वापरकर्ता आयडी","Password":"पासवर्ड",
      "Login to Admin Panel":"अॅडमिन पॅनेलमध्ये लॉगिन करा","Full name":"पूर्ण नाव","Your name":"तुमचे नाव","Your email":"तुमचा ईमेल","Email (optional)":"ईमेल (ऐच्छिक)",
      "Mobile / WhatsApp number":"मोबाइल / WhatsApp क्रमांक","Phone / WhatsApp (optional)":"फोन / WhatsApp (ऐच्छिक)","Message (optional)":"संदेश (ऐच्छिक)","Message":"संदेश",
      "Subject":"विषय","I Want to Volunteer":"स्वयंसेवक म्हणून सामील व्हा","Send My Pledge":"माझा संकल्प पाठवा","Send Email":"ईमेल पाठवा","Send on WhatsApp":"WhatsApp वर पाठवा",
      "Submit Review for Approval":"मान्यतेसाठी अभिप्राय पाठवा","Volunteer with us":"आमच्यासोबत स्वयंसेवक म्हणून काम करा","Make a donation pledge":"देणगीचा संकल्प करा",
      "Share your experience":"तुमचा अनुभव शेअर करा","Send us a message":"आम्हाला संदेश पाठवा","Find Us":"आम्हाला शोधा","Explore":"पहा",
      "Email us":"आम्हाला ईमेल करा","Call / WhatsApp":"कॉल / WhatsApp","Visit us":"आम्हाला भेट द्या","Office hours":"कार्यालयीन वेळा",
      "Tap photo to read its story":"कथा वाचण्यासाठी फोटोवर क्लिक करा","Mahi Foundation on the map":"नकाशावर माही फाउंडेशन",
      "Read our story →":"आमची कथा वाचा →","See the gallery →":"गॅलरी पहा →","Read the news →":"बातम्या वाचा →","See events →":"कार्यक्रम पहा →","Contact page →":"संपर्क पान →"
    }
  };
  var WA_GREETING = {
    hi: "नमस्ते माही फाउंडेशन, मुझे आपके काम के बारे में अधिक जानना है।",
    mr: "नमस्कार माही फाउंडेशन, मला तुमच्या कामाबद्दल अधिक जाणून घ्यायचे आहे.",
    en: "Hello Mahi Foundation, I would like to know more about your work."
  };
  var CFG = window.MAHI_CONFIG || {};

  /* Remember the original (English) wording of every translatable text node. */
  var nodes = [];
  function collect(){
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function(n){
        if (!n.parentNode) return NodeFilter.FILTER_REJECT;
        var tag = n.parentNode.nodeName;
        if (tag === "SCRIPT" || tag === "STYLE" || tag === "TEXTAREA") return NodeFilter.FILTER_REJECT;
        if (n.parentNode.closest && n.parentNode.closest("#langSelect")) return NodeFilter.FILTER_REJECT;
        var key = n.textContent.trim();
        if (DICT.hi[key] || DICT.mr[key]) return NodeFilter.FILTER_ACCEPT;
        return NodeFilter.FILTER_REJECT;
      }
    });
    var n; while ((n = walker.nextNode())) { n._mahiEn = n.textContent; nodes.push(n); }
  }
  function apply(lang){
    var dict = lang === "en" ? null : DICT[lang];
    nodes.forEach(function(n){
      var key = n._mahiEn.trim();
      var lead = n._mahiEn.slice(0, n._mahiEn.indexOf(key));
      var trail = n._mahiEn.slice(n._mahiEn.indexOf(key) + key.length);
      n.textContent = lead + (dict && dict[key] ? dict[key] : key) + trail;
    });
    document.documentElement.lang = lang === "hi" ? "hi" : lang === "mr" ? "mr" : "en";
    document.querySelectorAll("[data-wa]").forEach(function(a){
      var orig = a.getAttribute("data-wa") || "";
      if (orig.indexOf("Hello Mahi Foundation, I would like to know more about your work") === 0){
        a.href = "https://wa.me/" + CFG.WHATSAPP_NUMBER + "?text=" + encodeURIComponent(WA_GREETING[lang] || WA_GREETING.en);
      }
    });
    try { localStorage.setItem("mahi_lang", lang); } catch(e){}
  }
  collect();
  var sel = document.getElementById("langSelect");
  var saved = "en";
  try { saved = localStorage.getItem("mahi_lang") || "en"; } catch(e){}
  if (!DICT[saved] && saved !== "en") saved = "en";
  if (sel) sel.value = saved;
  apply(saved);
  if (sel) sel.addEventListener("change", function(){ apply(sel.value); });
  window.MAHI_I18N = { apply: apply, dict: DICT };
})();
