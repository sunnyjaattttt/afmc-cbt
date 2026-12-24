/* Sunny Prep - Trading Corner: beginner-friendly, educational only (no advice, no real money). */
(function () {
  'use strict';
  var ov = null, sec = 'week', sim = null, timer = 0, KEY = 'sp_trade_sim_v1', QK = 'sp_trade_quiz_v1';
  var SECS = [['week', '7 Din'], ['me', 'Profile'], ['learn', 'Seekho'], ['scen', 'Scenario'], ['sim', 'Practice'], ['tools', 'Tools'], ['words', 'Shabd'], ['quiz', 'Quiz']];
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
    '#sp-trade input{box-sizing:border-box;width:100%;padding:9px;margin-top:3px;border-radius:10px;border:1px solid #ffffff33;background:#0003;color:#fff;font-size:15px}#sp-trade label{font-size:13px;color:#cfe0ff}#sp-trade .ck{display:flex;align-items:center;gap:8px;margin:7px 0;font-size:14px;color:#e8eefc}#sp-trade .ck input{width:20px;height:20px;margin:0;flex:none}#sp-trade .lc{display:flex;align-items:center;gap:12px;width:100%;margin:8px 0;padding:12px;border-radius:14px;border:1px solid #ffffff24;background:#ffffff0f;color:#fff;font-size:15px;cursor:pointer}#sp-trade canvas{width:100%;height:260px;border-radius:12px;background:#050b16;display:block}' +
    '#sp-trade .pl{font-weight:900;font-size:22px}.up{color:#4ade80}.dn{color:#f87171}';
  function css() { if (document.getElementById('sp-trade-css')) return; var s = document.createElement('style'); s.id = 'sp-trade-css'; s.textContent = CSS; document.head.appendChild(s); }

  // ---------- content: zero-se-hero course
  var PK = 'sp_trade_prog_v1';
  function prog() { try { return JSON.parse(localStorage.getItem(PK)) || {}; } catch (e) { return {}; } }
  function setDone(id) { var p = prog(); p[id] = 1; try { localStorage.setItem(PK, JSON.stringify(p)); } catch (e) {} }
  var inrf = function (n) { return '₹' + Math.round(n).toLocaleString('en-IN'); };
  function box(t, h, cls) { return '<div class="cd ' + (cls || '') + '">' + (t ? '<h2>' + t + '</h2>' : '') + h + '</div>'; }
  function svgCandles(list, w, h) { // list of [o,hi,lo,c] in 0..100
    var n = list.length, bw = w / n, o = '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" style="max-width:' + w + 'px;background:#050b16;border-radius:12px">';
    list.forEach(function (k, i) { var up = k[3] >= k[0], col = up ? '#22c55e' : '#ef4444', cx = i * bw + bw / 2, Y = function (v) { return h - 8 - v / 100 * (h - 16); };
      o += '<line x1="' + cx + '" x2="' + cx + '" y1="' + Y(k[1]) + '" y2="' + Y(k[2]) + '" stroke="' + col + '" stroke-width="2"/><rect x="' + (cx - bw * .25) + '" y="' + Y(Math.max(k[0], k[3])) + '" width="' + bw * .5 + '" height="' + Math.max(2, Math.abs(Y(k[0]) - Y(k[3]))) + '" fill="' + col + '"/>'; });
    return o + '</svg>';
  }
  function pat(name, list, txt) { return '<div style="margin:10px 0"><b style="color:#fde68a">' + name + '</b>' + svgCandles(list, 220, 110) + '<div style="font-size:14px">' + txt + '</div></div>'; }
  function inflationBars() {
    var o = '<div style="margin:8px 0">', y = [0, 5, 10, 20, 30]; y.forEach(function (t) { var v = 100 / Math.pow(1.06, t); o += '<div class="kv"><span>' + (t ? t + ' saal baad' : 'Aaj') + '</span><span style="flex:1;margin:0 10px;align-self:center"><i style="display:block;height:12px;border-radius:6px;background:linear-gradient(90deg,#fbbf24,#f97316);width:' + v + '%"></i></span><b>₹' + Math.round(v) + '</b></div>'; });
    return o + '</div><small style="opacity:.7">(6% mehengai maan kar. Sirf samjhane ka example.)</small>';
  }
  function orderBook() {
    return '<svg viewBox="0 0 300 175" width="100%" style="max-width:340px;background:#050b16;border-radius:12px"><text x="150" y="14" fill="#fff" font-size="11" text-anchor="middle">Ek share ke liye order list</text>' +
      [['₹103', 30, 1], ['₹102', 60, 1], ['₹101', 90, 1]].map(function (r, i) { return '<rect x="152" y="' + (22 + i * 20) + '" width="' + r[1] + '" height="16" fill="#ef4444aa"/><text x="148" y="' + (35 + i * 20) + '" fill="#fca5a5" font-size="11" text-anchor="end">' + r[0] + ' (bechne wale)</text>'; }).join('') +
      '<line x1="10" x2="290" y1="84" y2="84" stroke="#fde68a" stroke-dasharray="4 3"/><text x="150" y="98" fill="#fde68a" font-size="10" text-anchor="middle">Price yahan hota hai</text>' +
      [['₹100', 90], ['₹99', 60], ['₹98', 30]].map(function (r, k) { return '<rect x="' + (148 - r[1]) + '" y="' + (106 + k * 20) + '" width="' + r[1] + '" height="16" fill="#22c55eaa"/><text x="152" y="' + (119 + k * 20) + '" fill="#86efac" font-size="11">' + r[0] + ' (khareedne wale)</text>'; }).join('') + '</svg>';
  }
  function srChart() {
    var pts = [[10, 100], [50, 60], [90, 85], [130, 50], [170, 80], [210, 40], [250, 62], [290, 28]];
    return '<svg viewBox="0 0 300 130" width="100%" style="max-width:340px;background:#050b16;border-radius:12px"><line x1="0" x2="300" y1="40" y2="40" stroke="#f87171" stroke-dasharray="5 4"/><text x="4" y="35" fill="#f87171" font-size="10">Resistance (chhat)</text><line x1="0" x2="300" y1="100" y2="100" stroke="#4ade80" stroke-dasharray="5 4"/><text x="4" y="114" fill="#4ade80" font-size="10">Support (zameen)</text><polyline fill="none" stroke="#93c5fd" stroke-width="2.5" points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '"/></svg>';
  }
  function trendChart(up) {
    var p = up ? '10,110 50,80 80,95 120,60 150,75 200,35 230,48 285,15' : '10,15 50,45 80,32 120,70 150,58 200,95 230,82 285,115';
    return '<svg viewBox="0 0 300 130" width="100%" style="max-width:300px;background:#050b16;border-radius:12px"><polyline fill="none" stroke="' + (up ? '#22c55e' : '#ef4444') + '" stroke-width="3" points="' + p + '"/></svg>';
  }
  var LESSONS = [
    { id: 'l1', ic: '🤔', t: 'Paisa aur mehengai (kyun seekhe?)', m: 3, h: function () {
      return box('Ek sach', 'Aaj ₹100 se jo cheez aati hai, <b>10 saal baad usse kam</b> aayegi, kyunki cheezein mehengi hoti jati hain. Isse <b>mehengai (inflation)</b> kehte hain. Bank me paisa rakhne se thoda byaaj milta hai, par kai baar mehengai usse tez hoti hai.') +
        box('₹100 ki value (6% mehengai par)', inflationBars()) +
        box('Isliye?', 'Log paisa aisi jagah lagate hain jahan wo mehengai se tez badh sake: <b>shares, mutual funds, gold, property</b>. Par isme <b>risk</b> bhi hota hai. Is course me hum dono samjhenge: kamai ka mauka aur nuksan ka khatra.');
    }, q: ['Mehengai badhne se paise ki value kya hoti hai?', ['Badhti hai', 'Kam hoti hai', 'Wahi rehti hai', 'Double hoti hai'], 1, 'Mehengai badhne par wahi ₹ kam cheezein khareed pata hai.'] },
    { id: 'l2', ic: '🏢', t: 'Share kya hota hai?', m: 3, h: function () {
      return box('Pizza ka example 🍕', 'Maan lo ek company ek bade pizza jaisi hai. Wo pizza <b>1,000 tukdon</b> me kat gaya. Har tukda ek <b>share</b> hai. Agar tumne 10 tukde khareede, to tum us company ke <b>chhote se maalik</b> ho.') +
        box('Price kyun badalta hai?', '• Company acchi chali, profit badha: log us hisse ko <b>kharidna</b> chahte hain, price <span class="up">badhta</span> hai.<br>• Kharab khabar, nuksan: log <b>bechte</b> hain, price <span class="dn">girta</span> hai.<br>Yaani price = logon ki <b>maang aur supply</b>.') +
        box('Tumhe kamai kaise?', '<b>1) Price badhne se:</b> ₹100 me liya, ₹120 me becha, ₹20 profit.<br><b>2) Dividend:</b> kuch companies profit ka hissa deti hain.') +
        box('Nuksan kaise?', 'Price gir jaye to tumhara hissa sasta ho jata hai. Company band ho jaye to share zero tak ja sakta hai. Isliye <b>risk</b> hai.', 'warn');
    }, q: ['Share ka matlab?', ['Company ka chhota hissa', 'Bank ka byaaj', 'Government ka tax', 'Ek loan'], 0, 'Share company ka ek chhota ownership hissa hota hai.'] },
    { id: 'l3', ic: '🏪', t: 'Market kaise chalta hai?', m: 4, h: function () {
      return box('Stock exchange = mandi', 'India me do badi exchange hain: <b>NSE</b> aur <b>BSE</b>. Wahan khareedne wale (buyers) aur bechne wale (sellers) milte hain. <b>Samay:</b> Somvaar se Shukravaar, <b>9:15 AM se 3:30 PM</b>. Shani-Ravivaar aur holiday band.') +
        box('Price kaun tay karta hai?', orderBook() + '<div style="margin-top:8px">Khareedne wale <b>kam price</b> par lena chahte hain, bechne wale <b>zyada price</b> par dena. Jab dono ek price par maan jaye, tab <b>trade</b> hota hai, wahi price chart par dikhta hai.</div>') +
        box('Index (Nifty / Sensex)', '<b>Nifty 50</b> (NSE) aur <b>Sensex</b> (BSE) top companies ke group ka score hai. Index upar = zyada-tar badi companies upar. Ye pure market ka <b>thermometer</b> hai.') +
        box('Circuit', 'Ek din me price ek limit (jaise 5%, 10%, 20%) se zyada upar/neeche nahi ja sakta. Isse bahut tez girne se roka jata hai.');
    }, q: ['Market ka time (India)?', ['24 ghante', '9:15 AM se 3:30 PM, Mon-Fri', 'Sirf Sunday', '10 AM se 10 PM'], 1, 'NSE/BSE me equity trading 9:15 se 3:30, hafte ke din.'] },
    { id: 'l4', ic: '📝', t: 'Shuru kaise kare (Demat, broker)', m: 3, h: function () {
      return box('Zaroori cheezein', '<b>1. Demat account:</b> shares rakhne ka digital locker.<br><b>2. Trading account:</b> kharid-bech karne ke liye.<br><b>3. Bank account</b> (link hoga).<br><b>4. Documents:</b> Aadhaar, PAN, bank detail, photo. Online KYC hota hai.') +
        box('Broker kaun?', 'Zerodha, Groww, Upstox, Angel One jaise <b>SEBI registered</b> brokers. Pehle check karo: SEBI registration number, fees, aur app review.') +
        box('Age', '18 saal se kam ho to apna account nahi khulta. Parents ke saath (guardian ke naam par minor demat) khul sakta hai. Abhi tum practice yahin karo.') +
        box('Fees', 'Brokerage, tax (jaise STT) aur kuch charges lagte hain. Chhote trade me charges bhi bada hissa kha sakte hain.', 'warn');
    }, q: ['Demat account kis liye hota hai?', ['Shares digital rakhne', 'Loan lene', 'Tax bharne', 'Bank ATM'], 0, 'Demat me shares electronic form me jama rehte hain.'] },
    { id: 'l5', ic: '🕯️', t: 'Candlestick padhna', m: 5, h: function () {
      return box('Ek candle = ek time ki kahani', 'Har candle 4 cheezein batati hai: <b>Open, High, Low, Close</b>. Green = price badha (Close &gt; Open). Red = gira.' + '<div class="row" style="text-align:center;margin-top:8px"><div>' + candleSvg(true) + '<div class="up"><b>Green</b></div></div><div>' + candleSvg(false) + '<div class="dn"><b>Red</b></div></div></div>') +
        box('4 aasaan patterns', pat('Doji (confusion)', [[50, 80, 20, 51]], 'Open aur Close lagbhag barabar. Khareedne aur bechne wale barabar, aage badla aa sakta hai.') + pat('Hammer (neeche se ulta)', [[60, 62, 10, 63]], 'Neeche ki lambi wick: sellers ne dabaya par buyers ne wapas upar utha diya. Girawat ke baad aaye to upar ka ishara.') + pat('Shooting star (upar se ulta)', [[40, 90, 38, 38]], 'Upar ki lambi wick: upar jakar wapas gir gaya. Badhat ke baad aaye to girne ka ishara.') + pat('Bullish engulfing', [[60, 62, 40, 42], [38, 70, 36, 68]], 'Chhoti red ke baad badi green jo usse "nigal" le. Khareedaron ka zor badh gaya.')) +
        box('Dhyan', 'Koi bhi pattern 100% kaam nahi karta. Ye sirf <b>probability</b> batate hain. Hamesha stop-loss ke saath.', 'warn');
    }, q: ['Red candle ka matlab?', ['Close, Open se neeche', 'Close, Open se upar', 'Market band', 'Dividend mila'], 0, 'Red candle me price us time me gira.'] },
    { id: 'l6', ic: '📈', t: 'Trend, Support, Resistance', m: 4, h: function () {
      return box('Trend', '<div class="row" style="text-align:center"><div>' + trendChart(true) + '<div class="up"><b>Uptrend</b><br>highs aur lows upar</div></div><div>' + trendChart(false) + '<div class="dn"><b>Downtrend</b><br>highs aur lows neeche</div></div></div><div style="margin-top:8px">Kehte hain: <i>trend is your friend</i>. Chaal ke saath chalo, uske khilaf nahi.</div>') +
        box('Support aur Resistance', srChart() + '<div style="margin-top:8px"><b>Support:</b> jahan price baar-baar ruk kar upar mudta hai (zameen).<br><b>Resistance:</b> jahan baar-baar ruk kar neeche aata hai (chhat).<br>Chhat toot jaye (breakout) to wo naya support ban sakta hai.</div>') +
        box('Volume', 'Kitne share bike. Bade move ke saath <b>zyada volume</b> ho to move mazboot maana jata hai.');
    }, q: ['Support kya hai?', ['Price ki "zameen" jahan se wo mud sakta hai', 'Broker ka charge', 'Price ki "chhat"', 'Tax'], 0, 'Support wo level hai jahan khareedar aakar price ko girne se rokte hain.'] },
    { id: 'l7', ic: '🧾', t: 'Orders: Market, Limit, Stop-loss', m: 4, h: function () {
      return box('Market order', 'Jo price abhi chal raha hai, usi par turant kharid/bech. <b>Fayda:</b> turant ho jata hai. <b>Nuksan:</b> price thoda upar-neeche mil sakta hai.') +
        box('Limit order', 'Tum price tay karte ho: "Mai ₹100 par hi lunga." Tabhi hoga jab price wahan aaye. <b>Fayda:</b> price par control. <b>Nuksan:</b> hota hi nahi agar price na aaye.') +
        box('Stop-loss order (SL)', 'Pehle se tay exit. Example: ₹100 par kharida, SL ₹97. Price 97 tak gira to apne aap bik jata hai. Tum ₹3 se zyada nahi khoge. <b>Ye sabse zaroori order hai.</b>', 'ok') +
        box('Target', 'Profit lene ka level, jaise ₹106. Risk ₹3, reward ₹6 = <b>1:2</b> risk-reward.');
    }, q: ['Stop-loss kis liye?', ['Nuksan limit karne', 'Profit double karne', 'Tax bachane', 'Fees kam karne'], 0, 'SL se pehle se tay hota hai ki zyada se zyada kitna nuksan sahenge.'] },
    { id: 'l8', ic: '🛡️', t: 'Risk management (sabse zaroori)', m: 5, h: function () {
      return box('Golden rules', '<b>1. 1% rule:</b> ek trade me total paise ka 1-2% se zyada risk nahi.<br><b>2. Hamesha stop-loss.</b><br><b>3. Risk:Reward kam se kam 1:2.</b><br><b>4. Udhaar ya padhai ke paise nahi.</b><br><b>5. Sab ek hi stock me nahi.</b><br><b>6. Nuksan ko double karke wapas kamane ki koshish nahi</b> (revenge trading).', 'ok') +
        box('Math ka sach', '50% nuksan ho gaya to wapas pahunchne ke liye <b>100%</b> chahiye (₹100 → ₹50 → wapas ₹100). Isliye <b>nuksan chhota</b> rakhna kamai badhane se zyada zaroori hai.') +
        box('Position size', '<i>Quantity = (Capital × risk%) ÷ (Entry − SL)</i><br>Example: ₹10,000, risk 1% = ₹100. Entry ₹50, SL ₹48 → risk ₹2. Quantity = 100 ÷ 2 = <b>50</b>.<br>Neeche <b>Tools</b> tab me calculator hai.') +
        box('Leverage / F&amp;O', 'Udhaar jaise paise se bada trade. Kamai bhi kai guna, <b>nuksan bhi</b>. SEBI ki reports me zyada-tar naye traders F&amp;O me paisa gawate hain. Shuruaat me door raho.', 'warn');
    }, q: ['₹20,000 capital, 1% risk. Max loss ek trade me?', ['₹2,000', '₹200', '₹20', '₹5,000'], 1, '1% of 20,000 = ₹200.'] },
    { id: 'l9', ic: '🧠', t: 'Psychology: dar aur lalach', m: 3, h: function () {
      return box('Asli dushman: tumhara dimaag', 'Zyada-tar log analysis se nahi, <b>emotions</b> se haarte hain.') +
        box('Common jaal', '• <b>FOMO:</b> sabko kamate dekh kar bina soche kood padna.<br>• <b>Panic selling:</b> thoda girte hi dar kar bech dena.<br>• <b>Lalach:</b> profit me hain par aur ke chakkar me ruk jana.<br>• <b>Revenge trading:</b> nuksan ke baad gusse me bada daav.<br>• <b>Overtrading:</b> bore hokar baar-baar trade.') +
        box('Dawai', '1. Trade se <b>pehle</b> plan likho (entry, SL, target).<br>2. Plan todo mat.<br>3. Roz ke max loss ki limit (jaise 2%). Wo hit ho to <b>us din band</b>.<br>4. Trade diary rakho.<br>5. Neend aur padhai pehle.', 'ok');
    }, q: ['FOMO kya hai?', ['Mauka chhootne ka darr', 'Ek tax', 'Ek chart pattern', 'Ek broker'], 0, 'Fear Of Missing Out: sabko kamate dekh kar bina soche kood padna.'] },
    { id: 'l10', ic: '🚨', t: 'Scam se kaise bache', m: 3, h: function () {
      return box('Red flags', '• "<b>Guaranteed</b> / 100% return / daily ₹5,000"<br>• Telegram / WhatsApp / Instagram "sure-shot tips"<br>• Paid "VIP group", ya "mera paisa double"<br>• Unknown app me paisa daalna<br>• Koi apna login/OTP/PAN maange<br>• Pehle chhota profit dikha kar phir bada paisa maangna', 'warn') +
        box('Safe tareeka', '• Sirf <b>SEBI registered</b> broker/advisor (SEBI ki site par check kar sakte ho).<br>• Kisi ko OTP, password mat do.<br>• Jo samajh na aaye wahan paisa nahi.<br>• Shak ho to cybercrime.gov.in ya 1930 par complaint.', 'ok') +
        box('Yaad rakho', 'Market me <b>koi bhi guarantee nahi</b> de sakta. Jo de raha hai wo jhooth bol raha hai.');
    }, q: ['"100% guaranteed return" tip mile to?', ['Turant paisa lagao', 'Scam ho sakta hai, door raho', 'Dost ko bhi batao', 'Udhaar lekar lagao'], 1, 'Market me koi return guaranteed nahi hota.'] },
    { id: 'l11', ic: '🌱', t: 'SIP aur lamba plan', m: 3, h: function () {
      return box('SIP kya hai?', 'Har mahine ek <b>fix chhoti rakam</b> mutual fund me lagana (jaise ₹500). Isse market upar-neeche hone par bhi <b>average</b> price milta hai aur bade nuksan ka darr kam hota hai.') +
        box('Index fund', 'Ek fund jo Nifty 50 jaisa index follow karta hai. Sasta aur diversified. Beginners ke liye aksar sabse seedha raasta mana jata hai.') +
        box('Compounding ka jaadu', '<b>Tools</b> tab me calculator hai. Dekho time aur regular paisa kitna farak laate hain. (Maanya return sirf example hai, guarantee nahi.)', 'ok') +
        box('Beginner ka plan', '1. Pehle padhai, career.<br>2. Chhota emergency fund.<br>3. Phir chhota SIP.<br>4. Trading chhote paise se, practice ke baad.');
    }, q: ['SIP me kya hota hai?', ['Har mahine fix rakam lagate hain', 'Ek baar poora paisa lagate hain', 'Sirf udhaar se', 'Sirf crypto'], 0, 'SIP = Systematic Investment Plan: niyamit chhoti rakam.'] }
    ,{ id: 'l12', ic: '⏱️', t: 'Trading ke types', m: 3, h: function () {
      return box('Kitne tarike?', '<div class="kv"><span><b>Intraday</b></span><span>usi din khareedo-becho</span></div><div class="kv"><span><b>Swing</b></span><span>kuch din se hafte</span></div><div class="kv"><span><b>Positional</b></span><span>hafte se mahine</span></div><div class="kv"><span><b>Delivery / Investing</b></span><span>mahine se saal</span></div>') +
        box('Beginner ke liye', 'Intraday me <b>time aur dhyan</b> bahut lagta hai (market ke time par screen), aur nuksan sabse zyada log yahi karte hain. Student ke liye <b>delivery ya lamba plan</b> zyada practical hai, padhai disturb nahi hoti.', 'warn') +
        box('Kaun sa tumhare liye?', 'Jitna <b>kam screen time</b> aur jitna <b>kam risk</b>, utna student ke liye behtar. Pehle practice, phir bahut chhota asli paisa.');
    }, q: ['Intraday trade kab band hota hai?', ['Usi din', 'Agle saal', 'Kabhi nahi', '1 mahine baad'], 0, 'Intraday me position usi din square-off karni hoti hai.'] }
    ,{ id: 'l13', ic: '🔍', t: 'Company kaise parkhe (basic)', m: 5, h: function () {
      return box('Kharidne se pehle sawal', 'Kya company <b>kamai</b> kar rahi hai? Kitna <b>karz</b> hai? Kya business badh raha hai? Kya mai uska product samajhta hu?') +
        box('4 shabd jo aane chahiye', '<b>Market cap:</b> company ki poori keemat = share price × total shares.<br><b>EPS:</b> ek share ke hisse ka profit.<br><b>P/E ratio:</b> price ÷ EPS. Kitne saal ka profit dekar log share ki keemat de rahe hain. Bahut zyada P/E = mehnga (ya ummeed bahut). Same sector ke saath compare karo.<br><b>Debt:</b> karz. Zyada karz = zyada risk.') +
        box('Chhoti-badi companies', '<b>Large cap:</b> badi, stable (Nifty 50 jaisi). <b>Mid cap:</b> beech ki. <b>Small cap:</b> chhoti, zyada upar-neeche, zyada risk.') +
        box('Yaad rakho', 'Ek number se faisla nahi hota. Ye sirf shuruaat hai. Company ke results (quarterly) aur khabar bhi dekhni padti hai.', 'warn');
    }, q: ['P/E ratio kis se banta hai?', ['Price ÷ EPS', 'Profit × Debt', 'Volume ÷ Price', 'EPS ÷ Debt'], 0, 'P/E = Price to Earnings = share price ÷ EPS.'] }
    ,{ id: 'l14', ic: '📊', t: 'Moving Average aur RSI', m: 4, h: function () {
      var ma = '<svg viewBox="0 0 300 130" width="100%" style="max-width:320px;background:#050b16;border-radius:12px"><polyline fill="none" stroke="#93c5fd" stroke-width="2" points="10,100 35,85 60,95 85,70 110,78 135,52 160,60 185,38 210,55 235,30 260,40 290,18"/><polyline fill="none" stroke="#fbbf24" stroke-width="3" points="10,98 60,92 110,80 160,63 210,52 260,40 290,28"/><text x="8" y="14" fill="#93c5fd" font-size="10">Price</text><text x="50" y="14" fill="#fbbf24" font-size="10">Moving Average (smooth line)</text></svg>';
      return box('Moving Average (MA)', ma + '<div style="margin-top:8px">Pichhle kuch dino ke price ka <b>average</b>, jo zig-zag ko smooth kar deta hai. Price MA ke upar tika ho to trend mazboot; neeche ho to kamzor maana jata hai.</div>') +
        box('RSI (0 se 100)', '<div class="kv"><span>70 se upar</span><b class="dn">Overbought (zyada kharid chuki, girawat ka chance)</b></div><div class="kv"><span>30 se neeche</span><b class="up">Oversold (zyada bik chuka, uchhal ka chance)</b></div>Ye "kab bahut tez bhaga ya gira" batane ka ek tool hai.') +
        box('Sach', 'Indicators <b>peeche dekhte hain</b> (past data se). Wo bhavishya nahi batate. Ek indicator par bharosa mat karo, aur stop-loss hamesha lagao.', 'warn');
    }, q: ['RSI 80 ka aam matlab?', ['Overbought', 'Oversold', 'Market band', 'Dividend'], 0, 'RSI 70 se upar overbought maana jata hai.'] }
    ,{ id: 'l15', ic: '🧺', t: 'Paise lagane ke aur raaste', m: 3, h: function () {
      return box('Compare', '<div class="kv"><span><b>FD / Bank</b></span><span>risk bahut kam, return kam</span></div><div class="kv"><span><b>Gold</b></span><span>risk madhyam, mehengai se bachav</span></div><div class="kv"><span><b>Index fund / ETF</b></span><span>risk madhyam, diversified</span></div><div class="kv"><span><b>Mutual fund (equity)</b></span><span>risk madhyam se zyada</span></div><div class="kv"><span><b>Individual shares</b></span><span>risk zyada</span></div><div class="kv"><span><b>F&amp;O / crypto</b></span><span>risk bahut zyada</span></div>') +
        box('Diversification', '"Sare ande ek tokri me mat rakho." Alag-alag jagah paisa baantne se ek jagah ka nuksan poore paise ko nahi tordta.', 'ok') +
        box('Ye sab tumhara kaam nahi pehle', 'Abhi fokus padhai. Ye sab samajhna baad ke liye achi neev hai.');
    }, q: ['Diversification ka matlab?', ['Paisa alag-alag jagah baantna', 'Sab ek stock me lagana', 'Udhaar lena', 'Roz trade karna'], 0, 'Risk kam karne ke liye paisa kai jagah lagate hain.'] }
    ,{ id: 'l16', ic: '🧾', t: 'Tax aur charges (basic)', m: 3, h: function () {
      return box('Tax lagta hai', 'Trading/investing ki <b>kamai par tax</b> lagta hai. Share kitne time rakhe, uske hisaab se alag niyam. Aam taur par <b>12 mahine se kam</b> rakhna short-term aur zyada rakhna long-term maana jata hai.') +
        box('Charges', 'Brokerage, STT, exchange charges, GST jaise kharche har trade par lagte hain. Chhote ya baar-baar trade me ye kamai khaa sakte hain.') +
        box('Dhyan', 'Tax ki <b>dar aur niyam badalte rehte hain</b>. Sahi jankari ke liye Income Tax Department ki site ya CA se confirm karo. Minor ki kamai ka tax guardian ke saath judta hai.', 'warn');
    }, q: ['Tax niyam ke liye sahi source?', ['Income Tax site / CA', 'Telegram group', 'Dost', 'Random video'], 0, 'Tax ke niyam badalte hain, official source ya CA se confirm karo.'] }
    ,{ id: 'l17', ic: '📋', t: 'Apna trading plan banao', m: 4, h: function () {
      return box('Plan ke bina trade = jua', 'Har trade se pehle ye 6 cheezein likho:<br>1. <b>Kya</b> (stock/index)<br>2. <b>Kyun</b> (reason, trend/level)<br>3. <b>Entry</b> price<br>4. <b>Stop-loss</b><br>5. <b>Target</b> (kam se kam 1:2)<br>6. <b>Quantity</b> (1% rule)', 'ok') +
        box('Trade ke baad', 'Journal me likho: kya hua, plan follow kiya ya nahi, kaisa mehsoos hua. Galtiyan pakadne ka sabse tez tareeka. <b>Tools</b> tab me <b>Trade Journal</b> hai.') +
        box('Roz ki limit', 'Roz ke nuksan ki limit tay karo (jaise capital ka 2%). Wo limit chhoote to <b>us din aur trade nahi</b>.');
    }, q: ['Trade se pehle sabse zaroori kya likhna?', ['Entry, stop-loss, target', 'Dost ki raay', 'Kitna profit chahiye', 'Lucky number'], 0, 'Entry, SL aur target ka plan pehle se tay hona chahiye.'] }
    ,{ id: 'l18', ic: '🎓', t: 'Student ka routine: padhai pehle', m: 3, h: function () {
      return box('Balance', '<b>NEET/AFMC ki padhai sabse upar.</b> Market ka time (9:15-3:30) tumhari padhai ka bhi time hai. Roz chart dekhna padhai kha jayega.', 'warn') +
        box('Aasan routine', '• Hafte me <b>1-2 ghante</b> trading seekhna (is app me).<br>• Weekend par <b>practice simulator</b> + journal.<br>• Exam tak <b>asli paisa nahi</b> (ya bahut chhota, parents ki jankari me).<br>• Exam ke baad dheere-dheere SIP/investing.', 'ok') +
        box('Sach me kya seekhe?', 'Paise ka matlab, risk, discipline aur emotions ko control karna. Ye life me hamesha kaam aata hai, chahe tum doctor bano.');
    }, q: ['Student ke liye pehli priority?', ['Padhai / career', 'Roz intraday', 'F&O', 'Tips follow karna'], 0, 'Padhai aur career sabse upar, trading sirf seekhne tak.'] }
  ];
  // ---------- Level 2 (advanced) lessons
  function poly(pts, col, extra) { return '<polyline fill="none" stroke="' + (col || '#93c5fd') + '" stroke-width="2.5" points="' + pts + '" ' + (extra || '') + '/>'; }
  function svgBox(inner, h) { return '<svg viewBox="0 0 300 ' + (h || 130) + '" width="100%" style="max-width:340px;background:#050b16;border-radius:12px">' + inner + '</svg>'; }
  function lbl(x, y, t, c) { return '<text x="' + x + '" y="' + y + '" fill="' + (c || '#fde68a') + '" font-size="10">' + t + '</text>'; }
  var ADV = [
    { lv: 2, id: 'a1', ic: '🏗️', t: 'Market structure (HH-HL)', m: 4, h: function () {
      return box('Swing high/low', 'Chart ka zig-zag me <b>swing high</b> (upar ka mod) aur <b>swing low</b> (neeche ka mod) hota hai. Inhi se trend ka asli dhancha banta hai.') +
        box('Uptrend = HH + HL', svgBox(poly('10,110 50,70 75,90 120,45 145,68 200,22 220,40 280,10') + lbl(46, 64, 'HH') + lbl(70, 104, 'HL') + lbl(116, 40, 'HH') + lbl(140, 82, 'HL') + lbl(196, 17, 'HH')) + '<div style="margin-top:8px"><b>Higher High + Higher Low</b>: har upar ka mod pichhle se upar, har neeche ka mod pichhle se upar. Jab tak ye chalta hai, trend upar hai.</div>') +
        box('Trend tootne ka ishara', 'Uptrend me jab price pichhla <b>Higher Low tod de</b> (usse neeche band ho), to trend kamzor ya palat sakta hai. Downtrend me ulta: Lower High + Lower Low.') +
        box('Kaam kaise aata?', '• Uptrend me <b>pullback (HL)</b> par khareedne ka plan, stop-loss usi HL ke neeche.<br>• Downtrend me bounce par <b>kharidna</b> khatarnak hai.', 'ok');
    }, q: ['Uptrend ki pehchan?', ['Higher High aur Higher Low', 'Lower High aur Lower Low', 'Sirf volume', 'Sirf green candle'], 0, 'Uptrend me swing highs aur lows dono upar-upar bante hain.'] },
    { lv: 2, id: 'a2', ic: '🔺', t: 'Chart patterns', m: 5, h: function () {
      return box('Double top (M)', svgBox(poly('10,110 60,30 100,70 140,30 190,100 280,120', '#f87171') + '<line x1="40" x2="170" y1="30" y2="30" stroke="#f87171" stroke-dasharray="4 3"/><line x1="90" x2="290" y1="72" y2="72" stroke="#fde68a" stroke-dasharray="4 3"/>' + lbl(150, 24, 'Do baar resistance se ruka', '#f87171') + lbl(200, 66, 'Neckline')) + '<div style="margin-top:6px">Do baar usi upar ke level se gira. <b>Neckline</b> tootne par girawat ka ishara.</div>') +
        box('Double bottom (W)', svgBox(poly('10,20 60,100 100,60 140,100 190,30 280,10', '#4ade80') + '<line x1="40" x2="170" y1="100" y2="100" stroke="#4ade80" stroke-dasharray="4 3"/><line x1="90" x2="290" y1="58" y2="58" stroke="#fde68a" stroke-dasharray="4 3"/>' + lbl(150, 116, 'Do baar support se mudi', '#4ade80')) + '<div style="margin-top:6px">Neckline ke upar band ho to badhat ka ishara.</div>') +
        box('Triangle / Range', svgBox(poly('10,100 60,30 100,85 140,45 175,75 205,58 230,66', '#93c5fd') + '<line x1="60" y1="30" x2="230" y2="60" stroke="#f87171" stroke-dasharray="4 3"/><line x1="10" y1="100" x2="230" y2="68" stroke="#4ade80" stroke-dasharray="4 3"/>' + lbl(235, 66, 'Breakout?')) + '<div style="margin-top:6px">Price sankari range me dabta hai. Jis taraf <b>volume ke saath</b> toote, wahi direction aksar chalta hai (par fake breakout bhi hote hain).</div>') +
        box('Niyam', 'Pattern ka confirmation (neckline/breakout tootna) ka intezar karo, aur stop-loss pattern ke doosri taraf lagao. Pattern <b>probability</b> hai, guarantee nahi.', 'warn');
    }, q: ['Double top kis cheez ka ishara hai?', ['Girawat ka', 'Badhat ka', 'Dividend ka', 'Market band'], 0, 'Do baar resistance se ruk kar neckline todna aksar girawat ka ishara hota hai.'] },
    { lv: 2, id: 'a3', ic: '🔊', t: 'Volume aur breakout', m: 4, h: function () {
      return box('Volume = bheed ka zor', 'Price kisi level ko todta hai, par saath me <b>zyada volume</b> ho (average se bahut zyada), to logon ka bada hissa uske saath hai. Kam volume ka breakout aksar <b>fake</b> nikalta hai.') +
        box('Fake breakout (bull trap)', 'Price resistance ke upar jata hai, log kharidte hain, phir wapas neeche girta hai aur kharidne wale phans jate hain.<br><b>Bachav:</b> candle ke <b>band hone</b> ka intezar, volume check, aur stop-loss breakout level ke neeche.') +
        box('Checklist', '1. Resistance/support clear tha?<br>2. Breakout candle <b>level ke upar band</b> hui?<br>3. Volume zyada tha?<br>4. Stop-loss kahan? Risk:Reward?', 'ok');
    }, q: ['Kam volume ka breakout aksar kaisa hota hai?', ['Fake / kamzor', 'Hamesha sahi', 'Tax free', 'Guaranteed'], 0, 'Volume ke bina breakout me bheed ka support nahi hota.'] },
    { lv: 2, id: 'a4', ic: '📐', t: 'MACD aur Bollinger (intro)', m: 4, h: function () {
      return box('MACD', 'Do moving average (tez aur dheemi) ka <b>antar</b>. Jab MACD line apni signal line ko neeche se upar kaatti hai to momentum badhne ka ishara, upar se neeche kaatti hai to kamzor hone ka. Ye sirf momentum batata hai.') +
        box('Bollinger Bands', svgBox(poly('10,80 60,70 110,60 160,66 210,50 280,40', '#93c5fd') + poly('10,55 60,45 110,32 160,40 210,24 280,14', '#6b7280', 'stroke-dasharray="4 3"') + poly('10,105 60,95 110,88 160,92 210,76 280,66', '#6b7280', 'stroke-dasharray="4 3"') + lbl(8, 14, 'Upper band', '#9ca3af') + lbl(8, 122, 'Lower band', '#9ca3af')) + '<div style="margin-top:6px">Moving average ke upar-neeche ek "pipe". Bands <b>sankari</b> ho to volatility kam, bands <b>fail</b> ho to zyada. Band chhoona akele khareedne/bechne ka signal nahi hai.</div>') +
        box('Jaal', 'Bahut saare indicators ek saath lagana <b>confusion</b> badhata hai. 1-2 simple cheezein (trend + support/resistance + volume) kaafi hoti hain.', 'warn');
    }, q: ['Bollinger Bands kya batate hain?', ['Volatility', 'Company ka profit', 'Broker ki fees', 'Tax'], 0, 'Bands price ke upar-neeche hone (volatility) ka andaza dete hain.'] },
    { lv: 2, id: 'a5', ic: '📚', t: 'Fundamentals (thoda gehra)', m: 5, h: function () {
      return box('Quality ke numbers', '<b>ROE:</b> shareholders ke paise par kitna profit. Zyada, aur lagatar = acchi company.<br><b>ROCE:</b> poore lagaye paise par return.<br><b>Debt/Equity:</b> karz vs apna paisa. Kam acchi.<br><b>Promoter holding:</b> maalik ka hissa. Bahut gir raha ho to dhyan do.<br><b>Revenue/Profit growth:</b> kai saalon ki.') +
        box('Valuation', 'Acchi company bhi <b>bahut mehngi</b> kharidne par nuksan de sakti hai. P/E ko <b>usi sector ki companies</b> aur company ke apne purane P/E se compare karo.') +
        box('Moat', 'Aisi taakat jo competition se bachaye: brand, sasti lagat, network, licence. Strong moat wali company lambe time me tik pati hai.') +
        box('Yaad rakho', 'Fundamentals <b>lambe time</b> ke liye zyada kaam aate hain, rozana trade ke liye kam. Results (quarterly) aur khabar par bhi nazar rakho.', 'warn');
    }, q: ['Debt/Equity kam hone ka matlab?', ['Karz kam, risk kam', 'Karz zyada', 'Profit zero', 'Volume zyada'], 0, 'Kam D/E matlab company karz par kam nirbhar hai.'] },
    { lv: 2, id: 'a6', ic: '🌍', t: 'Market ko kaun hilata hai?', m: 4, h: function () {
      return box('Bade khilari', '<b>FII/FPI:</b> videshi bade nivesh. <b>DII:</b> India ke fund/bima companies. <b>Retail:</b> hum jaise chhote log. Bade khilari jab bahut kharidte-bechte hain to market par asar padta hai.') +
        box('Economy ki chaabi', '<b>RBI repo rate:</b> byaaj dar. Badhne par loan mehnge hote hain, market par dabav aa sakta hai. <b>Inflation (mehengai)</b>, <b>GDP growth</b>, <b>Budget</b>, <b>global market</b> aur <b>crude oil/dollar</b> bhi asar daalte hain.') +
        box('Company ki khabar', 'Quarterly results, naye order, management badlav, SEBI/court ki khabar. Results ke ek din me stock bahut ghoom sakta hai (gap), isliye <b>result se pehle bada risk mat lo</b>.', 'warn') +
        box('Sach', 'Khabar aane tak aksar price me asar aa chuka hota hai. Khabar par <b>bhaagna</b> nuksan karta hai. Plan par chalo.');
    }, q: ['Results ke time stock ke liye?', ['Bada gap ho sakta hai, risk samjho', 'Kuch nahi hota', 'Guaranteed profit', 'Market band'], 0, 'Results par price tez upar/neeche gap ho sakta hai.'] },
    { lv: 2, id: 'a7', ic: '📜', t: 'Futures & Options (samajh ke liye)', m: 5, h: function () {
      return box('⚠️ Seedhi baat', 'F&amp;O <b>bahut risky</b> hai. SEBI ke study me zyada-tar individual traders F&amp;O me nuksan uthate hain. Ye lesson <b>sirf samajhne</b> ke liye hai, shuru karne ke liye nahi.', 'warn') +
        box('Future', 'Aage ki tareekh ka <b>contract</b> ek tay price par. Leverage hota hai, isliye kamai aur nuksan <b>dono bade</b>. Ek <b>lot</b> (fix quantity) me hi lena padta hai.') +
        box('Option', '<b>Call:</b> price badhne par faayda. <b>Put:</b> price girne par faayda. Khareedne wale ko <b>premium</b> dena padta hai.<br>• Option khareedne wale ka max nuksan = premium.<br>• Bechne wale ka nuksan <b>bahut bada</b> ho sakta hai.') +
        box('Time decay', 'Option ka premium <b>roz ghatta</b> hai jaise barf pighalti hai, expiry tak. Isliye sirf sahi direction kaafi nahi, <b>sahi time</b> bhi chahiye.') +
        box('Beginner ke liye', 'Pehle cash market, simple index fund, aur kai saal ka anubhav. Phir bhi F&amp;O me bahut chhote paise se.', 'ok');
    }, q: ['Option ka premium expiry ki taraf?', ['Ghatta jata hai (time decay)', 'Hamesha badhta hai', 'Fix rehta hai', 'Zero kabhi nahi'], 0, 'Time decay se option ki keemat samay ke saath ghatti hai.'] },
    { lv: 2, id: 'a8', ic: '🧮', t: 'Expectancy aur Drawdown', m: 5, h: function () {
      return box('Sirf win rate se kuch nahi hota', 'Agar 40% trade jeete par har jeet = ₹300, har haar = ₹100:<br>Expectancy = 0.4×300 − 0.6×100 = <b>+₹60 per trade</b> (positive).<br>Aur agar 70% jeete par jeet ₹100, haar ₹300: 0.7×100 − 0.3×300 = <b>−₹20</b> (negative!).<br><b>Formula: (Win% × avg win) − (Loss% × avg loss)</b>') +
        box('Drawdown (peak se girawat)', '<div class="kv"><span>10% nuksan</span><span>wapas: 11.1% chahiye</span></div><div class="kv"><span>20%</span><span>25%</span></div><div class="kv"><span>30%</span><span>42.9%</span></div><div class="kv"><span>50%</span><span>100%</span></div><div class="kv"><span>70%</span><span>233%</span></div>Isliye <b>bade drawdown se bachna</b> pehli priority.') +
        box('Seekh', 'Pehle <b>1:2 R:R</b> aur chhote risk par chalo. <b>Tools</b> me expectancy calculator hai.', 'ok');
    }, q: ['Expectancy ka formula?', ['(Win% × avg win) − (Loss% × avg loss)', 'Sirf win rate', 'Profit ÷ tax', 'Volume × price'], 0, 'Expectancy = ek trade se average kitna milta hai.'] },
    { lv: 2, id: 'a9', ic: '🥧', t: 'Portfolio aur allocation', m: 4, h: function () {
      return box('Allocation', 'Paise ko kai hisson me baanto: <b>safe</b> (FD, emergency fund), <b>growth</b> (index fund, shares), <b>defence</b> (gold). Kitna kahan, ye tumhari umar, goal aur risk jhelne ki kshamta par nirbhar hai.') +
        box('Emergency fund pehle', 'Kam se kam kuch mahine ka kharcha alag rakho jo kabhi market me nahi jata. Tabhi market girne par daro nahi.') +
        box('Rebalancing', 'Saal me 1-2 baar dekho ki kahin ek hissa bahut bada to nahi ho gaya. Wapas apne tay anupat par laao.') +
        box('Diversification ki limit', 'Zyada stocks ek jaise (sab IT, sab bank) = diversification nahi. Alag sector aur alag asset (shares, gold, debt) chuno.', 'warn') +
        box('Yaad', 'Ye general shiksha hai. Apne case ke liye SEBI registered advisor se baat karo.');
    }, q: ['Emergency fund kahan rehna chahiye?', ['Market se bahar, safe', 'F&O me', 'Ek hi stock me', 'Crypto me'], 0, 'Emergency fund safe jagah rakha jata hai, market risk me nahi.'] },
    { lv: 2, id: 'a10', ic: '🧠', t: 'Dimaag ki galtiyan (biases)', m: 4, h: function () {
      return box('Pehchano', '<b>Confirmation bias:</b> sirf wahi dekhna jo apni soch ko sahi bataye.<br><b>Anchoring:</b> kharid price par atak jana ("jab tak ₹100 na aaye nahi bechunga").<br><b>Loss aversion:</b> loss ko turant lena nahi chahte, haare trade ko pakde rehte hain.<br><b>Recency bias:</b> pichhle 2 trade jeet gaye to sochna ki ab hamesha jeetenge.<br><b>Overconfidence:</b> 2-3 jeet ke baad bada quantity.<br><b>Herd:</b> bheed ke peeche bhaagna.') +
        box('Kaise bache', '• Trade se pehle likho ki galat hone par kya karoge.<br>• Stop-loss <b>hatana/khiskana</b> mat.<br>• Jeetne ke baad bhi size same rakho.<br>• Journal me emotion likho.', 'ok');
    }, q: ['"Jab tak kharid price wapas na aaye nahi bechunga" kaunsa bias?', ['Anchoring / loss aversion', 'Dividend bias', 'Volume bias', 'Tax bias'], 0, 'Kharid price par atakna anchoring aur loss se bachna loss aversion hai.'] },
    { lv: 2, id: 'a11', ic: '🔬', t: 'Process: backtest aur review', m: 4, h: function () {
      return box('Weekly review', 'Har hafte journal dekho: kitne trade, win rate, average R, plan follow kiya kitni baar? <b>Sabse badi galti ek line me likho</b>, agle hafte sirf usi par kaam.') +
        box('Backtest (paper)', 'Apne rule ko <b>purane charts par</b> check karo: agar ye rule pichhle 30-50 baar laga hota to kya hota? Isse bina paise lagaye rule ki jaanch hoti hai.') +
        box('Over-fitting se bacho', 'Rule ko purane data me "perfect" banane ke liye bahut tweak mat karo. Simple rule aksar aage bhi kaam karte hain.', 'warn') +
        box('Metrics', '<b>Win rate</b>, <b>avg win / avg loss</b>, <b>max drawdown</b>, <b>expectancy</b>. Sirf profit nahi, process dekho.');
    }, q: ['Backtest kyun?', ['Bina paise rule ki jaanch', 'Tax bachane', 'Broker badalne', 'Tips lene'], 0, 'Backtest purane data par rule ki jaanch ka tareeka hai.'] },
    { lv: 2, id: 'a12', ic: '🗺️', t: 'Aage ka roadmap (6 mahine)', m: 3, h: function () {
      return box('Mahine 1-2', '7 Din course + saare lessons dobara. Roz Practice simulator, journal me likho.') +
        box('Mahine 3-4', 'Scenario trainer me 80%+ score. Ek-do sector ki 3-3 companies ke results padho (sirf seekhne ke liye).') +
        box('Mahine 5-6', 'Bahut chhote ya bina asli paise ke apne rules ka paper-trade (50 trades) aur review.') +
        box('Free seekhne ke jariye', 'Zerodha Varsity (free modules), NSE Academy ke free content, SEBI Investor website (investor.sebi.gov.in). Official aur samjhne me aasan.', 'ok') +
        box('Sabse badi baat', 'Tumhari NEET/AFMC ki taiyari pehle. Market kahin nahi ja raha. Doctor banne ke baad bhi ye sab kaam aayega.', 'warn');
    }, q: ['Seekhne ka sabse bharosemand tareeka?', ['Official free resources + practice', 'Telegram tips', '"Guaranteed" course', 'Dost ki salah'], 0, 'Official aur free resources (SEBI, NSE, Varsity) bharosemand hain.'] }
  ];
  ADV.forEach(function (a) { LESSONS.push(a); });
  // ---------- scenario trainer
  function mkc(cl) { var o = []; cl.forEach(function (c, i) { var op = i ? cl[i - 1] : c - 2, hi = Math.max(op, c) + 2 + (i * 7 % 3), lo = Math.min(op, c) - 2 - (i * 5 % 3); o.push([op, hi, lo, c]); }); return o; }
  function scChart(cl, lines) {
    var c = mkc(cl), w = 300, h = 150, n = c.length, bw = w / n, mx = Math.max.apply(null, c.map(function (k) { return k[1]; })) + 6, mn = Math.min.apply(null, c.map(function (k) { return k[2]; })) - 6, Y = function (v) { return h - 6 - (v - mn) / (mx - mn) * (h - 12); }, o = '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" style="background:#050b16;border-radius:12px;max-width:420px">';
    (lines || []).forEach(function (L) { o += '<line x1="0" x2="' + w + '" y1="' + Y(L[0]) + '" y2="' + Y(L[0]) + '" stroke="' + L[2] + '" stroke-dasharray="5 4"/><text x="4" y="' + (Y(L[0]) - 3) + '" fill="' + L[2] + '" font-size="9">' + L[1] + '</text>'; });
    c.forEach(function (k, i) { var up = k[3] >= k[0], col = up ? '#22c55e' : '#ef4444', cx = i * bw + bw / 2; o += '<line x1="' + cx + '" x2="' + cx + '" y1="' + Y(k[1]) + '" y2="' + Y(k[2]) + '" stroke="' + col + '"/><rect x="' + (cx - bw * .3) + '" y="' + Y(Math.max(k[0], k[3])) + '" width="' + bw * .6 + '" height="' + Math.max(1.5, Math.abs(Y(k[0]) - Y(k[3]))) + '" fill="' + col + '"/>'; });
    return o + '</svg>';
  }
  var SC = [
    { t: 'Uptrend me pullback', cl: [30, 34, 38, 43, 48, 52, 58, 63, 70, 66, 62, 58, 56, 57], ln: [[56, 'Support', '#4ade80']], d: 'Trend upar hai (HH-HL). Price pichhle support ke paas wapas aaya hai aur green candle bani hai.', o: ['Support ke paas buy, SL support ke neeche', 'Turant short karo', 'Bina SL ke buy', 'Kuch mat socho, bas bhago'], a: 0, w: 'Uptrend me support par pullback ek classic setup hai. Stop-loss support ke neeche rakhna chahiye.' },
    { t: 'Resistance par rukawat', cl: [40, 48, 56, 64, 70, 74, 70, 64, 70, 74, 71, 66, 72, 74], ln: [[75, 'Resistance', '#f87171']], d: 'Price teesri baar usi upar ke level ke paas aaya hai.', o: ['Resistance par bina soche buy', 'Breakout ka intezar (candle upar band + volume)', 'Leverage lekar bada buy', 'Stop-loss hata do'], a: 1, w: 'Resistance par jaldbaazi nuksan de sakti hai. Breakout confirm hone ka intezar behtar plan hai.' },
    { t: 'Volume ke saath breakout', cl: [50, 53, 51, 54, 52, 55, 53, 56, 54, 57, 62, 68], ln: [[57, 'Resistance (ab toota)', '#fde68a']], d: 'Price lambi range ke upar nikla, breakout candle ke saath volume average se 2x tha.', o: ['Chhota quantity buy, SL breakout level ke neeche', 'Bada quantity, SL nahi', 'Short karo', 'Kal ka intezar bina plan ke'], a: 0, w: 'Volume wala confirmed breakout me chhoti position aur level ke neeche SL sahi risk management hai.' },
    { t: 'Downtrend me chhota bounce', cl: [80, 74, 70, 64, 60, 55, 50, 53, 51, 48, 44, 41, 44, 45], ln: [], d: 'Lower High aur Lower Low bante ja rahe hain. Abhi ek chhoti si green candle aayi.', o: ['Ye bounce hai, trend neeche. Kharidne se bacho', 'Turant bada buy, "bahut gir gaya"', 'Average down karte jao', 'Dost se tip lo'], a: 0, w: 'Downtrend me chhote bounce aksar trap hote hain. "Sasta ho gaya" soch kar kharidna khatarnak hai.' },
    { t: 'Sideways range', cl: [50, 56, 62, 56, 50, 56, 62, 57, 50, 55, 61, 56, 51, 54], ln: [[62, 'Resistance', '#f87171'], [50, 'Support', '#4ade80']], d: 'Price kai baar 50 aur 62 ke beech ghoom raha hai.', o: ['Range ke kinare chhota trade, SL range ke bahar, ya wait', 'Beech me bada buy', 'Breakout se pehle full leverage', 'Sab chhod do aur dobara kabhi na dekho'], a: 0, w: 'Range me kinaron par risk kam aur R:R acha hota hai, ya breakout ka intezar kar sakte ho.' },
    { t: 'RSI 82, trend strong', cl: [40, 44, 49, 54, 59, 65, 70, 76, 81, 86, 91, 95], ln: [], d: 'Price 12 candle se lagatar badh raha hai, RSI 82 hai.', o: ['RSI > 70 hai, turant short', 'RSI akela signal nahi. Trend strong hai, SL trail karo / wait for reversal confirmation', 'Aur bada buy kyunki sab khareed rahe hain', 'RSI ignore, SL hata do'], a: 1, w: 'Strong trend me RSI lamba overbought reh sakta hai. Sirf RSI par short karna jaldbaazi hai; reversal confirmation dekho.' },
    { t: 'Kal results hain', cl: [60, 62, 61, 64, 63, 66, 65, 70, 72, 74], ln: [], d: 'Stock 3 din se upar hai. Kal quarterly results aane wale hain.', o: ['Poore paise lagao, results acche honge', 'Result se pehle bada risk mat lo: wait ya bahut chhota size', 'Udhaar (leverage) lekar bada buy', 'Telegram tip follow'], a: 1, w: 'Results par gap aa sakta hai, stop-loss bhi kaam nahi karta jab price gap kar jaye. Risk kam rakho.' },
    { t: '3 loss ke baad', cl: [70, 66, 69, 63, 67, 60, 64, 58], ln: [], d: 'Aaj 3 trade me nuksan hua. Mann kar raha hai ab double quantity se "wapas" kamane ka.', o: ['Double quantity, jaldi recover', 'Aaj ka kaam band, break lo, journal likho', 'SL hata ke hold', 'Naya stock, naya leverage'], a: 1, w: 'Revenge trading sabse tez raasta hai bada nuksan ka. Daily loss limit hit ho to din band.' },
    { t: 'Risk check (calculation)', cl: [200, 202, 201, 203, 202, 204], ln: [], d: 'Capital ₹50,000, risk 1%. Entry ₹200, SL ₹190. Tum 100 shares lena chahte ho. Kya sahi hai?', o: ['100 shares theek hain', 'Risk ₹1,000 (2%) hai. 1% ke liye 50 shares', '500 shares', 'SL hata do'], a: 1, w: '1% = ₹500. SL se doori ₹10 → 500 ÷ 10 = 50 shares. 100 shares me risk ₹1,000 (2%) ho jata.' },
    { t: 'Double top', cl: [40, 52, 64, 74, 66, 58, 66, 74, 68, 60, 54, 48], ln: [[74, 'Top 1 & 2', '#f87171'], [58, 'Neckline', '#fde68a']], d: 'Price do baar 74 se gira aur ab neckline (58) ke neeche band hua.', o: ['Upar ke level par buy', 'Girawat ka ishara: kharidne se bacho (ya short, SL top ke upar)', 'Average up', 'Kuch nahi hota'], a: 1, w: 'Neckline ka toot-na double top ko confirm karta hai. Stop-loss pattern ke top ke upar rakho.' }
  ];
  var scs = { order: null, i: 0, s: 0, ans: -1, done: false };
  function scInit() { var a = SC.map(function (_, i) { return i; }); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } scs = { order: a, i: 0, s: 0, ans: -1, done: false }; }
  function scenView() {
    if (!scs.order) scInit();
    if (scs.done) { var best = 0; try { best = Math.max(+localStorage.getItem('sp_trade_sc_best') || 0, scs.s); localStorage.setItem('sp_trade_sc_best', best); } catch (e) {} return box('🎯 Scenario score', '<div style="text-align:center"><b style="font-size:30px">' + scs.s + ' / ' + SC.length + '</b><br>Best: ' + best + '<br>' + (scs.s >= 8 ? 'Zabardast! Tumhari decision-making acchi hai. 🔥' : scs.s >= 5 ? 'Acha. Level 2 lessons dobara dekho.' : 'Abhi practice chahiye. Lessons aur Risk dobara padho.') + '<div style="margin-top:12px"><button class="bt" id="sc-again">Dobara khelo</button></div></div>', 'ok'); }
    var s = SC[scs.order[scs.i]];
    return box('🎯 Aaj ka scenario ' + (scs.i + 1) + '/' + SC.length, '<b style="color:#fde68a">' + s.t + '</b><div style="margin:8px 0">' + scChart(s.cl, s.ln) + '</div><div style="margin-bottom:8px">' + s.d + '</div><b>Tum kya karoge?</b>' + s.o.map(function (o, k) { var c = scs.ans < 0 ? '' : k === s.a ? ' y' : k === scs.ans ? ' n' : ''; return '<button class="qo' + c + '" data-sc="' + k + '">' + esc(o) + '</button>'; }).join('') + (scs.ans >= 0 ? '<div style="margin-top:8px">' + (scs.ans === s.a ? '✅ Sahi! ' : '❌ ') + esc(s.w) + '</div><div style="margin-top:10px"><button class="bt" id="sc-next">' + (scs.i + 1 >= SC.length ? 'Result' : 'Agla →') + '</button></div>' : '') + '<div style="font-size:11px;opacity:.6;margin-top:8px">Ye sikhane ke liye banaye gaye example hain, asli market ka guarantee nahi.</div>');
  }
  function bindScen() {
    var g = function (i) { return document.getElementById(i); };
    Array.prototype.forEach.call(ov.querySelectorAll('[data-sc]'), function (b) { b.onclick = function () { if (scs.ans >= 0) return; scs.ans = +b.dataset.sc; if (scs.ans === SC[scs.order[scs.i]].a) scs.s++; draw(); }; });
    if (g('sc-next')) g('sc-next').onclick = function () { scs.i++; scs.ans = -1; if (scs.i >= SC.length) scs.done = true; draw(); ov.scrollTop = 0; };
    if (g('sc-again')) g('sc-again').onclick = function () { scInit(); draw(); ov.scrollTop = 0; };
  }
  var curL = null, lAns = -1;
  function lessonsView() {
    var p = prog(), done = LESSONS.filter(function (l) { return p[l.id]; }).length;
    var o = box('', '<div style="text-align:center"><b style="font-size:18px;color:#fcd34d">Zero se Hero 🚀 (Level 1 + Level 2)</b><div style="margin:4px 0 8px;font-size:14px">' + LESSONS.length + ' chhote lessons. Har lesson ke baad ek sawal.</div><div style="height:10px;border-radius:6px;background:#ffffff22;overflow:hidden"><i style="display:block;height:100%;width:' + Math.round(done * 100 / LESSONS.length) + '%;background:linear-gradient(90deg,#22c55e,#fcd34d)"></i></div><div style="font-size:13px;margin-top:4px">' + done + ' / ' + LESSONS.length + ' poore</div></div>', 'ok') +
      box('', '⚠️ <b>Sirf shiksha ke liye.</b> Investment advice nahi. NEET ki padhai pehle, aur jo paisa khone se dikkat ho wo kabhi mat lagao.', 'warn');
    LESSONS.forEach(function (l, i) { if (l.lv === 2 && !LESSONS[i - 1].lv) o += '<div style="margin:18px 0 4px;padding:10px 12px;border-radius:12px;background:linear-gradient(90deg,#7c3aed55,#0000);font-weight:900;color:#c4b5fd">🚀 Level 2: Advanced (bade knowledge ke liye)</div>'; o += '<button class="lc" data-l="' + l.id + '"><span style="font-size:26px">' + l.ic + '</span><span style="flex:1;text-align:left"><b>' + (i + 1) + '. ' + l.t + '</b><br><small style="opacity:.7">' + l.m + ' min</small></span><span>' + (p[l.id] ? '✅' : '▶') + '</span></button>'; });
    return o;
  }
  function lessonView() {
    var l = LESSONS.filter(function (x) { return x.id === curL; })[0], i = LESSONS.indexOf(l), q = l.q, p = prog();
    return '<button class="bt o" id="l-list" style="margin:6px 0">← Saare lessons</button><h2 style="margin:6px 0;font-size:20px;color:#fcd34d">' + l.ic + ' ' + (i + 1) + '. ' + l.t + '</h2>' + l.h() +
      '<div class="cd"><h2>✅ Samjhe? Ek sawal</h2><div style="margin-bottom:6px">' + q[0] + '</div>' + q[1].map(function (o, k) { var c = lAns < 0 ? '' : k === q[2] ? ' y' : k === lAns ? ' n' : ''; return '<button class="qo' + c + '" data-o="' + k + '">' + o + '</button>'; }).join('') + (lAns >= 0 ? '<div style="margin-top:8px">' + (lAns === q[2] ? '🎉 Sahi! ' : '❌ Galat. ') + q[3] + '</div>' : '') +
      (lAns >= 0 || p[l.id] ? '<div class="row" style="margin-top:10px">' + (i + 1 < LESSONS.length ? '<button class="bt" id="l-next">Agla lesson →</button>' : '<button class="bt" id="l-list2">Practice karo →</button>') + '</div>' : '') + '</div>';
  }
  function bindLessons() {
    Array.prototype.forEach.call(ov.querySelectorAll('.lc'), function (b) { b.onclick = function () { curL = b.dataset.l; lAns = -1; draw(); ov.scrollTop = 0; }; });
    var g = function (x) { return document.getElementById(x); };
    if (g('l-list')) g('l-list').onclick = function () { curL = null; draw(); ov.scrollTop = 0; };
    Array.prototype.forEach.call(ov.querySelectorAll('.qo'), function (b) {
      if (sec !== 'learn') return;
      b.onclick = function () { if (lAns >= 0) return; var l = LESSONS.filter(function (x) { return x.id === curL; })[0]; lAns = +b.dataset.o; if (lAns === l.q[2]) setDone(l.id); draw(); };
    });
    if (g('l-next')) g('l-next').onclick = function () { var i = LESSONS.map(function (x) { return x.id; }).indexOf(curL); curL = LESSONS[i + 1].id; lAns = -1; draw(); ov.scrollTop = 0; };
    if (g('l-list2')) g('l-list2').onclick = function () { sec = 'sim'; curL = null; draw(); ov.scrollTop = 0; };
  }
  function candleSvg(up) {
    var c = up ? '#22c55e' : '#ef4444', o = up ? 150 : 70, cl = up ? 70 : 150;
    return '<svg viewBox="0 0 120 200" width="100" height="150"><line x1="60" y1="20" x2="60" y2="185" stroke="' + c + '" stroke-width="3"/><rect x="38" y="' + Math.min(o, cl) + '" width="44" height="80" fill="' + c + '" rx="3"/>' +
      '<text x="90" y="30" fill="#fff" font-size="11">High</text><text x="90" y="188" fill="#fff" font-size="11">Low</text><text x="0" y="' + (o + 4) + '" fill="#fde68a" font-size="11">Open</text><text x="0" y="' + (cl + 4) + '" fill="#fde68a" font-size="11">Close</text></svg>';
  }
  // ---------- tools
  function toolsView() {
    return box('🧮 Position size calculator', '<div class="row"><label>Capital (₹)<input id="ps-c" type="number" value="10000"></label><label>Risk %<input id="ps-r" type="number" step="0.5" value="1"></label></div><div class="row" style="margin-top:8px"><label>Entry ₹<input id="ps-e" type="number" step="0.05" value="50"></label><label>Stop-loss ₹<input id="ps-s" type="number" step="0.05" value="48"></label></div><div id="ps-o" style="margin-top:10px"></div>') +
      box('🌱 SIP / compounding calculator', '<div class="row"><label>Mahine ka SIP (₹)<input id="sp-m" type="number" value="1000"></label><label>Saal<input id="sp-y" type="number" value="10"></label></div><div class="row" style="margin-top:8px"><label>Maanya return % (saal)<input id="sp-r" type="number" step="0.5" value="10"></label></div><div id="sp-o" style="margin-top:10px"></div><small style="opacity:.7">Return sirf maan kar diya example hai, asli return alag ho sakta hai, nuksan bhi.</small>') +
      box('✅ Trade se pehle checklist', '<label class="ck"><input type="checkbox"> Mera plan likha hai (kya, kyun)?</label><label class="ck"><input type="checkbox"> Entry, stop-loss, target tay hain?</label><label class="ck"><input type="checkbox"> Risk:Reward kam se kam 1:2?</label><label class="ck"><input type="checkbox"> Risk capital ka 1-2% se kam?</label><label class="ck"><input type="checkbox"> Ye udhaar ya padhai ka paisa nahi?</label><label class="ck"><input type="checkbox"> Mai shaant hu (FOMO/gussa nahi)?</label><div id="ck-o" style="margin-top:8px;font-weight:700"></div>') +
      box('📓 Trade Journal', journalHtml()) +
      box('📈 Expectancy calculator', '<div class="row"><label>Win rate %<input id="ex-w" type="number" value="45"></label><label>Avg win ₹<input id="ex-a" type="number" value="300"></label><label>Avg loss ₹<input id="ex-l" type="number" value="150"></label></div><div id="ex-o" style="margin-top:10px"></div>') +
      box('📉 Drawdown recovery', '<div class="row"><label>Kitna % girawat<input id="dd-p" type="number" value="30"></label></div><div id="dd-o" style="margin-top:10px"></div>') +
      box('⚖️ Risk : Reward', '<div class="row"><label>Entry ₹<input id="rr-e" type="number" step="0.05" value="100"></label><label>SL ₹<input id="rr-s" type="number" step="0.05" value="97"></label><label>Target ₹<input id="rr-t" type="number" step="0.05" value="106"></label></div><div id="rr-o" style="margin-top:10px"></div>');
  }
  var JK = 'sp_trade_journal_v1';
  function jload() { try { return JSON.parse(localStorage.getItem(JK)) || []; } catch (e) { return []; } }
  function jsave(a) { try { localStorage.setItem(JK, JSON.stringify(a)); } catch (e) {} }
  function journalHtml() {
    var a = jload(), tot = a.reduce(function (t, x) { return t + x.pl; }, 0);
    return '<div class="row"><label>Stock / naam<input id="j-n" type="text" placeholder="jaise NIFTY"></label><label>P&amp;L ₹ (+/-)<input id="j-p" type="number" placeholder="-100 ya 250"></label></div><label style="display:block;margin-top:8px">Maine kya seekha / kaisa laga?<input id="j-t" type="text" placeholder="plan follow kiya? FOMO tha?"></label><button class="bt" id="j-add" style="margin-top:8px">Save karo</button>' +
      '<div style="margin-top:10px"><b>Total: <span class="' + (tot >= 0 ? 'up' : 'dn') + '">' + (tot >= 0 ? '+' : '') + inrf(tot) + '</span></b> · ' + a.length + ' entries</div>' +
      a.slice(0, 6).map(function (x, i) { return '<div class="kv"><span>' + esc(x.n || '-') + ' <small style="opacity:.7">' + esc(x.t || '') + '</small></span><b class="' + (x.pl >= 0 ? 'up' : 'dn') + '">' + (x.pl >= 0 ? '+' : '') + inrf(x.pl) + ' <a href="#" data-jd="' + i + '" style="color:#f87171;text-decoration:none">✕</a></b></div>'; }).join('');
  }
  function bindTools() {
    var gg = function (i) { return document.getElementById(i); };
    gg('j-add').onclick = function () { var p = parseFloat(gg('j-p').value); if (isNaN(p)) { gg('j-p').focus(); return; } var a = jload(); a.unshift({ n: gg('j-n').value.trim(), pl: p, t: gg('j-t').value.trim(), at: Date.now() }); jsave(a); draw(); };
    Array.prototype.forEach.call(ov.querySelectorAll('[data-jd]'), function (el) { el.onclick = function (e) { e.preventDefault(); var a = jload(); a.splice(+el.dataset.jd, 1); jsave(a); draw(); }; });
    var cks = ov.querySelectorAll('.ck input'), co = gg('ck-o');
    function ckU() { var n = Array.prototype.filter.call(cks, function (c) { return c.checked; }).length; co.innerHTML = n === cks.length ? '<span class="up">✅ Sab theek. Plan ke hisaab se chalo.</span>' : '<span class="dn">' + n + ' / ' + cks.length + ' poore. Baaki hone tak trade mat lo.</span>'; }
    Array.prototype.forEach.call(cks, function (c) { c.onchange = ckU; }); ckU();
    var $ = function (i) { return +document.getElementById(i).value || 0; }, set = function (i, h) { document.getElementById(i).innerHTML = h; };
    function ps() { var c = $('ps-c'), r = $('ps-r'), e = $('ps-e'), s = $('ps-s'), risk = c * r / 100, d = Math.abs(e - s); if (!d) return set('ps-o', 'Entry aur SL alag rakho.'); var q = Math.floor(risk / d); set('ps-o', '<div class="kv"><span>Max loss (risk)</span><b>' + inrf(risk) + '</b></div><div class="kv"><span>Quantity</span><b class="up">' + q + ' shares</b></div><div class="kv"><span>Poori position</span><b>' + inrf(q * e) + '</b></div>' + (q * e > c ? '<div class="dn" style="margin-top:6px">⚠️ Position capital se badi hai, leverage lagega. Chhota rakho.</div>' : '')); }
    function sp() { var m = $('sp-m'), y = $('sp-y'), r = $('sp-r') / 100 / 12, n = y * 12, fv = r ? m * ((Math.pow(1 + r, n) - 1) / r) * (1 + r) : m * n, inv = m * n; set('sp-o', '<div class="kv"><span>Tumne lagaya</span><b>' + inrf(inv) + '</b></div><div class="kv"><span>Maanya value</span><b class="up">' + inrf(fv) + '</b></div><div class="kv"><span>Maanya fayda</span><b>' + inrf(fv - inv) + '</b></div><div style="height:12px;border-radius:6px;background:#ffffff22;margin-top:8px;overflow:hidden"><i style="display:block;height:100%;width:' + Math.min(100, inv / fv * 100) + '%;background:#fbbf24"></i></div><small>Peela hissa = tumhara paisa, baaki = maanya growth.</small>'); }
    function ex() { var w = $('ex-w') / 100, a = $('ex-a'), l = $('ex-l'), e = w * a - (1 - w) * l; set('ex-o', '<div class="kv"><span>Expectancy / trade</span><b class="' + (e >= 0 ? 'up' : 'dn') + '">' + (e >= 0 ? '+' : '') + inrf(e) + '</b></div><div class="kv"><span>100 trade me</span><b>' + (e >= 0 ? '+' : '') + inrf(e * 100) + '</b></div><div>' + (e > 0 ? '✅ Positive: system lambe time me kaam kar sakta hai (agar rule follow ho).' : '⚠️ Negative: is system me lambe time me nuksan hoga. Win rate ya R:R badlo.') + '</div>'); }
    function dd() { var p = Math.min(99, $('dd-p')), need = p / (100 - p) * 100; set('dd-o', '<div class="kv"><span>Wapas pahunchne ko chahiye</span><b class="dn">' + need.toFixed(1) + '%</b></div><small>Isliye nuksan chhota rakho.</small>'); }
    function rr() { var e = $('rr-e'), s = $('rr-s'), t = $('rr-t'), risk = Math.abs(e - s), rw = Math.abs(t - e); if (!risk) return set('rr-o', 'SL alag rakho.'); var x = rw / risk; set('rr-o', '<div class="kv"><span>Risk : Reward</span><b class="' + (x >= 2 ? 'up' : 'dn') + '">1 : ' + x.toFixed(2) + '</b></div><div>' + (x >= 2 ? '✅ Accha setup (1:2 ya behtar).' : '⚠️ Reward kam hai. Kam se kam 1:2 dhundo.') + '</div>'); }
    [['ps-c', 'ps-r', 'ps-e', 'ps-s'], ['sp-m', 'sp-y', 'sp-r'], ['rr-e', 'rr-s', 'rr-t'], ['ex-w', 'ex-a', 'ex-l'], ['dd-p']].forEach(function (ids, k) { ids.forEach(function (i) { document.getElementById(i).oninput = [ps, sp, rr, ex, dd][k]; }); }); ps(); sp(); rr(); ex(); dd();
  }
  var WORDS = [['Bull / Bullish', 'Market upar jaane ki ummeed. Bull apne sing upar ki taraf maarta hai.'], ['Bear / Bearish', 'Market girne ki ummeed. Bear paaw neeche marta hai.'], ['Nifty 50', 'India ki top 50 badi companies ka index. "Market kitna chala" ka thermometer.'], ['Sensex', 'BSE ki top 30 companies ka index.'], ['Demat account', 'Shares rakhne ka digital locker.'], ['Broker', 'Wo app/company jis se tum kharidte-bechte ho (Zerodha, Groww, Upstox...).'], ['Intraday', 'Usi din kharid kar usi din bech dena.'], ['Delivery', 'Share kharid kar kai din/saal rakhna.'], ['Long / Short', 'Long = sasta lo, mehnga becho. Short = mehnga becho, sasta kharido (girne par kamai).'], ['Stop-loss (SL)', 'Pehle se tay kiya hua level jahan tum nuksan kaat kar nikal jate ho. Sabse zaroori tool.'], ['Target', 'Wo price jahan tum profit book karoge.'], ['Risk : Reward', 'Kitna khone ko taiyar vs kitna kamane ka plan. 1:2 matlab ₹1 risk par ₹2 ka target.'], ['Leverage / Margin', 'Broker se udhaar jaisa taaki bada trade le sako. Kamai bhi, nuksan bhi kai guna. Beginner ke liye khatarnak.'], ['F&O (Futures, Options)', 'Derivatives. Sabse zyada log yahin paisa gawate hain. Shuru me door raho.'], ['P&L', 'Profit and Loss, yaani kamai ya nuksan.'], ['Volatility', 'Price kitna tezi se upar-neeche hota hai.'], ['IPO', 'Company pehli baar shares public ko bechti hai.'], ['SIP', 'Har mahine fix chhoti rakam mutual fund me lagana.'], ['Mutual Fund / Index Fund', 'Bahut logon ka paisa ek jagah, expert ya index follow karta hai. Beginners ke liye sabse safe rasta.'], ['Circuit', 'Ek din me price ek limit se zyada upar/neeche nahi ja sakta.'], ['Market cap', 'Company ki poori keemat = share price × total shares.'], ['EPS', 'Earnings Per Share: ek share ke hisse ka profit.'], ['P/E ratio', 'Price ÷ EPS. Kitne saal ka profit dekar share ki keemat di ja rahi hai.'], ['Moving Average', 'Pichhle kuch dino ka average price, trend smooth dikhata hai.'], ['RSI', '0-100 ka indicator. 70 se upar overbought, 30 se neeche oversold.'], ['Square-off', 'Khuli position ko band karna.'], ['Large / Mid / Small cap', 'Company ke size ke hisaab se group. Small cap me risk zyada.'], ['Dividend', 'Company ke profit ka wo hissa jo shareholders ko milta hai.'], ['Breakout', 'Price ka resistance ke upar nikal jana.'], ['FOMO', 'Fear Of Missing Out: sabko kamate dekh kar bina soche kood padna. Nuksan ka no.1 karan.']];
  function words() { return WORDS.map(function (w) { return '<div class="cd" style="margin:8px 0;padding:11px"><b style="color:#fde68a">' + esc(w[0]) + '</b><br>' + esc(w[1]) + '</div>'; }).join(''); }
  // ---------- simulator
  function loadSim() { try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.bal != null) return s; } catch (e) {} return null; }
  function saveSim() { try { localStorage.setItem(KEY, JSON.stringify({ bal: sim.bal, pos: sim.pos, ent: sim.ent, qty: sim.qty, sl: sim.sl, tg: sim.tg, trades: sim.trades, wins: sim.wins, hist: sim.hist, good: sim.good || 0 })); } catch (e) {} }
  function newSim() { sim = { bal: 100000, pos: 0, ent: 0, qty: 0, sl: 0, tg: 0, trades: 0, wins: 0, c: [], hist: [], seed: Date.now() % 100000, p: 100, drift: 0, left: 0 }; for (var i = 0; i < 40; i++) tick(true); }
  function rand() { sim.seed = (sim.seed * 1664525 + 1013904223) >>> 0; return sim.seed / 4294967296; }
  var DK = 'sp_trade_diff_v1';
  function diff() { try { return localStorage.getItem(DK) || 'normal'; } catch (e) { return 'normal'; } }
  function vf() { return { easy: .55, normal: 1, wild: 1.9 }[diff()] || 1; }
  function tick(init) {
    if (sim.left <= 0) { sim.drift = (rand() - .5) * .012 * vf(); sim.left = 8 + Math.floor(rand() * 20); }
    sim.left--; var o = sim.p, cl = o;
    for (var k = 0; k < 4; k++) cl = Math.max(5, cl * (1 + sim.drift / 4 + (rand() - .5) * .012 * vf()));
    var hi = Math.max(o, cl) * (1 + rand() * .004), lo = Math.min(o, cl) * (1 - rand() * .004);
    sim.p = cl; sim.c.push([o, hi, lo, cl]); if (sim.c.length > 60) sim.c.shift();
    if (!init && sim.pos) { var p = sim.p; if (sim.sl && ((sim.pos > 0 && p <= sim.sl) || (sim.pos < 0 && p >= sim.sl))) closePos('SL hit'); else if (sim.tg && ((sim.pos > 0 && p >= sim.tg) || (sim.pos < 0 && p <= sim.tg))) closePos('Target hit'); }
  }
  var msg = '';
  function pnl() { return sim.pos ? (sim.p - sim.ent) * sim.qty * sim.pos : 0; }
  function openPos(dir) {
    if (sim.pos) return; var slp = parseFloat(document.getElementById('tr-sl').value) || 0, q = parseInt(document.getElementById('tr-q').value, 10) || 0;
    if (q < 1 || q * sim.p > sim.bal * 5) { msg = 'Quantity sahi dalo.'; return draw(); }
    sim.pos = dir; sim.ent = sim.p; sim.qty = q; sim.rp = slp ? slp * sim.p * q / sim.bal : 0; sim.hasSL = !!slp;
    sim.sl = slp ? sim.p * (1 - dir * slp / 100) : 0; sim.tg = slp ? sim.p * (1 + dir * slp * 2 / 100) : 0;
    msg = slp ? 'Trade khula. Stop-loss ' + slp + '% aur target 2x (1:2) auto set hai.' : '⚠️ Bina stop-loss ka trade! Ye galti hai.'; saveSim();
  }
  function closePos(why) { var r = pnl(); sim.bal += r; sim.trades++; if (r > 0) sim.wins++; var good = sim.hasSL && sim.rp <= 2; sim.good = (sim.good || 0) + (good ? 1 : 0); var coach = !sim.hasSL ? ' ⚠️ bina SL' : sim.rp > 2 ? ' ⚠️ risk ' + sim.rp.toFixed(1) + '% (zyada)' : ' ✔ disciplined'; sim.hist.unshift((r >= 0 ? '+' : '') + inr(r) + ' (' + (why || 'band kiya') + ')' + coach); sim.hist = sim.hist.slice(0, 8); msg = (r >= 0 ? '✅ Profit ' : '❌ Loss ') + inr(Math.abs(r)) + ' · ' + (why || 'band kiya') + '. ' + (!sim.hasSL ? 'Coach: bina stop-loss ka trade galti hai, chahe profit hua ho.' : sim.rp > 2 ? 'Coach: risk 1-2% se zyada tha, quantity kam rakho.' : 'Coach: acha! SL aur risk dono sahi the.'); sim.pos = 0; sim.qty = 0; sim.sl = sim.tg = 0; saveSim(); }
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
      '<div class="row" style="margin:8px 0">' + [['easy', '🐢 Easy'], ['normal', '⚖️ Normal'], ['wild', '🌪️ Volatile']].map(function (d) { return '<button class="tb' + (diff() === d[0] ? ' on' : '') + '" data-df="' + d[0] + '" style="text-align:center">' + d[1] + '</button>'; }).join('') + '</div><canvas id="tr-cv"></canvas>' +
      '<div class="cd"><div class="kv"><span>Balance</span><b>' + inr(sim.bal) + '</b></div><div class="kv"><span>Equity (live)</span><b class="' + (eq >= sim.bal ? 'up' : 'dn') + '">' + inr(eq) + '</b></div><div class="kv"><span>Open P&amp;L</span><b class="pl ' + (r >= 0 ? 'up' : 'dn') + '">' + (r >= 0 ? '+' : '') + inr(r) + '</b></div><div class="kv"><span>Trades / Win rate</span><b>' + sim.trades + ' / ' + wr + '%</b></div><div class="kv"><span>Disciplined trades (SL + risk ≤2%)</span><b>' + (sim.good || 0) + ' / ' + sim.trades + '</b></div></div>' +
      '<div class="cd"><div class="row"><label>Quantity<br><input id="tr-q" type="number" min="1" value="' + (sim.qty || 100) + '" style="width:100%;padding:9px;border-radius:10px;border:1px solid #ffffff33;background:#0003;color:#fff"></label><label>Stop-loss %<br><input id="tr-sl" type="number" min="0" step="0.5" value="1" style="width:100%;padding:9px;border-radius:10px;border:1px solid #ffffff33;background:#0003;color:#fff"></label></div>' +
      '<div class="row" style="margin-top:10px"><button class="bt g" id="tr-buy"' + (sim.pos ? ' disabled' : '') + '>BUY (Long)</button><button class="bt r" id="tr-sell"' + (sim.pos ? ' disabled' : '') + '>SELL (Short)</button><button class="bt" id="tr-close"' + (sim.pos ? '' : ' disabled') + '>Band karo</button></div>' +
      '<div style="margin-top:10px;font-size:14px;min-height:20px">' + esc(msg) + '</div></div>' +
      '<div class="cd"><h2>Pichhle trades</h2>' + (sim.hist.length ? sim.hist.map(function (h) { return '<div class="kv"><span>' + esc(h) + '</span></div>'; }).join('') : 'Abhi koi trade nahi.') + '<div style="margin-top:10px"><button class="bt o" id="tr-reset">🔄 Reset (₹1,00,000)</button></div></div>';
  }
  function loadSimFull() { var s = loadSim(); newSim(); if (s) { sim.bal = s.bal; sim.pos = s.pos; sim.ent = s.ent; sim.qty = s.qty; sim.sl = s.sl; sim.tg = s.tg; sim.trades = s.trades; sim.wins = s.wins; sim.hist = s.hist || []; sim.good = s.good || 0; } return sim; }
  function bindSim() {
    var g = function (i) { return document.getElementById(i); };
    Array.prototype.forEach.call(ov.querySelectorAll('[data-df]'), function (b) { b.onclick = function () { try { localStorage.setItem(DK, b.dataset.df); } catch (e) {} msg = 'Difficulty: ' + b.textContent; draw(); }; });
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
  LESSONS.forEach(function (l) { Q.push(l.q); });
  var QALL = Q.slice(); function pick10() { var a = QALL.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } Q = a.slice(0, 10); }
  pick10();
  var qs = { i: 0, s: 0, ans: -1 };
  function quiz() {
    if (qs.i >= Q.length) { var best = 0; try { best = Math.max(+localStorage.getItem(QK) || 0, qs.s); localStorage.setItem(QK, best); } catch (e) {} return '<div class="cd ok" style="text-align:center"><h2>Score: ' + qs.s + ' / ' + Q.length + '</h2>Best: ' + best + '<br>' + (qs.s >= 7 ? 'Shabash! Basics clear hain. 🎉' : 'Basics aur Risk section dobara padh lo.') + '<div style="margin-top:12px"><button class="bt" id="q-again">Dobara</button></div></div>'; }
    var q = Q[qs.i];
    return '<div class="cd"><small style="color:#93c5fd">Sawal ' + (qs.i + 1) + ' / ' + Q.length + '</small><h2>' + esc(q[0]) + '</h2>' + q[1].map(function (o, i) { var c = qs.ans < 0 ? '' : i === q[2] ? ' y' : i === qs.ans ? ' n' : ''; return '<button class="qo' + c + '" data-o="' + i + '">' + esc(o) + '</button>'; }).join('') +
      (qs.ans >= 0 ? '<div style="margin-top:8px">' + esc(q[3]) + '</div><div style="margin-top:10px"><button class="bt" id="q-next">Aage →</button></div>' : '') + '</div>';
  }
  function bindQuiz() {
    Array.prototype.forEach.call(ov.querySelectorAll('.qo'), function (b) { b.onclick = function () { if (qs.ans >= 0) return; qs.ans = +b.dataset.o; if (qs.ans === Q[qs.i][2]) qs.s++; draw(); }; });
    var n = document.getElementById('q-next'); if (n) n.onclick = function () { qs.i++; qs.ans = -1; draw(); };
    var a = document.getElementById('q-again'); if (a) a.onclick = function () { pick10(); qs = { i: 0, s: 0, ans: -1 }; draw(); };
  }

  // ---------- 7-day series (10 min / day, timer starts on Start)
  var WK = 'sp_trade_week_v1', DAYMIN = 10, wtimer = 0;
  function wload() { try { var w = JSON.parse(localStorage.getItem(WK)); if (w && w.done) return w; } catch (e) {} return { done: {}, run: null }; }
  function wsave(w) { try { localStorage.setItem(WK, JSON.stringify(w)); } catch (e) {} }
  function dkey(t) { var d = new Date(t || Date.now()); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  var DAYS = [
    { t: 'Paisa aur Share', ic: '🌱', goal: 'Samjho ki share kya hai aur market kyun upar-neeche hota hai.', steps: [{ k: 'les', id: 'l1' }, { k: 'chk', id: 'l1' }, { k: 'les', id: 'l2' }, { k: 'chk', id: 'l2' }, { k: 'task', id: 'd1' }] },
    { t: 'Market aur Shuruaat', ic: '🏪', goal: 'Market ka time, Nifty/Sensex aur Demat/broker ki samajh.', steps: [{ k: 'les', id: 'l3' }, { k: 'chk', id: 'l3' }, { k: 'les', id: 'l4' }, { k: 'chk', id: 'l4' }, { k: 'task', id: 'd2' }] },
    { t: 'Chart padhna', ic: '🕯️', goal: 'Candle, trend, support aur resistance pehchano.', steps: [{ k: 'les', id: 'l5' }, { k: 'chk', id: 'l5' }, { k: 'les', id: 'l6' }, { k: 'chk', id: 'l6' }, { k: 'task', id: 'd3' }] },
    { t: 'Orders aur Risk', ic: '🛡️', goal: 'Stop-loss, order types aur position size seekho.', steps: [{ k: 'les', id: 'l7' }, { k: 'chk', id: 'l7' }, { k: 'les', id: 'l8' }, { k: 'chk', id: 'l8' }, { k: 'task', id: 'd4' }] },
    { t: 'Dimaag aur Scam', ic: '🧠', goal: 'Emotions control karna aur scam pakadna.', steps: [{ k: 'les', id: 'l9' }, { k: 'chk', id: 'l9' }, { k: 'les', id: 'l10' }, { k: 'chk', id: 'l10' }, { k: 'task', id: 'd5' }] },
    { t: 'Analysis ke tools', ic: '🔍', goal: 'Company ka basic check aur MA/RSI.', steps: [{ k: 'les', id: 'l13' }, { k: 'chk', id: 'l13' }, { k: 'les', id: 'l14' }, { k: 'chk', id: 'l14' }, { k: 'task', id: 'd6' }] },
    { t: 'Plan aur Final test', ic: '🏆', goal: 'Apna plan banao aur final test do. Pass hone par certificate.', steps: [{ k: 'les', id: 'l17' }, { k: 'chk', id: 'l17' }, { k: 'task', id: 'd7' }] }
  ];
  var RECAP = [['Share = company ka chhota hissa, price demand-supply se chalta hai', 'Mehengai ki wajah se paise ki value ghatti hai', 'Risk hamesha saath hota hai'], ['Market 9:15-3:30, Mon-Fri', 'Nifty/Sensex market ka thermometer', 'Demat + SEBI registered broker chahiye'], ['Candle = Open, High, Low, Close', 'Trend ke saath chalo', 'Support = zameen, Resistance = chhat'], ['Stop-loss hamesha', 'Risk 1-2% se zyada nahi, R:R kam se kam 1:2', 'Quantity = risk ÷ (entry - SL)'], ['FOMO aur lalach sabse bade dushman', '"Guaranteed return" = scam', 'OTP/password kisi ko nahi'], ['P/E, EPS, debt se company ki basic jaanch', 'MA trend smooth karta hai, RSI 70/30', 'Indicators past dekhte hain, guarantee nahi'], ['Trade se pehle plan likho', 'Journal se galtiyan pakdo', 'Padhai pehle, trading seekhna baad me']];
  var TIPS = ['Pehle bachao, phir kamao. Nuksan chhota rakho.', 'Jo samajh na aaye, usme paisa mat lagao.', 'Ek trade me poora paisa kabhi nahi.', 'Plan likho, phir plan par chalo.', 'Market kal bhi khulega. Jaldi kya hai?', 'Tips nahi, apni samajh par bharosa.', 'Stop-loss tumhara seat-belt hai.', 'Gusse me kiya trade sabse mehnga padta hai.', 'Chhoti shuruaat, lamba safar.', 'Padhai tumhara sabse bada investment hai.'];
  var wst = { day: -1, step: 0, ans: -1, tAns: {}, exam: null };
  function lessonById(id) { return LESSONS.filter(function (l) { return l.id === id; })[0]; }
  function elapsed(r) { return r ? r.acc + (r.at ? (Date.now() - r.at) / 1000 : 0) : 0; }
  function fmt(s) { s = Math.max(0, Math.ceil(s)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }
  function dayStatus(w, i) {
    if (w.done['d' + i]) return 'done';
    if (i === 0) return 'open';
    var p = w.done['d' + (i - 1)]; if (!p) return 'lock';
    return dkey(p.at) !== dkey() ? 'open' : 'wait';
  }
  function streak(w) { var n = 0; for (var i = 0; i < 7; i++) if (w.done['d' + i]) n++; return n; }
  function weekView() {
    var w = wload();
    if (wst.day === -2) return celebView(w);
    if (wst.day >= 0) return dayView(w);
    var n = streak(w), tipc = box('💡 Aaj ka tip', TIPS[Math.floor(Date.now() / 86400000) % TIPS.length]), o = box('', '<div style="text-align:center"><b style="font-size:19px;color:#fcd34d">7 Din ka Trading Course ⏱️</b><div style="margin:6px 0 10px;font-size:14px">Roz sirf <b>10 minute</b>. Start dabate hi timer chalu. Basic se top-notch tak.</div><div style="display:flex;gap:6px;justify-content:center">' + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return '<span style="width:34px;height:34px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-weight:800;background:' + (w.done['d' + i] ? '#22c55e;color:#04210f' : '#ffffff1c') + '">' + (i + 1) + '</span>'; }).join('') + '</div><div style="font-size:13px;margin-top:8px">' + n + ' / 7 din poore</div></div>', 'ok');
    o += tipc;
    if (n === 7) o += w.done.cert ? certHtml(w) : '';
    DAYS.forEach(function (d, i) {
      var st = dayStatus(w, i), sub = st === 'done' ? 'Poora ✅ (' + Math.max(1, Math.round((w.done['d' + i].secs || 0) / 60)) + ' min)' : st === 'lock' ? '🔒 Pehle Day ' + i + ' poora karo' : st === 'wait' ? '⏳ Kal milega (roz ek din)' : '10 min · ' + d.goal;
      o += '<button class="lc wd" data-d="' + i + '" style="' + (st === 'lock' ? 'opacity:.5' : '') + '"><span style="font-size:26px">' + d.ic + '</span><span style="flex:1;text-align:left"><b>Day ' + (i + 1) + ': ' + d.t + '</b><br><small style="opacity:.75">' + sub + '</small></span><span>' + (st === 'done' ? '✅' : st === 'open' ? '▶' : st === 'wait' ? '⏳' : '🔒') + '</span></button>';
    });
    return o;
  }
  function celebView(w) {
    var i = wst.cdone, d = DAYS[i], rec = w.done['d' + i], mins = Math.max(1, Math.round((rec.secs || 0) / 60)), n = streak(w);
    return '<canvas id="cf" style="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:5;background:transparent;height:100%;border-radius:0"></canvas>' +
      '<div class="cd ok" style="text-align:center"><div style="font-size:54px">' + (i === 6 ? '🏆' : '🎉') + '</div><b style="font-size:22px;color:#fcd34d">Day ' + (i + 1) + ' poora!</b><div style="margin:6px 0">' + d.t + '</div><div class="row" style="margin-top:10px"><div><b style="font-size:22px">' + mins + ' min</b><br><small>time lagaya</small></div><div><b style="font-size:22px">' + n + ' / 7</b><br><small>din poore</small></div><div><b style="font-size:22px">🔥 ' + n + '</b><br><small>streak</small></div></div></div>' +
      '<div class="cd"><h2>📌 Aaj ke 3 takeaways</h2>' + RECAP[i].map(function (x) { return '<div class="kv"><span>✔ ' + x + '</span></div>'; }).join('') + '</div>' +
      (i === 6 ? certHtml(w) : '<div class="cd" style="text-align:center">Agla: <b>Day ' + (i + 2) + ' · ' + DAYS[i + 1].t + '</b><br><small>Kal milega. Wapas aana! ⏰</small></div>') +
      '<button class="bt" id="cel-ok" style="width:100%">Theek hai →</button>';
  }
  function confetti() {
    var c = document.getElementById('cf'); if (!c) return; c.width = innerWidth; c.height = innerHeight; var x = c.getContext('2d'), P = [], cols = ['#fcd34d', '#22c55e', '#38bdf8', '#f472b6', '#a78bfa'];
    for (var i = 0; i < 140; i++) P.push({ x: Math.random() * c.width, y: -Math.random() * c.height * .6, vx: (Math.random() - .5) * 3, vy: 2 + Math.random() * 4, r: 4 + Math.random() * 5, c: cols[i % 5], a: Math.random() * 6 });
    var t0 = Date.now(); (function f() { if (!document.getElementById('cf') || Date.now() - t0 > 3500) { if (document.getElementById('cf')) x.clearRect(0, 0, c.width, c.height); return; } x.clearRect(0, 0, c.width, c.height); P.forEach(function (p) { p.x += p.vx; p.y += p.vy; p.a += .15; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); x.restore(); }); requestAnimationFrame(f); })();
  }
  function certHtml(w) {
    var dt = new Date(w.done.cert.at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
    return '<div class="cd" style="text-align:center;border:2px solid #fcd34d;background:linear-gradient(135deg,#3b2a05,#1a1203)"><div style="font-size:42px">🏆</div><b style="font-size:20px;color:#fcd34d">Trading Basics Certificate</b><div style="margin:6px 0">Sunny Prep 7-Day Course poora kiya</div><div style="font-size:13px;opacity:.8">' + dt + ' · Final score ' + w.done.cert.score + '/10</div></div>';
  }
  function dayView(w) {
    var d = DAYS[wst.day], r = w.run && w.run.day === wst.day ? w.run : null, total = d.steps.length, s = d.steps[wst.step];
    var head = '<button class="bt o" id="wk-back" style="margin:6px 0">← 7 Din</button><div class="cd" style="margin:8px 0"><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:17px">' + d.ic + ' Day ' + (wst.day + 1) + ': ' + d.t + '</b><span id="wk-t" style="font-family:monospace;font-size:24px;font-weight:900;color:#fcd34d">' + fmt(DAYMIN * 60 - elapsed(r)) + '</span></div><div style="height:8px;border-radius:5px;background:#ffffff22;margin-top:8px;overflow:hidden"><i id="wk-bar" style="display:block;height:100%;width:' + Math.min(100, elapsed(r) / (DAYMIN * 6)) + '%;background:linear-gradient(90deg,#22c55e,#fcd34d)"></i></div><div style="display:flex;justify-content:space-between;font-size:12px;margin-top:5px;opacity:.8"><span>Step ' + Math.min(wst.step + 1, total) + ' / ' + total + '</span><span id="wk-msg"></span></div></div>';
    if (!r) {
      return head + '<div class="cd" style="text-align:center"><div style="font-size:15px;margin-bottom:10px">' + d.goal + '</div><div style="font-size:13px;opacity:.8;margin-bottom:12px">Start dabate hi 10 minute ka timer chalu ho jayega. ' + total + ' chhote steps.</div><button class="bt g" id="wk-start" style="font-size:18px;padding:14px 26px">▶ Start (10:00)</button></div>';
    }
    var paused = !r.at, body = '';
    if (s.k === 'les') body = lessonById(s.id).h();
    else if (s.k === 'chk') { var l = lessonById(s.id), q = l.q; body = '<div class="cd"><h2>✅ Samjhe? Ek sawal</h2><div style="margin-bottom:6px">' + q[0] + '</div>' + q[1].map(function (o, k) { var c = wst.ans < 0 ? '' : k === q[2] ? ' y' : k === wst.ans ? ' n' : ''; return '<button class="qo' + c + '" data-wo="' + k + '">' + o + '</button>'; }).join('') + (wst.ans >= 0 ? '<div style="margin-top:8px">' + (wst.ans === q[2] ? '🎉 Sahi! ' : '❌ Galat. ') + q[3] + '</div>' : '') + '</div>'; }
    else body = taskHtml(s.id, w);
    var last = wst.step >= total - 1, ok = s.k === 'chk' ? wst.ans >= 0 : s.k === 'task' ? taskOk(s.id) : true;
    var nav = '<div class="row" style="margin:10px 0 4px"><button class="bt o" id="wk-pause" style="flex:0 0 120px">' + (paused ? '▶ Resume' : '⏸ Pause') + '</button>' + (last ? '<button class="bt g" id="wk-fin"' + (ok ? '' : ' disabled') + '>🎯 Day poora karo</button>' : '<button class="bt" id="wk-next"' + (ok ? '' : ' disabled') + '>Aage →</button>') + '</div>';
    return head + (paused ? '<div class="cd warn">⏸ Timer ruka hua hai. Resume dabao.</div>' : '') + body + nav;
  }
  // tasks
  function taskHtml(id, w) {
    var t = wst.tAns;
    if (id === 'd1') return box('✍️ Task: Apni soch likho', 'Aisi <b>3 companies/brands</b> ke naam likho jo tum roz use karte ho (jaise Jio, Maggi, Tata). Soch kar dekho: unke share bhi bik sakte hain!<br><input id="t-d1" type="text" value="' + esc(t.d1 || '') + '" placeholder="Jio, Maggi, Tata..." style="margin-top:8px">');
    if (id === 'd2') return box('☑️ Task: Broker checklist', 'Aisa broker chunne ke liye ye sab check karna padta hai. Padh kar tick karo:' + ['SEBI registered hai (SEBI site par number check)', 'Fees/brokerage saaf likhi hai', 'App ke reviews acche hain', 'Koi OTP/password nahi maangta', 'Mai abhi 18 saal ka nahi: parents ke saath hi khulega'].map(function (x, i) { return '<label class="ck"><input type="checkbox" data-tc="d2_' + i + '"' + (t['d2_' + i] ? ' checked' : '') + '> ' + x + '</label>'; }).join(''));
    if (id === 'd3') { var Pt = [['Hammer', [[60, 62, 10, 63]]], ['Doji', [[50, 80, 20, 51]]], ['Bullish engulfing', [[60, 62, 40, 42], [38, 70, 36, 68]]]]; var names = ['Hammer', 'Doji', 'Bullish engulfing'];
      return box('🎯 Task: Pehchano', 'Neeche 3 candle patterns hain. Sahi naam chuno.' + [2, 0, 1].map(function (pi, qi) { return '<div style="margin:10px 0">' + svgCandles(Pt[pi][1], 200, 100) + '<div class="row" style="margin-top:6px">' + names.map(function (nm) { var sel = t['d3_' + qi], cl = sel == null ? '' : nm === Pt[pi][0] && sel === nm ? ' y' : sel === nm ? ' n' : ''; return '<button class="qo' + cl + '" data-tp="d3_' + qi + '|' + nm + '|' + Pt[pi][0] + '" style="width:auto;flex:1">' + nm + '</button>'; }).join('') + '</div></div>'; }).join('')); }
    if (id === 'd4') return box('🧮 Task: Position size', '<b>Capital ₹20,000, risk 1%, entry ₹80, stop-loss ₹76.</b> Kitne shares lene chahiye?<br><input id="t-d4" type="number" value="' + (t.d4 || '') + '" placeholder="shares" style="margin-top:8px"><div id="t-d4o" style="margin-top:6px;font-weight:700">' + (t.d4 === '50' || +t.d4 === 50 ? '<span class="up">✅ Sahi! 200 ÷ 4 = 50 shares</span>' : t.d4 ? '<span class="dn">Phir se try karo. Hint: risk ₹200 ÷ (80−76)</span>' : '') + '</div>');
    if (id === 'd5') { var M = [['"Bhai guaranteed 3x return, aaj hi VIP group join karo, ₹5,000 bhejo"', true], ['Broker app ka official SMS: "Aapka KYC update ho gaya."', false], ['"Instagram page: Meri tip follow karo, roz ₹5,000 pakke. OTP bhejo account link karne ke liye."', true]];
      return box('🚨 Task: Scam ya Safe?', 'Har message ke liye chuno.' + M.map(function (m, i) { var sel = t['d5_' + i]; return '<div style="margin:10px 0;padding:10px;border-radius:12px;background:#0003">' + m[0] + '<div class="row" style="margin-top:6px"><button class="qo' + (sel == null ? '' : sel === true && m[1] ? ' y' : sel === true ? ' n' : '') + '" data-tp="d5_' + i + '|S|' + m[1] + '" style="flex:1">🚨 Scam</button><button class="qo' + (sel == null ? '' : sel === false && !m[1] ? ' y' : sel === false ? ' n' : '') + '" data-tp="d5_' + i + '|N|' + m[1] + '" style="flex:1">✅ Safe</button></div></div>'; }).join('')); }
    if (id === 'd6') return box('🔍 Task: Practice', 'Ab Practice simulator me <b>1 trade stop-loss ke saath</b> lo (BUY ya SELL, phir band karo). Wapas aakar "7 Din" tab me Resume dabao. Kar chuke ho to niche tick karo.<br><div style="margin:10px 0"><button class="bt o" id="wk-sim">🎮 Practice kholo</button></div><label class="ck"><input type="checkbox" data-tc="d6_0"' + (t.d6_0 ? ' checked' : '') + '> Maine 1 trade (SL ke saath) kiya</label><label class="ck"><input type="checkbox" data-tc="d6_1"' + (t.d6_1 ? ' checked' : '') + '> Maine candle ke trend ko dekha</label>');
    if (id === 'd7') return examHtml(w);
    return '';
  }
  function taskOk(id) {
    var t = wst.tAns;
    if (id === 'd1') return (t.d1 || '').trim().length > 2;
    if (id === 'd2') return [0, 1, 2, 3, 4].every(function (i) { return t['d2_' + i]; });
    if (id === 'd3') return [0, 1, 2].every(function (i) { return t['d3_' + i] != null; });
    if (id === 'd4') return +t.d4 === 50;
    if (id === 'd5') return [0, 1, 2].every(function (i) { return t['d5_' + i] != null; });
    if (id === 'd6') return t.d6_0 && t.d6_1;
    if (id === 'd7') return !!(wst.exam && wst.exam.i >= wst.exam.q.length && wst.exam.s >= 7);
    return true;
  }
  function examHtml(w) {
    if (!wst.exam) { var a = QALL.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } wst.exam = { q: a.slice(0, 10), i: 0, s: 0, ans: -1 }; }
    var e = wst.exam;
    if (e.i >= e.q.length) return box('🏁 Final test poora', '<div style="text-align:center;font-size:20px"><b>' + e.s + ' / 10</b><br>' + (e.s >= 7 ? '<span class="up">Pass! 🎉 "Day poora karo" dabao, certificate milega.</span>' : '<span class="dn">Pass marks 7. Phir se try karo.</span><div style="margin-top:10px"><button class="bt" id="ex-again">Dobara test</button></div>') + '</div>');
    var q = e.q[e.i];
    return box('🏁 Final test (' + (e.i + 1) + '/10)', '<div style="margin-bottom:6px"><b>' + esc(q[0]) + '</b></div>' + q[1].map(function (o, k) { var c = e.ans < 0 ? '' : k === q[2] ? ' y' : k === e.ans ? ' n' : ''; return '<button class="qo' + c + '" data-ex="' + k + '">' + esc(o) + '</button>'; }).join('') + (e.ans >= 0 ? '<div style="margin-top:8px">' + esc(q[3]) + '</div><div style="margin-top:8px"><button class="bt" id="ex-next">' + (e.i + 1 >= 10 ? 'Result dekho' : 'Agla sawal →') + '</button></div>' : ''));
  }
  function bindWeek() {
    var g = function (i) { return document.getElementById(i); }, w = wload();
    Array.prototype.forEach.call(ov.querySelectorAll('.wd'), function (b) { b.onclick = function () {
      var i = +b.dataset.d, st = dayStatus(w, i); if (st === 'lock') return;
      if (st === 'wait' && !confirm('Roz ek din ka rule hai, par abhi hi agla din kholna hai?')) return;
      wst = { day: i, step: (w.run && w.run.day === i) ? (w.run.step || 0) : 0, ans: -1, tAns: (w.run && w.run.day === i && w.run.t) || {}, exam: null }; draw(); ov.scrollTop = 0; }; });
    if (wst.day === -2) { confetti(); if (g('cel-ok')) g('cel-ok').onclick = function () { wst = { day: -1, step: 0, ans: -1, tAns: {}, exam: null }; draw(); ov.scrollTop = 0; }; return; }
    if (wst.day < 0) return;
    function persist(r) { var x = wload(); x.run = r; wsave(x); }
    function save() { var x = wload(); if (x.run) { x.run.step = wst.step; x.run.t = wst.tAns; wsave(x); } }
    g('wk-back') && (g('wk-back').onclick = function () { pauseRun(); wst.day = -1; draw(); ov.scrollTop = 0; });
    if (g('wk-start')) g('wk-start').onclick = function () { persist({ day: wst.day, acc: 0, at: Date.now(), began: 1, step: 0, t: {} }); wst.step = 0; draw(); };
    if (g('wk-pause')) g('wk-pause').onclick = function () { var x = wload(), r = x.run; if (!r) return; if (r.at) { r.acc = elapsed(r); r.at = 0; } else r.at = Date.now(); wsave(x); draw(); };
    if (g('wk-next')) g('wk-next').onclick = function () { wst.step++; wst.ans = -1; save(); draw(); ov.scrollTop = 0; };
    Array.prototype.forEach.call(ov.querySelectorAll('[data-wo]'), function (b) { b.onclick = function () { if (wst.ans >= 0) return; wst.ans = +b.dataset.wo; draw(); }; });
    var ti = ov.querySelector('#t-d1'); if (ti) ti.oninput = function () { wst.tAns.d1 = ti.value; save(); var n = g('wk-next'), f = g('wk-fin'), ok = taskOk('d1'); if (n) n.disabled = !ok; if (f) f.disabled = !ok; };
    var t4 = g('t-d4'); if (t4) t4.oninput = function () { wst.tAns.d4 = t4.value; save(); g('t-d4o').innerHTML = +t4.value === 50 ? '<span class="up">✅ Sahi! 200 ÷ 4 = 50 shares</span>' : t4.value ? '<span class="dn">Phir se try karo. Hint: risk ₹200 ÷ (80−76)</span>' : ''; var f = g('wk-fin'), n = g('wk-next'); if (f) f.disabled = !taskOk('d4'); if (n) n.disabled = !taskOk('d4'); };
    Array.prototype.forEach.call(ov.querySelectorAll('[data-tc]'), function (c) { c.onchange = function () { wst.tAns[c.dataset.tc] = c.checked; save(); var s = DAYS[wst.day].steps[wst.step], f = g('wk-fin'), n = g('wk-next'), ok = taskOk(s.id); if (f) f.disabled = !ok; if (n) n.disabled = !ok; }; });
    Array.prototype.forEach.call(ov.querySelectorAll('[data-tp]'), function (b) { b.onclick = function () { var p = b.dataset.tp.split('|'); if (wst.tAns[p[0]] != null) return; if (p[0].indexOf('d3') === 0) wst.tAns[p[0]] = p[1]; else wst.tAns[p[0]] = p[1] === 'S'; save(); draw(); }; });
    if (g('wk-sim')) g('wk-sim').onclick = function () { sec = 'sim'; draw(); };
    Array.prototype.forEach.call(ov.querySelectorAll('[data-ex]'), function (b) { b.onclick = function () { var e = wst.exam; if (e.ans >= 0) return; e.ans = +b.dataset.ex; if (e.ans === e.q[e.i][2]) e.s++; draw(); }; });
    if (g('ex-next')) g('ex-next').onclick = function () { wst.exam.i++; wst.exam.ans = -1; draw(); };
    if (g('ex-again')) g('ex-again').onclick = function () { wst.exam = null; draw(); };
    if (g('wk-fin')) g('wk-fin').onclick = function () {
      var x = wload(), r = x.run, secs = elapsed(r);
      x.done['d' + wst.day] = { at: Date.now(), secs: Math.round(secs) };
      if (wst.day === 6) x.done.cert = { at: Date.now(), score: wst.exam ? wst.exam.s : 10 };
      x.run = null; wsave(x); var dn = wst.day; wst = { day: -1, step: 0, ans: -1, tAns: {}, exam: null };
      wst = { day: -2, cdone: dn, step: 0, ans: -1, tAns: {}, exam: null }; draw(); ov.scrollTop = 0;
    };
    clearInterval(wtimer);
    var r0 = w.run && w.run.day === wst.day ? w.run : null;
    if (r0 && r0.at) wtimer = setInterval(function () { if (!ov || sec !== 'week') return clearInterval(wtimer); var x = wload(), r = x.run; if (!r || !r.at) return; var rem = DAYMIN * 60 - elapsed(r), t = g('wk-t'), b = g('wk-bar'), m = g('wk-msg'); if (t) t.textContent = fmt(rem); if (b) b.style.width = Math.min(100, elapsed(r) / (DAYMIN * 6)) + '%'; if (m) m.textContent = rem <= 0 ? '⏰ 10 min poore! Step khatam karke Day poora karo' : ''; if (t && rem <= 60) t.style.color = '#f87171'; }, 500);
  }
  function pauseRun() { var x = wload(), r = x.run; if (r && r.at) { r.acc = elapsed(r); r.at = 0; wsave(x); } }
  // ---------- profile: XP, levels, badges, share card
  var LV = [[0, 'Rookie', '🐣'], [150, 'Learner', '📘'], [400, 'Chart Reader', '📈'], [800, 'Analyst', '🔍'], [1300, 'Risk Master', '🛡️'], [2000, 'Market Pro', '👑']];
  function stats() {
    var p = prog(), w = wload(), g = function (k) { try { return +localStorage.getItem(k) || 0; } catch (e) { return 0; } }, sj = loadSim() || {};
    var ls = LESSONS.filter(function (l) { return p[l.id]; }), l1 = ls.filter(function (l) { return !l.lv; }).length, l2 = ls.length - l1;
    var days = 0; for (var i = 0; i < 7; i++) if (w.done['d' + i]) days++;
    return { lessons: ls.length, l1: l1, l2: l2, days: days, cert: !!w.done.cert, scb: g('sp_trade_sc_best'), good: sj.good || 0, trades: sj.trades || 0, jr: jload().length, qb: g(QK), tot1: LESSONS.filter(function (l) { return !l.lv; }).length, tot2: LESSONS.filter(function (l) { return l.lv; }).length };
  }
  function xpOf(s) { return s.lessons * 20 + s.days * 50 + (s.cert ? 200 : 0) + s.scb * 15 + Math.min(300, s.good * 10) + Math.min(100, s.jr * 5) + s.qb * 5; }
  function levelOf(xp) { var i = 0; LV.forEach(function (l, k) { if (xp >= l[0]) i = k; }); return i; }
  function badges(s) {
    return [['🌱', 'Pehla Lesson', s.lessons >= 1], ['📚', '5 Lessons', s.lessons >= 5], ['🎓', 'Level 1 Complete', s.l1 >= s.tot1], ['🚀', 'Level 2 Complete', s.l2 >= s.tot2], ['⏱️', '3 Din ki Streak', s.days >= 3], ['🏆', '7 Din Course', s.cert], ['🎯', 'Scenario 8+', s.scb >= 8], ['🛡️', '10 Disciplined Trades', s.good >= 10], ['📓', '5 Journal Entries', s.jr >= 5], ['🧠', 'Quiz 9+/10', s.qb >= 9]];
  }
  function profileView() {
    var s = stats(), xp = xpOf(s), li = levelOf(xp), cur = LV[li], nx = LV[li + 1], pct = nx ? Math.round((xp - cur[0]) * 100 / (nx[0] - cur[0])) : 100, bs = badges(s), got = bs.filter(function (b) { return b[2]; }).length;
    return '<div class="cd ok" style="text-align:center"><div style="font-size:56px">' + cur[2] + '</div><b style="font-size:24px;color:#fcd34d">' + cur[1] + '</b><div style="margin:4px 0 10px;font-size:14px">Level ' + (li + 1) + ' · <b>' + xp + ' XP</b></div><div style="height:12px;border-radius:7px;background:#ffffff22;overflow:hidden"><i style="display:block;height:100%;width:' + pct + '%;background:linear-gradient(90deg,#22c55e,#fcd34d)"></i></div><div style="font-size:12px;margin-top:5px;opacity:.85">' + (nx ? 'Agla: ' + nx[2] + ' ' + nx[1] + ' (' + (nx[0] - xp) + ' XP baaki)' : 'Max level! 👑') + '</div><button class="bt" id="pf-share" style="margin-top:12px">📤 Share card banao</button></div>' +
      '<div class="cd"><h2>📊 Meri progress</h2><div class="kv"><span>Lessons</span><b>' + s.lessons + ' / ' + LESSONS.length + '</b></div><div class="kv"><span>7 Din course</span><b>' + s.days + ' / 7' + (s.cert ? ' 🏆' : '') + '</b></div><div class="kv"><span>Scenario best</span><b>' + s.scb + ' / 10</b></div><div class="kv"><span>Practice: disciplined trades</span><b>' + s.good + ' / ' + s.trades + '</b></div><div class="kv"><span>Journal entries</span><b>' + s.jr + '</b></div><div class="kv"><span>Quiz best</span><b>' + s.qb + ' / 10</b></div></div>' +
      '<div class="cd"><h2>🏅 Badges (' + got + ' / ' + bs.length + ')</h2><div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px">' + bs.map(function (b) { return '<div style="padding:10px;border-radius:12px;text-align:center;background:' + (b[2] ? '#fcd34d22;border:1px solid #fcd34d88' : '#ffffff0a;border:1px solid #ffffff1a;opacity:.45') + '"><div style="font-size:28px;filter:' + (b[2] ? 'none' : 'grayscale(1)') + '">' + b[0] + '</div><div style="font-size:12px;font-weight:700">' + b[1] + '</div></div>'; }).join('') + '</div></div>' +
      '<div class="cd"><h2>⚡ XP kaise milta hai</h2>Lesson +20 · 7 Din ka har din +50 · Certificate +200 · Scenario har sahi +15 · Disciplined trade +10 · Journal entry +5 · Quiz best ×5</div>';
  }
  function shareCard() {
    var s = stats(), xp = xpOf(s), li = levelOf(xp), cur = LV[li], bs = badges(s).filter(function (b) { return b[2]; }), c = document.createElement('canvas'); c.width = 1080; c.height = 1350; var x = c.getContext('2d');
    var gr = x.createLinearGradient(0, 0, 1080, 1350); gr.addColorStop(0, '#07101f'); gr.addColorStop(1, '#14301f'); x.fillStyle = gr; x.fillRect(0, 0, 1080, 1350);
    var rg = x.createRadialGradient(540, 520, 20, 540, 520, 600); rg.addColorStop(0, '#fcd34d55'); rg.addColorStop(1, '#0000'); x.fillStyle = rg; x.fillRect(0, 0, 1080, 1350);
    x.textAlign = 'center'; x.fillStyle = '#fcd34d'; x.font = '900 54px sans-serif'; x.fillText('SUNNY PREP · TRADING CORNER', 540, 110);
    x.font = '220px serif'; x.fillText(cur[2], 540, 420); x.fillStyle = '#fff'; x.font = '900 96px sans-serif'; x.fillText(cur[1], 540, 560); x.fillStyle = '#93c5fd'; x.font = '700 48px sans-serif'; x.fillText('Level ' + (li + 1) + '  •  ' + xp + ' XP', 540, 640);
    var st = [['Lessons', s.lessons + '/' + LESSONS.length], ['7 Din', s.days + '/7'], ['Scenario', s.scb + '/10']]; st.forEach(function (a, i) { var cx = 220 + i * 320; x.fillStyle = '#ffffff14'; x.fillRect(cx - 130, 720, 260, 170); x.fillStyle = '#fcd34d'; x.font = '900 64px sans-serif'; x.fillText(a[1], cx, 810); x.fillStyle = '#e5e7eb'; x.font = '600 34px sans-serif'; x.fillText(a[0], cx, 862); });
    x.font = '70px serif'; bs.slice(0, 8).forEach(function (b, i) { x.fillText(b[0], 140 + i * 115, 1010); });
    x.fillStyle = '#e5e7eb'; x.font = '600 38px sans-serif'; x.fillText(bs.length + ' badges unlocked', 540, 1090);
    x.fillStyle = '#fcd34d'; x.font = '900 42px sans-serif'; x.fillText('Tum bhi seekho 👇', 540, 1195); x.font = '800 36px sans-serif'; x.fillText('afmc-cbt.sunnyjaattttt.workers.dev', 540, 1250); x.fillStyle = '#9ca3af'; x.font = '500 28px sans-serif'; x.fillText('Sirf shiksha ke liye. Investment advice nahi.', 540, 1305);
    return c;
  }
  function bindProfile() {
    var b = document.getElementById('pf-share'); if (!b) return;
    b.onclick = function () { var c = shareCard(); c.toBlob(function (bl) { var f; try { f = new File([bl], 'sunny-prep-trading.png', { type: 'image/png' }); } catch (e) {} if (f && navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ files: [f], text: 'Mera Sunny Prep Trading Corner progress 📈' }).catch(function () {}); } else { var a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = 'sunny-prep-trading.png'; document.body.appendChild(a); a.click(); a.remove(); } }, 'image/png'); };
  }
  // ---------- shell
  function draw(keep) {
    if (!ov) return; var sc = ov.scrollTop;
    var body = sec === 'me' ? profileView() : sec === 'scen' ? scenView() : sec === 'week' ? weekView() : sec === 'learn' ? (curL ? lessonView() : lessonsView()) : sec === 'words' ? words() : sec === 'tools' ? toolsView() : sec === 'sim' ? simView() : quiz();
    ov.innerHTML = '<div class="w"><div class="top"><button class="bk" id="tr-back">← Wapas</button><h1>📈 Trading Corner</h1><div class="tabs">' + SECS.map(function (s) { return '<button class="tb' + (s[0] === sec ? ' on' : '') + '" data-s="' + s[0] + '">' + s[1] + '</button>'; }).join('') + '</div></div>' + body +
      '<div style="font-size:11px;opacity:.6;margin-top:18px">Sirf shiksha ke liye. Ye investment advice nahi hai. Investment se pehle SEBI registered advisor se baat karein.</div></div>';
    ov.querySelector('#tr-back').onclick = close;
    Array.prototype.forEach.call(ov.querySelectorAll('.tabs .tb'), function (b) { b.onclick = function () { if (sec === 'week') pauseRun(); sec = b.dataset.s; clearInterval(timer); draw(); ov.scrollTop = 0; }; });
    if (sec === 'sim') { bindSim(); if (keep) { var q = document.getElementById('tr-q'), s = document.getElementById('tr-sl'); if (q && keep.q) q.value = keep.q; if (s && keep.s) s.value = keep.s; } } else if (sec === 'quiz') bindQuiz(); else if (sec === 'learn') bindLessons(); else if (sec === 'week') bindWeek(); else if (sec === 'scen') bindScen(); else if (sec === 'me') bindProfile(); else if (sec === 'tools') bindTools();
    ov.scrollTop = sc;
  }
  function close() { try { pauseRun(); } catch (e) {} clearInterval(timer); clearInterval(wtimer); if (ov) { ov.remove(); ov = null; } }
  function open() { css(); close(); ov = document.createElement('div'); ov.id = 'sp-trade'; document.body.appendChild(ov); sec = 'week'; wst = { day: -1, step: 0, ans: -1, tAns: {}, exam: null }; qs = { i: 0, s: 0, ans: -1 }; draw(); }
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
