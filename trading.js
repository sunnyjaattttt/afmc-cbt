/* Sunny Prep - Trading Corner: beginner-friendly, educational only (no advice, no real money). */
(function () {
  'use strict';
  var ov = null, sec = 'basics', sim = null, timer = 0, KEY = 'sp_trade_sim_v1', QK = 'sp_trade_quiz_v1';
  var SECS = [['basics', 'Basics'], ['candle', 'Candles'], ['words', 'Shabd'], ['risk', 'Risk'], ['sim', 'Practice'], ['quiz', 'Quiz']];
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function inr(n) { return '₹' + Math.round(n).toLocaleString('en-IN'); }
  var CSS = '#sp-trade{position:fixed;inset:0;z-index:9000;background:linear-gradient(160deg,#07101f,#0d1b2e 55%,#10261f);color:#e8eefc;overflow:auto;-webkit-overflow-scrolling:touch;font-family:system-ui,sans-serif}' +
    '#sp-trade .w{max-width:760px;margin:0 auto;padding:14px 14px 90px}' +
    '#sp-trade .top{position:sticky;top:0;z-index:2;background:#07101fee;padding:10px 0 8px;backdrop-filter:blur(6px)}' +
    '#sp-trade h1{font-size:22px;margin:0 0 8px;font-weight:900;color:#fcd34d}' +
    '#sp-trade .bk{background:#ffffff16;border:1px solid #ffffff30;color:#fff;border-radius:10px;padding:6px 12px;font-weight:700;margin-bottom:8px;cursor:pointer}' +
    '#sp-trade .tabs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}#sp-trade .tabs::-webkit-scrollbar{display:none}' +
    '#sp-trade .tb{flex:none;padding:7px 13px;border-radius:99px;border:1px solid #ffffff2a;background:#ffffff0d;color:#cfe0ff;font-weight:700;font-size:13px;cursor:pointer}' +
    '#sp-trade .tb.on{background:#fcd34d;color:#1b1204;border-color:#fcd34d}' +
    '#sp-trade .cd{background:#ffffff0f;border:1px solid #ffffff1f;border-radius:16px;padding:14px;margin:12px 0;line-height:1.6;font-size:15px}' +
    '#sp-trade .cd h2{margin:0 0 6px;font-size:17px;color:#fde68a}' +
    '#sp-trade .warn{background:#7f1d1d55;border-color:#f8717166}' +
    '#sp-trade .ok{background:#064e3b55;border-color:#34d39966}' +
    '#sp-trade .bt{background:#fcd34d;color:#1b1204;border:0;border-radius:12px;padding:10px 16px;font-weight:800;font-size:15px;cursor:pointer;min-height:44px}' +
    '#sp-trade .bt.g{background:#22c55e;color:#04210f}#sp-trade .bt.r{background:#ef4444;color:#fff}#sp-trade .bt.o{background:#ffffff1c;color:#fff;border:1px solid #ffffff33}' +
    '#sp-trade .bt:disabled{opacity:.45}' +
    '#sp-trade .row{display:flex;gap:8px;flex-wrap:wrap}#sp-trade .row>*{flex:1;min-width:90px}' +
    '#sp-trade .kv{display:flex;justify-content:space-between;gap:8px;padding:5px 0;border-bottom:1px dashed #ffffff22}' +
    '#sp-trade .qo{display:block;width:100%;text-align:left;margin:6px 0;padding:11px;border-radius:12px;border:1px solid #ffffff2a;background:#ffffff0d;color:#fff;font-size:14px;cursor:pointer}' +
    '#sp-trade .qo.y{background:#16a34a55;border-color:#4ade80}#sp-trade .qo.n{background:#dc262655;border-color:#f87171}' +
    '#sp-trade input{box-sizing:border-box}#sp-trade canvas{width:100%;height:260px;border-radius:12px;background:#050b16;display:block}' +
    '#sp-trade .pl{font-weight:900;font-size:22px}.up{color:#4ade80}.dn{color:#f87171}';
  function css() { if (document.getElementById('sp-trade-css')) return; var s = document.createElement('style'); s.id = 'sp-trade-css'; s.textContent = CSS; document.head.appendChild(s); }

  // ---------- content
  function basics() {
    return '<div class="cd warn"><h2>⚠️ Pehle ye padho</h2>Ye sirf <b>seekhne ke liye</b> hai, koi paisa lagane ki salah nahi. SEBI ki study ke mutabik zyada-tar naye traders (khaaskar F&amp;O me) paisa gawate hain. NEET ki taiyari pehle, trading baad me. <b>Jo paisa khone se dikkat ho, wo kabhi mat lagao.</b> Yahan ka simulator <b>nakli paise</b> se chalta hai.</div>' +
      '<div class="cd"><h2>Trading kya hai?</h2>Kisi cheez (share, gold, crypto) ko <b>sasta kharidkar mehnga bechna</b> (ya mehnge par becha, sasta par wapas kharida) aur beech ka fark kamana. Jaise sabzi mandi me aaloo sasta uthana aur shaam ko thoda mehnga bechna.</div>' +
      '<div class="cd"><h2>Share kya hota hai?</h2>Kisi company ka chhota sa <b>hissa</b>. Company badhti hai to hissa mehnga, giri to sasta. Company ke profit ka kuch part (dividend) bhi mil sakta hai.</div>' +
      '<div class="cd"><h2>Trading vs Investing</h2><div class="kv"><span><b>Trading</b></span><span>din / hafte ka khel, risk zyada</span></div><div class="kv"><span><b>Investing</b></span><span>saalon ka plan, risk kam</span></div>Beginner ke liye pehle <b>investing ya SIP</b> samajhna behtar hai. Intraday aur F&amp;O me sabse zyada nuksan hota hai.</div>' +
      '<div class="cd"><h2>Paisa kahan se aata hai?</h2>Ek taraf ka khareedar aur dusri taraf ka bechne wala hota hai. Price <b>demand aur supply</b> se chalta hai. Khabar, results, economy aur logon ka darr/lalach price hilate hain.</div>' +
      '<div class="cd"><h2>Kahan se shuru kare?</h2><b>1)</b> Pehle yahan Practice me nakli paise se 2 hafte khelo. <b>2)</b> 18 saal ke baad Demat account (SEBI registered broker). <b>3)</b> Pehle sirf ek-do bade, bharose ke stock ya index fund. <b>4)</b> Chhota paisa, bina udhaar ke. <b>5)</b> "Guaranteed return" wale Telegram/Instagram tips se door raho, ye zyada-tar scam hote hain.</div>';
  }
  function candleSvg(up) {
    var c = up ? '#22c55e' : '#ef4444', o = up ? 150 : 70, cl = up ? 70 : 150;
    return '<svg viewBox="0 0 120 200" width="110" height="170"><line x1="60" y1="20" x2="60" y2="185" stroke="' + c + '" stroke-width="3"/><rect x="38" y="' + Math.min(o, cl) + '" width="44" height="80" fill="' + c + '" rx="3"/>' +
      '<text x="94" y="' + (up ? 30 : 30) + '" fill="#fff" font-size="11">High</text><text x="94" y="188" fill="#fff" font-size="11">Low</text><text x="2" y="' + (o + 4) + '" fill="#fde68a" font-size="11">Open</text><text x="2" y="' + (cl + 4) + '" fill="#fde68a" font-size="11">Close</text></svg>';
  }
  function candle() {
    return '<div class="cd"><h2>Candlestick = ek time ki kahani</h2>Har candle (jaise 1 din ki) 4 cheezein batati hai: <b>Open</b> (shuru ka price), <b>Close</b> (ant ka price), <b>High</b> (sabse upar gaya), <b>Low</b> (sabse neeche gaya). Patli line ko <i>wick</i>, mote hisse ko <i>body</i> kehte hain.</div>' +
      '<div class="cd"><div class="row" style="text-align:center"><div>' + candleSvg(true) + '<div class="up"><b>Green</b><br>Close &gt; Open<br>price badha</div></div><div>' + candleSvg(false) + '<div class="dn"><b>Red</b><br>Close &lt; Open<br>price gira</div></div></div></div>' +
      '<div class="cd"><h2>Trend (chaal)</h2><b>Uptrend:</b> highs aur lows upar-upar. <b>Downtrend:</b> neeche-neeche. <b>Sideways:</b> ek range me ghoomna. Kehte hain <i>"trend is your friend"</i>. Chart ko ulta mat ghoomao.</div>' +
      '<div class="cd"><h2>Support &amp; Resistance</h2><b>Support:</b> wo level jahan price baar-baar ruk kar upar muda (zameen). <b>Resistance:</b> jahan baar-baar ruk kar neeche aaya (chhat). Jab chhat toot jaye to wo naya support ban sakta hai.</div>' +
      '<div class="cd"><h2>Volume</h2>Kitne shares bike. Bade move ke saath bada volume ho to move zyada <b>mazboot</b> maana jata hai.</div>' +
      '<div class="cd ok"><h2>Yaad rakho</h2>Koi bhi pattern 100% kaam nahi karta. Chart sirf <b>probability</b> batata hai, guarantee nahi.</div>';
  }
  var WORDS = [['Bull / Bullish', 'Market upar jaane ki ummeed. Bull apne sing upar ki taraf maarta hai.'], ['Bear / Bearish', 'Market girne ki ummeed. Bear paaw neeche marta hai.'], ['Nifty 50', 'India ki top 50 badi companies ka index. "Market kitna chala" ka thermometer.'], ['Sensex', 'BSE ki top 30 companies ka index.'], ['Demat account', 'Shares rakhne ka digital locker.'], ['Broker', 'Wo app/company jis se tum kharidte-bechte ho (Zerodha, Groww, Upstox...).'], ['Intraday', 'Usi din kharid kar usi din bech dena.'], ['Delivery', 'Share kharid kar kai din/saal rakhna.'], ['Long / Short', 'Long = sasta lo, mehnga becho. Short = mehnga becho, sasta kharido (girne par kamai).'], ['Stop-loss (SL)', 'Pehle se tay kiya hua level jahan tum nuksan kaat kar nikal jate ho. Sabse zaroori tool.'], ['Target', 'Wo price jahan tum profit book karoge.'], ['Risk : Reward', 'Kitna khone ko taiyar vs kitna kamane ka plan. 1:2 matlab ₹1 risk par ₹2 ka target.'], ['Leverage / Margin', 'Broker se udhaar jaisa taaki bada trade le sako. Kamai bhi, nuksan bhi kai guna. Beginner ke liye khatarnak.'], ['F&O (Futures, Options)', 'Derivatives. Sabse zyada log yahin paisa gawate hain. Shuru me door raho.'], ['P&L', 'Profit and Loss, yaani kamai ya nuksan.'], ['Volatility', 'Price kitna tezi se upar-neeche hota hai.'], ['IPO', 'Company pehli baar shares public ko bechti hai.'], ['SIP', 'Har mahine fix chhoti rakam mutual fund me lagana.'], ['Mutual Fund / Index Fund', 'Bahut logon ka paisa ek jagah, expert ya index follow karta hai. Beginners ke liye sabse safe rasta.'], ['Circuit', 'Ek din me price ek limit se zyada upar/neeche nahi ja sakta.'], ['FOMO', 'Fear Of Missing Out: sabko kamate dekh kar bina soche kood padna. Nuksan ka no.1 karan.']];
  function words() { return WORDS.map(function (w) { return '<div class="cd" style="margin:8px 0;padding:11px"><b style="color:#fde68a">' + esc(w[0]) + '</b><br>' + esc(w[1]) + '</div>'; }).join(''); }
  function risk() {
    return '<div class="cd ok"><h2>Golden rules</h2><b>1. 1% rule:</b> ek trade me total paise ka 1-2% se zyada risk nahi. ₹10,000 me max ₹100-200 ka nuksan.<br><b>2. Hamesha stop-loss:</b> trade lene se pehle exit tay karo.<br><b>3. Risk:Reward kam se kam 1:2.</b><br><b>4. Udhaar ya padhai/ghar ke paise nahi.</b><br><b>5. Ek hi stock me sab kuch nahi</b> (diversify).<br><b>6. Nuksan ko "wapas kamane" ke liye double mat karo</b> (revenge trading).<br><b>7. Tips aur "sure shot" calls pe bharosa nahi.</b></div>' +
      '<div class="cd"><h2>Math ka sach</h2>Agar 50% girta hai, to wapas pahunchne ke liye <b>100%</b> badhna padega. Isliye nuksan chhota rakhna kamai badhane se zyada zaroori hai.</div>' +
      '<div class="cd"><h2>Position size kaise nikale?</h2><i>Quantity = (Capital × risk%) ÷ (Entry − Stop-loss)</i><br>Example: Capital ₹10,000, risk 1% = ₹100. Entry ₹50, SL ₹48 (₹2 ka risk). Quantity = 100 ÷ 2 = <b>50 shares</b>.</div>' +
      '<div class="cd warn"><h2>Common galtiyan</h2>• Bina SL ke trade<br>• Rumour/Telegram tips<br>• Ek din me kamai ki umeed<br>• Zyada trades (overtrading)<br>• F&amp;O/leverage se shuruaat<br>• Loss chhupana ya average down karte jana</div>' +
      '<div class="cd"><h2>Tax / rules</h2>India me trading ki kamai par tax lagta hai aur 18 se kam umar me account khud nahi khulta (parent ke naam pe). Tax ke liye CA/official SEBI aur Income Tax site dekho.</div>';
  }

  // ---------- simulator
  function loadSim() { try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.bal != null) return s; } catch (e) {} return null; }
  function saveSim() { try { localStorage.setItem(KEY, JSON.stringify({ bal: sim.bal, pos: sim.pos, ent: sim.ent, qty: sim.qty, sl: sim.sl, tg: sim.tg, trades: sim.trades, wins: sim.wins, hist: sim.hist })); } catch (e) {} }
  function newSim() { sim = { bal: 100000, pos: 0, ent: 0, qty: 0, sl: 0, tg: 0, trades: 0, wins: 0, c: [], hist: [], seed: Date.now() % 100000, p: 100, drift: 0, left: 0 }; for (var i = 0; i < 40; i++) tick(true); }
  function rand() { sim.seed = (sim.seed * 1664525 + 1013904223) >>> 0; return sim.seed / 4294967296; }
  function tick(init) {
    if (sim.left <= 0) { sim.drift = (rand() - .5) * .012; sim.left = 8 + Math.floor(rand() * 20); }
    sim.left--; var o = sim.p, cl = o;
    for (var k = 0; k < 4; k++) cl = Math.max(5, cl * (1 + sim.drift / 4 + (rand() - .5) * .012));
    var hi = Math.max(o, cl) * (1 + rand() * .004), lo = Math.min(o, cl) * (1 - rand() * .004);
    sim.p = cl; sim.c.push([o, hi, lo, cl]); if (sim.c.length > 60) sim.c.shift();
    if (!init && sim.pos) { var p = sim.p; if (sim.sl && ((sim.pos > 0 && p <= sim.sl) || (sim.pos < 0 && p >= sim.sl))) closePos('SL hit'); else if (sim.tg && ((sim.pos > 0 && p >= sim.tg) || (sim.pos < 0 && p <= sim.tg))) closePos('Target hit'); }
  }
  var msg = '';
  function pnl() { return sim.pos ? (sim.p - sim.ent) * sim.qty * sim.pos : 0; }
  function openPos(dir) {
    if (sim.pos) return; var slp = parseFloat(document.getElementById('tr-sl').value) || 0, q = parseInt(document.getElementById('tr-q').value, 10) || 0;
    if (q < 1 || q * sim.p > sim.bal * 5) { msg = 'Quantity sahi dalo.'; return draw(); }
    sim.pos = dir; sim.ent = sim.p; sim.qty = q;
    sim.sl = slp ? sim.p * (1 - dir * slp / 100) : 0; sim.tg = slp ? sim.p * (1 + dir * slp * 2 / 100) : 0;
    msg = slp ? 'Trade khula. Stop-loss ' + slp + '% aur target 2x (1:2) auto set hai.' : '⚠️ Bina stop-loss ka trade! Ye galti hai.'; saveSim();
  }
  function closePos(why) { var r = pnl(); sim.bal += r; sim.trades++; if (r > 0) sim.wins++; sim.hist.unshift((r >= 0 ? '+' : '') + inr(r) + ' (' + (why || 'band kiya') + ')'); sim.hist = sim.hist.slice(0, 8); msg = (r >= 0 ? '✅ Profit ' : '❌ Loss ') + inr(Math.abs(r)) + ' · ' + (why || 'band kiya'); sim.pos = 0; sim.qty = 0; sim.sl = sim.tg = 0; saveSim(); }
  function chart() {
    var cv = document.getElementById('tr-cv'); if (!cv) return; var dpr = window.devicePixelRatio || 1, w = cv.clientWidth, h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr;
    var x = cv.getContext('2d'); x.scale(dpr, dpr); var c = sim.c, mx = -1e9, mn = 1e9; c.forEach(function (k) { mx = Math.max(mx, k[1]); mn = Math.min(mn, k[2]); });
    [sim.sl, sim.tg, sim.ent].forEach(function (v) { if (sim.pos && v) { mx = Math.max(mx, v); mn = Math.min(mn, v); } }); var pad = (mx - mn) * .08; mx += pad; mn -= pad;
    var Y = function (v) { return h - 8 - (v - mn) / (mx - mn) * (h - 16); }, bw = w / c.length;
    c.forEach(function (k, i) { var up = k[3] >= k[0], col = up ? '#22c55e' : '#ef4444', cx = i * bw + bw / 2; x.strokeStyle = col; x.fillStyle = col; x.beginPath(); x.moveTo(cx, Y(k[1])); x.lineTo(cx, Y(k[2])); x.stroke(); var t = Y(Math.max(k[0], k[3])), b = Y(Math.min(k[0], k[3])); x.fillRect(cx - bw * .32, t, bw * .64, Math.max(1.5, b - t)); });
    function line(v, col, lab) { if (!v) return; x.strokeStyle = col; x.setLineDash([5, 4]); x.beginPath(); x.moveTo(0, Y(v)); x.lineTo(w, Y(v)); x.stroke(); x.setLineDash([]); x.fillStyle = col; x.font = '11px sans-serif'; x.fillText(lab, 4, Y(v) - 3); }
    if (sim.pos) { line(sim.ent, '#fde68a', 'Entry'); line(sim.sl, '#f87171', 'Stop-loss'); line(sim.tg, '#4ade80', 'Target'); }
    x.fillStyle = '#fff'; x.font = 'bold 12px sans-serif'; x.fillText('₹' + sim.p.toFixed(2), w - 70, 14);
  }
  function simView() {
    if (!sim) sim = loadSimFull();
    var r = pnl(), eq = sim.bal + r, wr = sim.trades ? Math.round(sim.wins * 100 / sim.trades) : 0;
    return '<div class="cd warn" style="padding:10px;font-size:13px">🎮 Ye <b>nakli paise</b> hain aur price random bana hua hai. Asli market jaisa seekhne ka practice, kamai ka guarantee nahi.</div>' +
      '<canvas id="tr-cv"></canvas>' +
      '<div class="cd"><div class="kv"><span>Balance</span><b>' + inr(sim.bal) + '</b></div><div class="kv"><span>Equity (live)</span><b class="' + (eq >= sim.bal ? 'up' : 'dn') + '">' + inr(eq) + '</b></div><div class="kv"><span>Open P&amp;L</span><b class="pl ' + (r >= 0 ? 'up' : 'dn') + '">' + (r >= 0 ? '+' : '') + inr(r) + '</b></div><div class="kv"><span>Trades / Win rate</span><b>' + sim.trades + ' / ' + wr + '%</b></div></div>' +
      '<div class="cd"><div class="row"><label>Quantity<br><input id="tr-q" type="number" min="1" value="' + (sim.qty || 100) + '" style="width:100%;padding:9px;border-radius:10px;border:1px solid #ffffff33;background:#0003;color:#fff"></label><label>Stop-loss %<br><input id="tr-sl" type="number" min="0" step="0.5" value="1" style="width:100%;padding:9px;border-radius:10px;border:1px solid #ffffff33;background:#0003;color:#fff"></label></div>' +
      '<div class="row" style="margin-top:10px"><button class="bt g" id="tr-buy"' + (sim.pos ? ' disabled' : '') + '>BUY (Long)</button><button class="bt r" id="tr-sell"' + (sim.pos ? ' disabled' : '') + '>SELL (Short)</button><button class="bt" id="tr-close"' + (sim.pos ? '' : ' disabled') + '>Band karo</button></div>' +
      '<div style="margin-top:10px;font-size:14px;min-height:20px">' + esc(msg) + '</div></div>' +
      '<div class="cd"><h2>Pichhle trades</h2>' + (sim.hist.length ? sim.hist.map(function (h) { return '<div class="kv"><span>' + esc(h) + '</span></div>'; }).join('') : 'Abhi koi trade nahi.') + '<div style="margin-top:10px"><button class="bt o" id="tr-reset">🔄 Reset (₹1,00,000)</button></div></div>';
  }
  function loadSimFull() { var s = loadSim(); newSim(); if (s) { sim.bal = s.bal; sim.pos = s.pos; sim.ent = s.ent; sim.qty = s.qty; sim.sl = s.sl; sim.tg = s.tg; sim.trades = s.trades; sim.wins = s.wins; sim.hist = s.hist || []; } return sim; }
  function bindSim() {
    var g = function (i) { return document.getElementById(i); };
    g('tr-buy').onclick = function () { openPos(1); draw(); }; g('tr-sell').onclick = function () { openPos(-1); draw(); };
    g('tr-close').onclick = function () { closePos(); draw(); };
    g('tr-reset').onclick = function () { if (confirm('Sim reset karein?')) { try { localStorage.removeItem(KEY); } catch (e) {} sim = null; msg = ''; sim = loadSimFull(); draw(); } };
    chart();
    clearInterval(timer); timer = setInterval(function () { if (!ov || sec !== 'sim') return clearInterval(timer); tick(); refreshSim(); }, 900);
  }
  function refreshSim() { // update numbers without losing the input focus
    var r = pnl(), keep = { q: (document.getElementById('tr-q') || {}).value, s: (document.getElementById('tr-sl') || {}).value };
    var st = document.activeElement && document.activeElement.id; if (st === 'tr-q' || st === 'tr-sl') { chart(); return; }
    draw(keep);
  }

  // ---------- quiz
  var Q = [
    ['Stop-loss ka kaam kya hai?', ['Profit badhana', 'Nuksan ek limit par rok dena', 'Tax bachana', 'Broker ko fees dena'], 1, 'SL pehle se tay exit hai jo bade nuksan se bachata hai.'],
    ['Green candle ka matlab?', ['Close, Open se upar', 'Close, Open se neeche', 'Volume zero', 'Market band'], 0, 'Green = price us time me badha (Close > Open).'],
    ['₹20,000 capital, 1% risk rule. Ek trade me max kitna risk?', ['₹2,000', '₹200', '₹20', '₹5,000'], 1, '1% of 20,000 = ₹200.'],
    ['Beginner ke liye kaun sa raasta sabse kam risky?', ['Intraday F&O', 'Leverage trading', 'Index fund SIP', 'Telegram tips'], 2, 'Index fund SIP lamba aur diversified hota hai.'],
    ['Agar 50% nuksan hua, wapas pahunchne ko kitna badhna padega?', ['50%', '75%', '100%', '25%'], 2, '₹100 → ₹50. ₹50 ko ₹100 banane ke liye 100% chahiye.'],
    ['"Sure-shot 100% return" wala tip mile to?', ['Turant paisa lagao', 'Dost ko bhi batao', 'Scam samajh kar door raho', 'Leverage lo'], 2, 'Market me koi guarantee nahi hota. Aise tips zyada-tar fraud hote hain.'],
    ['Resistance kya hota hai?', ['Wo level jahan price baar-baar ruk kar girta hai', 'Wo level jahan price hamesha upar jata hai', 'Broker ka charge', 'Dividend'], 0, 'Resistance price ki chhat jaisi rukawat hai.'],
    ['Risk:Reward 1:2 ka matlab?', ['₹2 risk par ₹1 target', '₹1 risk par ₹2 target', 'Dono barabar', 'Koi SL nahi'], 1, '₹1 risk lekar ₹2 kamane ka plan.']
  ];
  var qs = { i: 0, s: 0, ans: -1 };
  function quiz() {
    if (qs.i >= Q.length) { var best = 0; try { best = Math.max(+localStorage.getItem(QK) || 0, qs.s); localStorage.setItem(QK, best); } catch (e) {} return '<div class="cd ok" style="text-align:center"><h2>Score: ' + qs.s + ' / ' + Q.length + '</h2>Best: ' + best + '<br>' + (qs.s >= 6 ? 'Shabash! Basics clear hain. 🎉' : 'Basics aur Risk section dobara padh lo.') + '<div style="margin-top:12px"><button class="bt" id="q-again">Dobara</button></div></div>'; }
    var q = Q[qs.i];
    return '<div class="cd"><small style="color:#93c5fd">Sawal ' + (qs.i + 1) + ' / ' + Q.length + '</small><h2>' + esc(q[0]) + '</h2>' + q[1].map(function (o, i) { var c = qs.ans < 0 ? '' : i === q[2] ? ' y' : i === qs.ans ? ' n' : ''; return '<button class="qo' + c + '" data-o="' + i + '">' + esc(o) + '</button>'; }).join('') +
      (qs.ans >= 0 ? '<div style="margin-top:8px">' + esc(q[3]) + '</div><div style="margin-top:10px"><button class="bt" id="q-next">Aage →</button></div>' : '') + '</div>';
  }
  function bindQuiz() {
    Array.prototype.forEach.call(ov.querySelectorAll('.qo'), function (b) { b.onclick = function () { if (qs.ans >= 0) return; qs.ans = +b.dataset.o; if (qs.ans === Q[qs.i][2]) qs.s++; draw(); }; });
    var n = document.getElementById('q-next'); if (n) n.onclick = function () { qs.i++; qs.ans = -1; draw(); };
    var a = document.getElementById('q-again'); if (a) a.onclick = function () { qs = { i: 0, s: 0, ans: -1 }; draw(); };
  }

  // ---------- shell
  function draw(keep) {
    if (!ov) return; var sc = ov.scrollTop;
    var body = sec === 'basics' ? basics() : sec === 'candle' ? candle() : sec === 'words' ? words() : sec === 'risk' ? risk() : sec === 'sim' ? simView() : quiz();
    ov.innerHTML = '<div class="w"><div class="top"><button class="bk" id="tr-back">← Wapas</button><h1>📈 Trading Corner</h1><div class="tabs">' + SECS.map(function (s) { return '<button class="tb' + (s[0] === sec ? ' on' : '') + '" data-s="' + s[0] + '">' + s[1] + '</button>'; }).join('') + '</div></div>' + body +
      '<div style="font-size:11px;opacity:.6;margin-top:18px">Sirf shiksha ke liye. Ye investment advice nahi hai. Investment se pehle SEBI registered advisor se baat karein.</div></div>';
    ov.querySelector('#tr-back').onclick = close;
    Array.prototype.forEach.call(ov.querySelectorAll('.tb'), function (b) { b.onclick = function () { sec = b.dataset.s; clearInterval(timer); draw(); ov.scrollTop = 0; }; });
    if (sec === 'sim') { bindSim(); if (keep) { var q = document.getElementById('tr-q'), s = document.getElementById('tr-sl'); if (q && keep.q) q.value = keep.q; if (s && keep.s) s.value = keep.s; } } else if (sec === 'quiz') bindQuiz();
    ov.scrollTop = sc;
  }
  function close() { clearInterval(timer); if (ov) { ov.remove(); ov = null; } }
  function open() { css(); close(); ov = document.createElement('div'); ov.id = 'sp-trade'; document.body.appendChild(ov); sec = 'basics'; qs = { i: 0, s: 0, ans: -1 }; draw(); }
  window.spOpenTrading = open;
  function addTab() {
    if (document.getElementById('tab-trading')) return true;
    var m = document.getElementById('tab-notes') || document.getElementById('tab-mini'); if (!m) return false;
    var t = m.cloneNode(false); t.id = 'tab-trading'; t.textContent = '📈 Trading'; t.onclick = open;
    m.parentNode.insertBefore(t, m.nextSibling); return true;
  }
  function boot() {
    addTab();
    // The plan setup may rebuild the tab bar later; re-add the tab whenever it goes missing.
    var busy = false, mo = new MutationObserver(function () { if (busy || document.getElementById('tab-trading')) return; busy = true; setTimeout(function () { busy = false; addTab(); }, 200); });
    mo.observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
