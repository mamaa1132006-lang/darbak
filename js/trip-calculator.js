/* ══════════════════════════════════════════════════════════
   دربك للنقل — أداة "احسب وقت رحلتك"
   جافاسكربت فقط: بلا خادم، بلا حفظ بيانات، بلا أسعار.
   الأوقات والمسافات تقديرية وتتغير حسب الطريق وحركة المرور.
   ══════════════════════════════════════════════════════════ */
(function(){
  var routeSel = document.getElementById("calcRoute");
  var paxSel = document.getElementById("calcPax");
  var out = document.getElementById("calcOut");
  if (!routeSel || !paxSel || !out) return;

  var ROUTES = {
    "jeddah-makkah":  {label:"جدة – مكة",      time:"60–90 دقيقة",        dist:"90–100 كم"},
    "makkah-madinah": {label:"مكة – المدينة",  time:"4–5 ساعات",          dist:"نحو 450 كم"},
    "taif-makkah":    {label:"الطائف – مكة",   time:"ساعة ونصف – ساعتان", dist:"85–110 كم"},
    "riyadh-makkah":  {label:"الرياض – مكة",   time:"نحو 9 ساعات",        dist:"نحو 870 كم"},
    "riyadh-jeddah":  {label:"الرياض – جدة",   time:"9–10 ساعات",         dist:"نحو 950 كم"},
    "riyadh-dammam":  {label:"الرياض – الدمام", time:"نحو 4 ساعات",        dist:"نحو 400 كم"},
    "jeddah-madinah": {label:"جدة – المدينة",  time:"4–4.5 ساعات",        dist:"نحو 420 كم"},
    "madinah-yanbu":  {label:"المدينة – ينبع", time:"نحو ساعتين ونصف",    dist:"نحو 230 كم"},
    "abha-jeddah":    {label:"أبها – جدة",     time:"6–7 ساعات",          dist:"نحو 620 كم"}
  };
  var CARS = {
    "1-2": "سيدان",
    "3-4": "سيدان أو سيارة عائلية",
    "5-7": "سيارة عائلية أو فان",
    "8+":  "أكثر من سيارة (فان + سيدان) — تواصل معنا لترتيب أكثر من سيارة"
  };
  var waBtn = document.getElementById("calcWa");

  function update(){
    var r = ROUTES[routeSel.value] || ROUTES["jeddah-makkah"];
    var car = CARS[paxSel.value] || CARS["1-2"];
    document.getElementById("calcTime").textContent = r.time;
    document.getElementById("calcDist").textContent = r.dist;
    document.getElementById("calcCar").textContent = car;
    if (waBtn) {
      var msg = "مرحبًا، أرغب بحجز رحلة: " + r.label +
        " — عدد المسافرين: " + paxSel.options[paxSel.selectedIndex].text;
      waBtn.href = "https://wa.me/966546301944?text=" + encodeURIComponent(msg);
    }
  }
  routeSel.addEventListener("change", update);
  paxSel.addEventListener("change", update);
  update();
})();
