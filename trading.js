/* Sunny Prep - Trading Corner: beginner-friendly, educational only (no advice, no real money). */
(function () {
  'use strict';
  var ov = null, sec = 'week', sim = null, timer = 0, KEY = 'sp_trade_sim_v1', QK = 'sp_trade_quiz_v1';
  var SECS = [['week', '7-Day'], ['me', 'Profile'], ['learn', 'Learn'], ['scen', 'Scenario'], ['sim', 'Practice'], ['tools', 'Tools'], ['words', 'Glossary'], ['quiz', 'Quiz']];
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

  // ---------- content: zero-to-hero course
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
    var o = '<div style="margin:8px 0">', y = [0, 5, 10, 20, 30]; y.forEach(function (t) { var v = 100 / Math.pow(1.06, t); o += '<div class="kv"><span>' + (t ? 'After ' + t + ' years' : 'Today') + '</span><span style="flex:1;margin:0 10px;align-self:center"><i style="display:block;height:12px;border-radius:6px;background:linear-gradient(90deg,#fbbf24,#f97316);width:' + v + '%"></i></span><b>₹' + Math.round(v) + '</b></div>'; });
    return o + '</div><small style="opacity:.7">(Assuming 6% inflation. Just an example to help you understand.)</small>';
  }
  function orderBook() {
    return '<svg viewBox="0 0 300 175" width="100%" style="max-width:340px;background:#050b16;border-radius:12px"><text x="150" y="14" fill="#fff" font-size="11" text-anchor="middle">Order list for one share</text>' +
      [['₹103', 30, 1], ['₹102', 60, 1], ['₹101', 90, 1]].map(function (r, i) { return '<rect x="152" y="' + (22 + i * 20) + '" width="' + r[1] + '" height="16" fill="#ef4444aa"/><text x="148" y="' + (35 + i * 20) + '" fill="#fca5a5" font-size="11" text-anchor="end">' + r[0] + ' (sellers)</text>'; }).join('') +
      '<line x1="10" x2="290" y1="84" y2="84" stroke="#fde68a" stroke-dasharray="4 3"/><text x="150" y="98" fill="#fde68a" font-size="10" text-anchor="middle">The price is set here</text>' +
      [['₹100', 90], ['₹99', 60], ['₹98', 30]].map(function (r, k) { return '<rect x="' + (148 - r[1]) + '" y="' + (106 + k * 20) + '" width="' + r[1] + '" height="16" fill="#22c55eaa"/><text x="152" y="' + (119 + k * 20) + '" fill="#86efac" font-size="11">' + r[0] + ' (buyers)</text>'; }).join('') + '</svg>';
  }
  function srChart() {
    var pts = [[10, 100], [50, 60], [90, 85], [130, 50], [170, 80], [210, 40], [250, 62], [290, 28]];
    return '<svg viewBox="0 0 300 130" width="100%" style="max-width:340px;background:#050b16;border-radius:12px"><line x1="0" x2="300" y1="40" y2="40" stroke="#f87171" stroke-dasharray="5 4"/><text x="4" y="35" fill="#f87171" font-size="10">Resistance (ceiling)</text><line x1="0" x2="300" y1="100" y2="100" stroke="#4ade80" stroke-dasharray="5 4"/><text x="4" y="114" fill="#4ade80" font-size="10">Support (floor)</text><polyline fill="none" stroke="#93c5fd" stroke-width="2.5" points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '"/></svg>';
  }
  function trendChart(up) {
    var p = up ? '10,110 50,80 80,95 120,60 150,75 200,35 230,48 285,15' : '10,15 50,45 80,32 120,70 150,58 200,95 230,82 285,115';
    return '<svg viewBox="0 0 300 130" width="100%" style="max-width:300px;background:#050b16;border-radius:12px"><polyline fill="none" stroke="' + (up ? '#22c55e' : '#ef4444') + '" stroke-width="3" points="' + p + '"/></svg>';
  }
  var LESSONS = [
    { id: 'l1', ic: '🤔', t: 'Money and inflation (why learn this?)', m: 3, h: function () {
      return box('A hard truth', 'What ₹100 buys today, it will buy <b>less of in 10 years</b>, because prices keep rising. This is called <b>inflation</b>. Money in a bank earns a little interest, but often inflation grows faster than that.') +
        box('Value of ₹100 (at 6% inflation)', inflationBars()) +
        box('So what?', 'People put their money where it can grow faster than inflation: <b>shares, mutual funds, gold, property</b>. But these come with <b>risk</b> too. In this course we will understand both: the chance to earn and the danger of losing.');
    }, q: ['What happens to the value of money when inflation rises?', ['It goes up', 'It goes down', 'It stays the same', 'It doubles'], 1, 'When inflation rises, the same ₹ buys fewer things.'] },
    { id: 'l2', ic: '🏢', t: 'What is a share?', m: 3, h: function () {
      return box('The pizza example 🍕', 'Imagine a company is like one big pizza. That pizza is cut into <b>1,000 slices</b>. Each slice is a <b>share</b>. If you buy 10 slices, you become a <b>tiny owner</b> of that company.') +
        box('Why does the price change?', '• The company does well and profit grows: people want to <b>buy</b> that slice, so the price <span class="up">goes up</span>.<br>• Bad news or losses: people <b>sell</b>, so the price <span class="dn">falls</span>.<br>So price = people\'s <b>demand and supply</b>.') +
        box('How can you earn?', '<b>1) Price rise:</b> bought at ₹100, sold at ₹120, ₹20 profit.<br><b>2) Dividend:</b> some companies share a part of their profit.') +
        box('How can you lose?', 'If the price falls, your slice becomes cheaper. If the company shuts down, the share can go to zero. That is why there is <b>risk</b>.', 'warn');
    }, q: ['What does a share mean?', ['A small part of a company', 'Bank interest', 'Government tax', 'A loan'], 0, 'A share is a small piece of ownership in a company.'] },
    { id: 'l3', ic: '🏪', t: 'How does the market work?', m: 4, h: function () {
      return box('Stock exchange = a marketplace', 'India has two big exchanges: <b>NSE</b> and <b>BSE</b>. Buyers and sellers meet there. <b>Timing:</b> Monday to Friday, <b>9:15 AM to 3:30 PM</b>. Closed on Saturdays, Sundays and holidays.') +
        box('Who decides the price?', orderBook() + '<div style="margin-top:8px">Buyers want to buy at a <b>lower price</b>, sellers want to sell at a <b>higher price</b>. When both agree on one price, a <b>trade</b> happens, and that is the price you see on the chart.</div>') +
        box('Index (Nifty / Sensex)', '<b>Nifty 50</b> (NSE) and <b>Sensex</b> (BSE) are scores for a group of top companies. Index up = most big companies are up. It is the <b>thermometer</b> of the whole market.') +
        box('Circuit', 'In one day, a price cannot move above or below a set limit (like 5%, 10%, 20%). This stops very sharp falls.');
    }, q: ['Market timing (India)?', ['24 hours', '9:15 AM to 3:30 PM, Mon-Fri', 'Only Sunday', '10 AM to 10 PM'], 1, 'Equity trading on NSE/BSE runs 9:15 to 3:30, on weekdays.'] },
    { id: 'l4', ic: '📝', t: 'How to start (Demat, broker)', m: 3, h: function () {
      return box('What you need', '<b>1. Demat account:</b> a digital locker to hold shares.<br><b>2. Trading account:</b> to buy and sell.<br><b>3. Bank account</b> (gets linked).<br><b>4. Documents:</b> Aadhaar, PAN, bank details, photo. KYC is done online.') +
        box('Which broker?', '<b>SEBI registered</b> brokers like Zerodha, Groww, Upstox, Angel One. First check: SEBI registration number, fees, and app reviews.') +
        box('Age', 'If you are under 18, you cannot open your own account. A minor demat can be opened with a parent (in the guardian\'s name). For now, practice right here.') +
        box('Fees', 'There are brokerage, taxes (like STT) and some other charges. On small trades, charges can eat a big part of your money.', 'warn');
    }, q: ['What is a Demat account for?', ['Holding shares digitally', 'Taking a loan', 'Paying tax', 'A bank ATM'], 0, 'In a Demat account, shares are stored in electronic form.'] },
    { id: 'l5', ic: '🕯️', t: 'Reading candlesticks', m: 5, h: function () {
      return box('One candle = the story of one time period', 'Every candle tells 4 things: <b>Open, High, Low, Close</b>. Green = price went up (Close &gt; Open). Red = price went down.' + '<div class="row" style="text-align:center;margin-top:8px"><div>' + candleSvg(true) + '<div class="up"><b>Green</b></div></div><div>' + candleSvg(false) + '<div class="dn"><b>Red</b></div></div></div>') +
        box('4 easy patterns', pat('Doji (confusion)', [[50, 80, 20, 51]], 'Open and Close are almost equal. Buyers and sellers are evenly matched, so the direction may change.') + pat('Hammer (reversal from the bottom)', [[60, 62, 10, 63]], 'Long lower wick: sellers pushed the price down, but buyers pulled it back up. After a fall, it hints at a move up.') + pat('Shooting star (reversal from the top)', [[40, 90, 38, 38]], 'Long upper wick: price went up and then fell back. After a rise, it hints at a fall.') + pat('Bullish engulfing', [[60, 62, 40, 42], [38, 70, 36, 68]], 'A big green candle that "swallows" a small red one. Buyers have gained strength.')) +
        box('Note', 'No pattern works 100% of the time. They only show <b>probability</b>. Always use a stop-loss.', 'warn');
    }, q: ['What does a red candle mean?', ['Close is below Open', 'Close is above Open', 'Market is closed', 'Dividend received'], 0, 'In a red candle, the price fell during that period.'] },
    { id: 'l6', ic: '📈', t: 'Trend, Support, Resistance', m: 4, h: function () {
      return box('Trend', '<div class="row" style="text-align:center"><div>' + trendChart(true) + '<div class="up"><b>Uptrend</b><br>highs and lows going up</div></div><div>' + trendChart(false) + '<div class="dn"><b>Downtrend</b><br>highs and lows going down</div></div></div><div style="margin-top:8px">They say: <i>trend is your friend</i>. Go with the flow, not against it.</div>') +
        box('Support and Resistance', srChart() + '<div style="margin-top:8px"><b>Support:</b> where the price keeps stopping and turning up (the floor).<br><b>Resistance:</b> where the price keeps stopping and turning down (the ceiling).<br>If the ceiling breaks (breakout), it can become the new support.</div>') +
        box('Volume', 'How many shares were traded. If a big move comes with <b>high volume</b>, the move is considered stronger.');
    }, q: ['What is Support?', ['The price "floor" from where it may turn up', 'A broker charge', 'The price "ceiling"', 'Tax'], 0, 'Support is a level where buyers step in and stop the price from falling.'] },
    { id: 'l7', ic: '🧾', t: 'Orders: Market, Limit, Stop-loss', m: 4, h: function () {
      return box('Market order', 'Buy/sell immediately at the price running right now. <b>Pro:</b> it happens instantly. <b>Con:</b> you may get a slightly different price.') +
        box('Limit order', 'You set the price: "I will buy only at ₹100." It happens only if the price reaches there. <b>Pro:</b> control over price. <b>Con:</b> it may never happen if the price does not come.') +
        box('Stop-loss order (SL)', 'An exit decided in advance. Example: bought at ₹100, SL ₹97. If the price falls to 97, it sells automatically. You will not lose more than ₹3. <b>This is the most important order.</b>', 'ok') +
        box('Target', 'The level where you take profit, like ₹106. Risk ₹3, reward ₹6 = <b>1:2</b> risk-reward.');
    }, q: ['What is a stop-loss for?', ['Limiting losses', 'Doubling profit', 'Saving tax', 'Reducing fees'], 0, 'An SL fixes in advance the maximum loss you will accept.'] },
    { id: 'l8', ic: '🛡️', t: 'Risk management (most important)', m: 5, h: function () {
      return box('Golden rules', '<b>1. 1% rule:</b> risk no more than 1-2% of your total money in one trade.<br><b>2. Always use a stop-loss.</b><br><b>3. Risk:Reward at least 1:2.</b><br><b>4. Never use borrowed money or study money.</b><br><b>5. Do not put everything in one stock.</b><br><b>6. Never try to win back a loss by doubling up</b> (revenge trading).', 'ok') +
        box('The maths truth', 'After a 50% loss, you need a <b>100%</b> gain to get back (₹100 → ₹50 → back to ₹100). So keeping <b>losses small</b> matters more than growing profits.') +
        box('Position size', '<i>Quantity = (Capital × risk%) ÷ (Entry − SL)</i><br>Example: ₹10,000, risk 1% = ₹100. Entry ₹50, SL ₹48 → risk ₹2. Quantity = 100 ÷ 2 = <b>50</b>.<br>There is a calculator in the <b>Tools</b> tab below.') +
        box('Leverage / F&amp;O', 'Big trades using borrowed-like money. Profits can multiply, and so can <b>losses</b>. SEBI reports show most new traders lose money in F&amp;O. Stay away at the start.', 'warn');
    }, q: ['Capital ₹20,000, 1% risk. Max loss in one trade?', ['₹2,000', '₹200', '₹20', '₹5,000'], 1, '1% of 20,000 = ₹200.'] },
    { id: 'l9', ic: '🧠', t: 'Psychology: fear and greed', m: 3, h: function () {
      return box('The real enemy: your own mind', 'Most people lose because of <b>emotions</b>, not because of bad analysis.') +
        box('Common traps', '• <b>FOMO:</b> jumping in without thinking because everyone seems to be earning.<br>• <b>Panic selling:</b> selling in fear at the first small fall.<br>• <b>Greed:</b> being in profit but staying in for more.<br>• <b>Revenge trading:</b> a big bet in anger after a loss.<br>• <b>Overtrading:</b> trading again and again out of boredom.') +
        box('The cure', '1. Write your plan <b>before</b> the trade (entry, SL, target).<br>2. Do not break the plan.<br>3. Set a max daily loss limit (like 2%). If you hit it, <b>stop for the day</b>.<br>4. Keep a trade diary.<br>5. Sleep and studies come first.', 'ok');
    }, q: ['What is FOMO?', ['Fear of missing out', 'A tax', 'A chart pattern', 'A broker'], 0, 'Fear Of Missing Out: jumping in without thinking because everyone seems to be earning.'] },
    { id: 'l10', ic: '🚨', t: 'How to avoid scams', m: 3, h: function () {
      return box('Red flags', '• "<b>Guaranteed</b> / 100% return / daily ₹5,000"<br>• Telegram / WhatsApp / Instagram "sure-shot tips"<br>• Paid "VIP groups", or "I will double your money"<br>• Putting money into an unknown app<br>• Anyone asking for your login/OTP/PAN<br>• Showing a small profit first and then asking for big money', 'warn') +
        box('Stay safe', '• Use only a <b>SEBI registered</b> broker/advisor (you can check on the SEBI site).<br>• Never share your OTP or password.<br>• Do not put money in anything you do not understand.<br>• If in doubt, complain at cybercrime.gov.in or call 1930.', 'ok') +
        box('Remember', '<b>Nobody can give a guarantee</b> in the market. Anyone who does is lying.');
    }, q: ['You get a "100% guaranteed return" tip. What do you do?', ['Invest immediately', 'It may be a scam, stay away', 'Tell a friend too', 'Borrow and invest'], 1, 'No return in the market is ever guaranteed.'] },
    { id: 'l11', ic: '🌱', t: 'SIP and the long-term plan', m: 3, h: function () {
      return box('What is a SIP?', 'Investing a <b>fixed small amount</b> in a mutual fund every month (like ₹500). Even when the market goes up and down, you get an <b>average</b> price, and the fear of big losses is smaller.') +
        box('Index fund', 'A fund that follows an index like Nifty 50. It is low-cost and diversified. It is often considered the simplest route for beginners.') +
        box('The magic of compounding', 'There is a calculator in the <b>Tools</b> tab. See how much time and regular investing make a difference. (The assumed return is only an example, not a guarantee.)', 'ok') +
        box('A beginner\'s plan', '1. Studies and career first.<br>2. A small emergency fund.<br>3. Then a small SIP.<br>4. Trading with small money, only after practice.');
    }, q: ['What happens in a SIP?', ['You invest a fixed amount every month', 'You invest all the money at once', 'Only with borrowed money', 'Only crypto'], 0, 'SIP = Systematic Investment Plan: regular small amounts.'] }
    ,{ id: 'l12', ic: '⏱️', t: 'Types of trading', m: 3, h: function () {
      return box('How many styles?', '<div class="kv"><span><b>Intraday</b></span><span>buy and sell on the same day</span></div><div class="kv"><span><b>Swing</b></span><span>a few days to weeks</span></div><div class="kv"><span><b>Positional</b></span><span>weeks to months</span></div><div class="kv"><span><b>Delivery / Investing</b></span><span>months to years</span></div>') +
        box('For beginners', 'Intraday needs a lot of <b>time and attention</b> (watching the screen during market hours), and it is where most people lose the most. For a student, <b>delivery or a long-term plan</b> is more practical and does not disturb your studies.', 'warn') +
        box('Which one is for you?', 'The <b>less screen time</b> and the <b>lower the risk</b>, the better for a student. Practice first, then only a very small amount of real money.');
    }, q: ['When does an intraday trade end?', ['The same day', 'Next year', 'Never', 'After 1 month'], 0, 'In intraday, the position must be squared off the same day.'] }
    ,{ id: 'l13', ic: '🔍', t: 'How to evaluate a company (basic)', m: 5, h: function () {
      return box('Questions before buying', 'Is the company <b>earning profit</b>? How much <b>debt</b> does it have? Is the business growing? Do I understand its product?') +
        box('4 terms you should know', '<b>Market cap:</b> the total value of the company = share price × total shares.<br><b>EPS:</b> the profit per share.<br><b>P/E ratio:</b> price ÷ EPS. How many years of profit people are paying for the share price. A very high P/E = expensive (or very high expectations). Compare within the same sector.<br><b>Debt:</b> borrowed money. More debt = more risk.') +
        box('Big and small companies', '<b>Large cap:</b> big, stable (like the Nifty 50 companies). <b>Mid cap:</b> in the middle. <b>Small cap:</b> small, bigger ups and downs, higher risk.') +
        box('Remember', 'One number is never enough to decide. This is only the start. You also need to check the company\'s quarterly results and news.', 'warn');
    }, q: ['What is the P/E ratio calculated from?', ['Price ÷ EPS', 'Profit × Debt', 'Volume ÷ Price', 'EPS ÷ Debt'], 0, 'P/E = Price to Earnings = share price ÷ EPS.'] }
    ,{ id: 'l14', ic: '📊', t: 'Moving Average and RSI', m: 4, h: function () {
      var ma = '<svg viewBox="0 0 300 130" width="100%" style="max-width:320px;background:#050b16;border-radius:12px"><polyline fill="none" stroke="#93c5fd" stroke-width="2" points="10,100 35,85 60,95 85,70 110,78 135,52 160,60 185,38 210,55 235,30 260,40 290,18"/><polyline fill="none" stroke="#fbbf24" stroke-width="3" points="10,98 60,92 110,80 160,63 210,52 260,40 290,28"/><text x="8" y="14" fill="#93c5fd" font-size="10">Price</text><text x="50" y="14" fill="#fbbf24" font-size="10">Moving Average (smooth line)</text></svg>';
      return box('Moving Average (MA)', ma + '<div style="margin-top:8px">The <b>average</b> price of the last few days, which smooths out the zig-zag. If price stays above the MA, the trend is considered strong; if below, weak.</div>') +
        box('RSI (0 to 100)', '<div class="kv"><span>Above 70</span><b class="dn">Overbought (bought too much, chance of a fall)</b></div><div class="kv"><span>Below 30</span><b class="up">Oversold (sold too much, chance of a bounce)</b></div>It is a tool that shows "when price ran or fell too fast".') +
        box('Truth', 'Indicators <b>look backward</b> (they use past data). They do not predict the future. Do not rely on a single indicator, and always use a stop-loss.', 'warn');
    }, q: ['What does an RSI of 80 usually mean?', ['Overbought', 'Oversold', 'Market band', 'Dividend'], 0, 'An RSI above 70 is considered overbought.'] }
    ,{ id: 'l15', ic: '🧺', t: 'Other ways to put your money to work', m: 3, h: function () {
      return box('Compare', '<div class="kv"><span><b>FD / Bank</b></span><span>very low risk, low return</span></div><div class="kv"><span><b>Gold</b></span><span>medium risk, protection against inflation</span></div><div class="kv"><span><b>Index fund / ETF</b></span><span>medium risk, diversified</span></div><div class="kv"><span><b>Mutual fund (equity)</b></span><span>medium to high risk</span></div><div class="kv"><span><b>Individual shares</b></span><span>high risk</span></div><div class="kv"><span><b>F&amp;O / crypto</b></span><span>very high risk</span></div>') +
        box('Diversification', '"Do not put all your eggs in one basket." Spreading money across different places means a loss in one place does not wipe out all your money.', 'ok') +
        box('This is not your job right now', 'Focus on studies for now. Understanding all this is a good foundation for later.');
    }, q: ['What does diversification mean?', ['Spreading money across different places', 'Putting everything in one stock', 'Taking a loan', 'Trading every day'], 0, 'To reduce risk, money is invested in several places.'] }
    ,{ id: 'l16', ic: '🧾', t: 'Tax and charges (basic)', m: 3, h: function () {
      return box('Tax applies', '<b>Tax</b> is charged on <b>profits</b> from trading/investing. The rules differ by how long you held the share. Generally, holding for <b>less than 12 months</b> is treated as short-term and longer as long-term.') +
        box('Charges', 'Costs like brokerage, STT, exchange charges and GST apply on every trade. On small or very frequent trades, these can eat up your profit.') +
        box('Note', 'Tax <b>rates and rules keep changing</b>. For correct information, confirm on the Income Tax Department website or with a CA. A minor\'s income is clubbed with the guardian\'s for tax.', 'warn');
    }, q: ['Right source for tax rules?', ['Income Tax site / CA', 'Telegram group', 'A friend', 'Random video'], 0, 'Tax rules change, so confirm from an official source or a CA.'] }
    ,{ id: 'l17', ic: '📋', t: 'Make your own trading plan', m: 4, h: function () {
      return box('Trading without a plan = gambling', 'Before every trade, write down these 6 things:<br>1. <b>What</b> (stock/index)<br>2. <b>Why</b> (reason, trend/level)<br>3. <b>Entry</b> price<br>4. <b>Stop-loss</b><br>5. <b>Target</b> (at least 1:2)<br>6. <b>Quantity</b> (1% rule)', 'ok') +
        box('After the trade', 'Write in your journal: what happened, whether you followed the plan, how you felt. It is the fastest way to catch mistakes. The <b>Trade Journal</b> is in the <b>Tools</b> tab.') +
        box('Daily limit', 'Set a daily loss limit (like 2% of capital). If you hit that limit, <b>no more trades that day</b>.');
    }, q: ['What is most important to write before a trade?', ['Entry, stop-loss, target', 'A friend\'s opinion', 'How much profit you want', 'Lucky number'], 0, 'The plan for entry, SL and target must be fixed in advance.'] }
    ,{ id: 'l18', ic: '🎓', t: 'Student routine: studies first', m: 3, h: function () {
      return box('Balance', '<b>NEET/AFMC studies come first.</b> Market hours (9:15-3:30) are also your study hours. Watching charts every day will eat into your studying.', 'warn') +
        box('Easy routine', '• Spend <b>1-2 hours</b> a week learning trading (in this app).<br>• On weekends, use the <b>Practice simulator</b> + journal.<br>• <b>No real money</b> until the exam (or a very small amount, with your parents\' knowledge).<br>• After the exam, slowly start SIP/investing.', 'ok') +
        box('What do you really learn?', 'The meaning of money, risk, discipline and controlling your emotions. This is useful all your life, even when you become a doctor.');
    }, q: ['First priority for a student?', ['Studies / career', 'Intraday every day', 'F&O', 'Following tips'], 0, 'Studies and career come first; trading is only for learning.'] }
  ];
  // ---------- Level 2 (advanced) lessons
  function poly(pts, col, extra) { return '<polyline fill="none" stroke="' + (col || '#93c5fd') + '" stroke-width="2.5" points="' + pts + '" ' + (extra || '') + '/>'; }
  function svgBox(inner, h) { return '<svg viewBox="0 0 300 ' + (h || 130) + '" width="100%" style="max-width:340px;background:#050b16;border-radius:12px">' + inner + '</svg>'; }
  function lbl(x, y, t, c) { return '<text x="' + x + '" y="' + y + '" fill="' + (c || '#fde68a') + '" font-size="10">' + t + '</text>'; }
  var ADV = [
    { lv: 2, id: 'a1', ic: '🏗️', t: 'Market structure (HH-HL)', m: 4, h: function () {
      return box('Swing high/low', 'A chart\'s zig-zag has <b>swing highs</b> (upper turns) and <b>swing lows</b> (lower turns). These form the real structure of a trend.') +
        box('Uptrend = HH + HL', svgBox(poly('10,110 50,70 75,90 120,45 145,68 200,22 220,40 280,10') + lbl(46, 64, 'HH') + lbl(70, 104, 'HL') + lbl(116, 40, 'HH') + lbl(140, 82, 'HL') + lbl(196, 17, 'HH')) + '<div style="margin-top:8px"><b>Higher High + Higher Low</b>: each upper turn is above the previous one, and each lower turn is above the previous one. As long as this continues, the trend is up.</div>') +
        box('Sign of a trend breaking', 'In an uptrend, when price <b>breaks the previous Higher Low</b> (closes below it), the trend may weaken or reverse. In a downtrend it is the opposite: Lower High + Lower Low.') +
        box('How is it useful?', '• In an uptrend, plan to buy on a <b>pullback (HL)</b>, with the stop-loss just below that HL.<br>• In a downtrend, <b>buying</b> on a bounce is dangerous.', 'ok');
    }, q: ['How do you identify an uptrend?', ['Higher High and Higher Low', 'Lower High and Lower Low', 'Only volume', 'Only a green candle'], 0, 'In an uptrend, both swing highs and swing lows keep getting higher.'] },
    { lv: 2, id: 'a2', ic: '🔺', t: 'Chart patterns', m: 5, h: function () {
      return box('Double top (M)', svgBox(poly('10,110 60,30 100,70 140,30 190,100 280,120', '#f87171') + '<line x1="40" x2="170" y1="30" y2="30" stroke="#f87171" stroke-dasharray="4 3"/><line x1="90" x2="290" y1="72" y2="72" stroke="#fde68a" stroke-dasharray="4 3"/>' + lbl(150, 24, 'Stopped at resistance twice', '#f87171') + lbl(200, 66, 'Neckline')) + '<div style="margin-top:6px">Fell from the same upper level twice. A break of the <b>neckline</b> signals a fall.</div>') +
        box('Double bottom (W)', svgBox(poly('10,20 60,100 100,60 140,100 190,30 280,10', '#4ade80') + '<line x1="40" x2="170" y1="100" y2="100" stroke="#4ade80" stroke-dasharray="4 3"/><line x1="90" x2="290" y1="58" y2="58" stroke="#fde68a" stroke-dasharray="4 3"/>' + lbl(150, 116, 'Turned up from support twice', '#4ade80')) + '<div style="margin-top:6px">A close above the neckline signals a rise.</div>') +
        box('Triangle / Range', svgBox(poly('10,100 60,30 100,85 140,45 175,75 205,58 230,66', '#93c5fd') + '<line x1="60" y1="30" x2="230" y2="60" stroke="#f87171" stroke-dasharray="4 3"/><line x1="10" y1="100" x2="230" y2="68" stroke="#4ade80" stroke-dasharray="4 3"/>' + lbl(235, 66, 'Breakout?')) + '<div style="margin-top:6px">Price gets squeezed into a narrowing range. The direction it breaks <b>with volume</b> often continues (but fake breakouts also happen).</div>') +
        box('Rule', 'Wait for the pattern to be confirmed (neckline/breakout breaking), and place the stop-loss on the other side of the pattern. A pattern is a <b>probability</b>, not a guarantee.', 'warn');
    }, q: ['What does a double top signal?', ['A fall', 'A rise', 'A dividend', 'Market closed'], 0, 'Stopping at resistance twice and then breaking the neckline is often a sign of a fall.'] },
    { lv: 2, id: 'a3', ic: '🔊', t: 'Volume and breakout', m: 4, h: function () {
      return box('Volume = the strength of the crowd', 'When price breaks a level and there is also <b>high volume</b> (much above average), a large part of the crowd is with the move. A low-volume breakout often turns out <b>fake</b>.') +
        box('Fake breakout (bull trap)', 'Price goes above resistance, people buy, then it falls back down and the buyers get trapped.<br><b>How to avoid it:</b> wait for the candle to <b>close</b>, check volume, and keep the stop-loss below the breakout level.') +
        box('Checklist', '1. Was the resistance/support clear?<br>2. Did the breakout candle <b>close above the level</b>?<br>3. Was volume high?<br>4. Where is the stop-loss? Risk:Reward?', 'ok');
    }, q: ['What is a low-volume breakout often like?', ['Fake / weak', 'Always right', 'Tax free', 'Guaranteed'], 0, 'Without volume, a breakout has no crowd support.'] },
    { lv: 2, id: 'a4', ic: '📐', t: 'MACD and Bollinger (intro)', m: 4, h: function () {
      return box('MACD', 'The <b>difference</b> between two moving averages (fast and slow). When the MACD line crosses its signal line from below to above, it signals rising momentum; crossing from above to below signals weakening. It only shows momentum.') +
        box('Bollinger Bands', svgBox(poly('10,80 60,70 110,60 160,66 210,50 280,40', '#93c5fd') + poly('10,55 60,45 110,32 160,40 210,24 280,14', '#6b7280', 'stroke-dasharray="4 3"') + poly('10,105 60,95 110,88 160,92 210,76 280,66', '#6b7280', 'stroke-dasharray="4 3"') + lbl(8, 14, 'Upper band', '#9ca3af') + lbl(8, 122, 'Lower band', '#9ca3af')) + '<div style="margin-top:6px">A "pipe" above and below the moving average. When the bands <b>narrow</b>, volatility is low; when they <b>widen</b>, it is high. Touching a band alone is not a signal to buy or sell.</div>') +
        box('Trap', 'Using too many indicators together adds <b>confusion</b>. 1-2 simple things (trend + support/resistance + volume) are enough.', 'warn');
    }, q: ['What do Bollinger Bands show?', ['Volatility', 'Company profit', 'Broker fees', 'Tax'], 0, 'Bands give an idea of how much price moves up and down (volatility).'] },
    { lv: 2, id: 'a5', ic: '📚', t: 'Fundamentals (a bit deeper)', m: 5, h: function () {
      return box('Quality numbers', '<b>ROE:</b> profit earned on shareholders\' money. High and consistent = a good company.<br><b>ROCE:</b> return on the total capital employed.<br><b>Debt/Equity:</b> debt vs own money. Lower is better.<br><b>Promoter holding:</b> the owners\' stake. If it is falling sharply, pay attention.<br><b>Revenue/Profit growth:</b> over several years.') +
        box('Valuation', 'Even a good company can cause a loss if you buy it <b>too expensive</b>. Compare the P/E with <b>companies in the same sector</b> and with the company\'s own past P/E.') +
        box('Moat', 'A strength that protects against competition: brand, low cost, network, licence. A company with a strong moat can last a long time.') +
        box('Remember', 'Fundamentals are more useful for the <b>long term</b> and less for daily trades. Also keep an eye on quarterly results and news.', 'warn');
    }, q: ['What does a low Debt/Equity mean?', ['Less debt, less risk', 'More debt', 'Zero profit', 'High volume'], 0, 'A low D/E means the company depends less on debt.'] },
    { lv: 2, id: 'a6', ic: '🌍', t: 'Who moves the market?', m: 4, h: function () {
      return box('Big players', '<b>FII/FPI:</b> large foreign investors. <b>DII:</b> India\'s funds/insurance companies. <b>Retail:</b> small investors like us. When big players buy or sell heavily, it affects the market.') +
        box('Keys to the economy', '<b>RBI repo rate:</b> interest rate. When it rises, loans become costlier and the market can come under pressure. <b>Inflation (rising prices)</b>, <b>GDP growth</b>, <b>Budget</b>, <b>global market</b> and <b>crude oil/dollar</b> also have an effect.') +
        box('Company news', 'Quarterly results, new orders, management changes, SEBI/court news. A stock can swing sharply in a single day after results (gap), so <b>do not take big risks before results</b>.', 'warn') +
        box('Truth', 'By the time news arrives, its effect is often already in the price. <b>Rushing</b> in on news causes losses. Stick to your plan.');
    }, q: ['What about a stock around results time?', ['A big gap is possible, understand the risk', 'Nothing happens', 'Guaranteed profit', 'Market closed'], 0, 'Price can gap sharply up or down on results.'] },
    { lv: 2, id: 'a7', ic: '📜', t: 'Futures & Options (to understand)', m: 5, h: function () {
      return box('⚠️ Straight talk', 'F&amp;O is <b>very risky</b>. In SEBI studies, most individual traders lose money in F&amp;O. This lesson is <b>only for understanding</b>, not for getting started.', 'warn') +
        box('Future', 'A <b>contract</b> for a future date at a fixed price. It has leverage, so both profit and loss are <b>big</b>. You must buy in a <b>lot</b> (fixed quantity).') +
        box('Option', '<b>Call:</b> you gain when price rises. <b>Put:</b> you gain when price falls. The buyer has to pay a <b>premium</b>.<br>• The maximum loss for an option buyer = the premium.<br>• The seller\'s loss can be <b>very large</b>.') +
        box('Time decay', 'An option\'s premium <b>shrinks every day</b> like melting ice, until expiry. So the right direction alone is not enough; you also need the <b>right timing</b>.') +
        box('For beginners', 'First the cash market, simple index funds, and several years of experience. Even then, use very small money in F&amp;O.', 'ok');
    }, q: ['An option\'s premium as expiry approaches?', ['Shrinks (time decay)', 'Always rises', 'Stays fixed', 'Never reaches zero'], 0, 'Because of time decay, an option\'s value falls with time.'] },
    { lv: 2, id: 'a8', ic: '🧮', t: 'Expectancy and Drawdown', m: 5, h: function () {
      return box('Win rate alone means nothing', 'If you win 40% of trades but each win = ₹300 and each loss = ₹100:<br>Expectancy = 0.4×300 − 0.6×100 = <b>+₹60 per trade</b> (positive).<br>And if you win 70% but each win = ₹100 and each loss = ₹300: 0.7×100 − 0.3×300 = <b>−₹20</b> (negative!).<br><b>Formula: (Win% × avg win) − (Loss% × avg loss)</b>') +
        box('Drawdown (fall from the peak)', '<div class="kv"><span>10% loss</span><span>to recover: need 11.1%</span></div><div class="kv"><span>20%</span><span>25%</span></div><div class="kv"><span>30%</span><span>42.9%</span></div><div class="kv"><span>50%</span><span>100%</span></div><div class="kv"><span>70%</span><span>233%</span></div>So <b>avoiding big drawdowns</b> is the first priority.') +
        box('Lesson', 'Start with <b>1:2 R:R</b> and small risk. There is an expectancy calculator in <b>Tools</b>.', 'ok');
    }, q: ['What is the expectancy formula?', ['(Win% × avg win) − (Loss% × avg loss)', 'Only win rate', 'Profit ÷ tax', 'Volume × price'], 0, 'Expectancy = how much you earn on average per trade.'] },
    { lv: 2, id: 'a9', ic: '🥧', t: 'Portfolio and allocation', m: 4, h: function () {
      return box('Allocation', 'Split your money into several parts: <b>safe</b> (FD, emergency fund), <b>growth</b> (index fund, shares), <b>defence</b> (gold). How much goes where depends on your age, goals and ability to handle risk.') +
        box('Emergency fund first', 'Keep aside at least a few months of expenses that never goes into the market. Then you will not panic when the market falls.') +
        box('Rebalancing', 'Check once or twice a year whether any one part has grown too big. Bring it back to your set ratio.') +
        box('Limits of diversification', 'Many similar stocks (all IT, all banks) = no diversification. Choose different sectors and different assets (shares, gold, debt).', 'warn') +
        box('Remember', 'This is general education. For your own case, talk to a SEBI-registered advisor.');
    }, q: ['Where should an emergency fund be kept?', ['Outside the market, safe', 'In F&O', 'In a single stock', 'In crypto'], 0, 'An emergency fund is kept in a safe place, not exposed to market risk.'] },
    { lv: 2, id: 'a10', ic: '🧠', t: 'Mind traps (biases)', m: 4, h: function () {
      return box('Recognize them', '<b>Confirmation bias:</b> seeing only what proves your own view right.<br><b>Anchoring:</b> getting stuck on your buy price ("I will not sell until it comes back to ₹100").<br><b>Loss aversion:</b> not wanting to book a loss, so you keep holding the losing trade.<br><b>Recency bias:</b> if your last 2 trades won, thinking you will always win now.<br><b>Overconfidence:</b> a big quantity after 2-3 wins.<br><b>Herd:</b> running after the crowd.') +
        box('How to avoid them', '• Before the trade, write down what you will do if it goes wrong.<br>• Do not <b>remove or move</b> your stop-loss.<br>• Keep the same size even after winning.<br>• Write your emotions in the journal.', 'ok');
    }, q: ['"I will not sell until the buy price comes back" is which bias?', ['Anchoring / loss aversion', 'Dividend bias', 'Volume bias', 'Tax bias'], 0, 'Getting stuck on the buy price is anchoring, and avoiding a loss is loss aversion.'] },
    { lv: 2, id: 'a11', ic: '🔬', t: 'Process: backtest and review', m: 4, h: function () {
      return box('Weekly review', 'Review your journal every week: how many trades, win rate, average R, how many times you followed the plan? <b>Write your biggest mistake in one line</b> and work only on that next week.') +
        box('Backtest (paper)', 'Check your rule on <b>old charts</b>: what would have happened if this rule had been applied the last 30-50 times? This tests the rule without risking any money.') +
        box('Avoid over-fitting', 'Do not tweak a rule too much to make it "perfect" on old data. Simple rules often keep working going forward.', 'warn') +
        box('Metrics', '<b>Win rate</b>, <b>avg win / avg loss</b>, <b>max drawdown</b>, <b>expectancy</b>. Look at the process, not just profit.');
    }, q: ['Why backtest?', ['Testing a rule without money', 'Saving tax', 'Changing broker', 'Taking tips'], 0, 'A backtest is a way to test a rule on old data.'] },
    { lv: 2, id: 'a12', ic: '🗺️', t: 'Roadmap ahead (6 months)', m: 3, h: function () {
      return box('Months 1-2', '7-Day course + redo all the lessons. Use the Practice simulator daily and write in your journal.') +
        box('Months 3-4', 'Score 80%+ in the Scenario trainer. Read the results of 3 companies each from one or two sectors (only for learning).') +
        box('Months 5-6', 'Paper-trade your own rules (50 trades) with very little or no real money, and review them.') +
        box('Free ways to learn', 'Zerodha Varsity (free modules), NSE Academy free content, SEBI Investor website (investor.sebi.gov.in). Official and easy to understand.', 'ok') +
        box('Most important', 'Your NEET/AFMC preparation comes first. The market is not going anywhere. All this will be useful even after you become a doctor.', 'warn');
    }, q: ['Most reliable way to learn?', ['Official free resources + practice', 'Telegram tips', '"Guaranteed" course', 'A friend\'s advice'], 0, 'Official free resources (SEBI, NSE, Varsity) are trustworthy.'] }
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
    { t: 'Pullback in an uptrend', cl: [30, 34, 38, 43, 48, 52, 58, 63, 70, 66, 62, 58, 56, 57], ln: [[56, 'Support', '#4ade80']], d: 'The trend is up (HH-HL). Price has come back near the previous support and a green candle has formed.', o: ['Buy near support, SL below support', 'Short immediately', 'Buy without SL', 'Do not think, just rush in'], a: 0, w: 'A pullback to support in an uptrend is a classic setup. The stop-loss should be placed below support.' },
    { t: 'Stalling at resistance', cl: [40, 48, 56, 64, 70, 74, 70, 64, 70, 74, 71, 66, 72, 74], ln: [[75, 'Resistance', '#f87171']], d: 'Price has come near the same upper level for the third time.', o: ['Buy at resistance without thinking', 'Wait for a breakout (candle closes above + volume)', 'Big buy with leverage', 'Remove the stop-loss'], a: 1, w: 'Rushing in at resistance can cause losses. Waiting for the breakout to be confirmed is a better plan.' },
    { t: 'Breakout with volume', cl: [50, 53, 51, 54, 52, 55, 53, 56, 54, 57, 62, 68], ln: [[57, 'Resistance (now broken)', '#fde68a']], d: 'Price broke out above a long range, and volume on the breakout candle was 2x the average.', o: ['Buy a small quantity, SL below the breakout level', 'Big quantity, no SL', 'Short it', 'Wait until tomorrow with no plan'], a: 0, w: 'In a volume-confirmed breakout, a small position with an SL below the level is sound risk management.' },
    { t: 'Small bounce in a downtrend', cl: [80, 74, 70, 64, 60, 55, 50, 53, 51, 48, 44, 41, 44, 45], ln: [], d: 'Lower Highs and Lower Lows keep forming. A small green candle has just appeared.', o: ['This is a bounce, the trend is down. Avoid buying', 'Buy big right away, "it has fallen a lot"', 'Keep averaging down', 'Take a tip from a friend'], a: 0, w: 'Small bounces in a downtrend are often traps. Buying because you think "it has become cheap" is dangerous.' },
    { t: 'Sideways range', cl: [50, 56, 62, 56, 50, 56, 62, 57, 50, 55, 61, 56, 51, 54], ln: [[62, 'Resistance', '#f87171'], [50, 'Support', '#4ade80']], d: 'Price has been moving between 50 and 62 several times.', o: ['Small trade at the edge of the range, SL outside the range, or wait', 'Big buy in the middle', 'Full leverage before the breakout', 'Quit everything and never look again'], a: 0, w: 'At the edges of a range, risk is lower and R:R is good, or you can wait for the breakout.' },
    { t: 'RSI 82, trend strong', cl: [40, 44, 49, 54, 59, 65, 70, 76, 81, 86, 91, 95], ln: [], d: 'Price has been rising for 12 candles in a row, and RSI is 82.', o: ['RSI is above 70, short immediately', 'RSI alone is not a signal. The trend is strong, so trail your SL / wait for reversal confirmation', 'Buy even bigger because everyone is buying', 'Ignore RSI, remove the SL'], a: 1, w: 'In a strong trend, RSI can stay overbought for a long time. Shorting on RSI alone is hasty; look for reversal confirmation.' },
    { t: 'Results are tomorrow', cl: [60, 62, 61, 64, 63, 66, 65, 70, 72, 74], ln: [], d: 'The stock has been rising for 3 days. Quarterly results are due tomorrow.', o: ['Put in all your money, the results will be good', 'Do not take big risk before results: wait, or use a very small size', 'Buy big using borrowed money (leverage)', 'Follow a Telegram tip'], a: 1, w: 'Price can gap on results, and a stop-loss does not work when price gaps past it. Keep risk low.' },
    { t: 'After 3 losses', cl: [70, 66, 69, 63, 67, 60, 64, 58], ln: [], d: 'You lost on 3 trades today. You feel like winning it "back" with double the quantity.', o: ['Double the quantity, recover quickly', 'Stop for today, take a break, write your journal', 'Remove the SL and hold', 'New stock, new leverage'], a: 1, w: 'Revenge trading is the fastest way to a big loss. If you hit your daily loss limit, stop for the day.' },
    { t: 'Risk check (calculation)', cl: [200, 202, 201, 203, 202, 204], ln: [], d: 'Capital ₹50,000, risk 1%. Entry ₹200, SL ₹190. You want to buy 100 shares. What is right?', o: ['100 shares is fine', 'Risk is ₹1,000 (2%). For 1%, buy 50 shares', '500 shares', 'Remove the SL'], a: 1, w: '1% = ₹500. Distance to SL is ₹10 → 500 ÷ 10 = 50 shares. With 100 shares the risk would be ₹1,000 (2%).' },
    { t: 'Double top', cl: [40, 52, 64, 74, 66, 58, 66, 74, 68, 60, 54, 48], ln: [[74, 'Top 1 & 2', '#f87171'], [58, 'Neckline', '#fde68a']], d: 'Price fell from 74 twice and has now closed below the neckline (58).', o: ['Buy at the upper level', 'A sign of a fall: avoid buying (or short, with SL above the top)', 'Average up', 'Nothing happens'], a: 1, w: 'A neckline break confirms the double top. Keep the stop-loss above the pattern top.' }
  ];
  var scs = { order: null, i: 0, s: 0, ans: -1, done: false };
  function scInit() { var a = SC.map(function (_, i) { return i; }); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } scs = { order: a, i: 0, s: 0, ans: -1, done: false }; }
  function scenView() {
    if (!scs.order) scInit();
    if (scs.done) { var best = 0; try { best = Math.max(+localStorage.getItem('sp_trade_sc_best') || 0, scs.s); localStorage.setItem('sp_trade_sc_best', best); } catch (e) {} return box('🎯 Scenario score', '<div style="text-align:center"><b style="font-size:30px">' + scs.s + ' / ' + SC.length + '</b><br>Best: ' + best + '<br>' + (scs.s >= 8 ? 'Excellent! Your decision-making is good. 🔥' : scs.s >= 5 ? 'Good. Review the Level 2 lessons again.' : 'You need more practice. Re-read the lessons and Risk.') + '<div style="margin-top:12px"><button class="bt" id="sc-again">Play again</button></div></div>', 'ok'); }
    var s = SC[scs.order[scs.i]];
    return box('🎯 Today\'s scenario ' + (scs.i + 1) + '/' + SC.length, '<b style="color:#fde68a">' + s.t + '</b><div style="margin:8px 0">' + scChart(s.cl, s.ln) + '</div><div style="margin-bottom:8px">' + s.d + '</div><b>What will you do?</b>' + s.o.map(function (o, k) { var c = scs.ans < 0 ? '' : k === s.a ? ' y' : k === scs.ans ? ' n' : ''; return '<button class="qo' + c + '" data-sc="' + k + '">' + esc(o) + '</button>'; }).join('') + (scs.ans >= 0 ? '<div style="margin-top:8px">' + (scs.ans === s.a ? '✅ Correct! ' : '❌ ') + esc(s.w) + '</div><div style="margin-top:10px"><button class="bt" id="sc-next">' + (scs.i + 1 >= SC.length ? 'Result' : 'Next →') + '</button></div>' : '') + '<div style="font-size:11px;opacity:.6;margin-top:8px">These are examples made for learning, not a guarantee of the real market.</div>');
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
    var o = box('', '<div style="text-align:center"><b style="font-size:18px;color:#fcd34d">Zero to Hero 🚀 (Level 1 + Level 2)</b><div style="margin:4px 0 8px;font-size:14px">' + LESSONS.length + ' short lessons. One question after each lesson.</div><div style="height:10px;border-radius:6px;background:#ffffff22;overflow:hidden"><i style="display:block;height:100%;width:' + Math.round(done * 100 / LESSONS.length) + '%;background:linear-gradient(90deg,#22c55e,#fcd34d)"></i></div><div style="font-size:13px;margin-top:4px">' + done + ' / ' + LESSONS.length + ' complete</div></div>', 'ok') +
      box('', '⚠️ <b>For education only.</b> Not investment advice. NEET studies come first, and never invest money you cannot afford to lose.', 'warn');
    LESSONS.forEach(function (l, i) { if (l.lv === 2 && !LESSONS[i - 1].lv) o += '<div style="margin:18px 0 4px;padding:10px 12px;border-radius:12px;background:linear-gradient(90deg,#7c3aed55,#0000);font-weight:900;color:#c4b5fd">🚀 Level 2: Advanced (for deeper knowledge)</div>'; o += '<button class="lc" data-l="' + l.id + '"><span style="font-size:26px">' + l.ic + '</span><span style="flex:1;text-align:left"><b>' + (i + 1) + '. ' + l.t + '</b><br><small style="opacity:.7">' + l.m + ' min</small></span><span>' + (p[l.id] ? '✅' : '▶') + '</span></button>'; });
    return o;
  }
  function lessonView() {
    var l = LESSONS.filter(function (x) { return x.id === curL; })[0], i = LESSONS.indexOf(l), q = l.q, p = prog();
    return '<button class="bt o" id="l-list" style="margin:6px 0">← All lessons</button><h2 style="margin:6px 0;font-size:20px;color:#fcd34d">' + l.ic + ' ' + (i + 1) + '. ' + l.t + '</h2>' + l.h() +
      '<div class="cd"><h2>✅ Got it? One question</h2><div style="margin-bottom:6px">' + q[0] + '</div>' + q[1].map(function (o, k) { var c = lAns < 0 ? '' : k === q[2] ? ' y' : k === lAns ? ' n' : ''; return '<button class="qo' + c + '" data-o="' + k + '">' + o + '</button>'; }).join('') + (lAns >= 0 ? '<div style="margin-top:8px">' + (lAns === q[2] ? '🎉 Correct! ' : '❌ Wrong. ') + q[3] + '</div>' : '') +
      (lAns >= 0 || p[l.id] ? '<div class="row" style="margin-top:10px">' + (i + 1 < LESSONS.length ? '<button class="bt" id="l-next">Next lesson →</button>' : '<button class="bt" id="l-list2">Go to Practice →</button>') + '</div>' : '') + '</div>';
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
      box('🌱 SIP / compounding calculator', '<div class="row"><label>Monthly SIP (₹)<input id="sp-m" type="number" value="1000"></label><label>Years<input id="sp-y" type="number" value="10"></label></div><div class="row" style="margin-top:8px"><label>Assumed return % (per year)<input id="sp-r" type="number" step="0.5" value="10"></label></div><div id="sp-o" style="margin-top:10px"></div><small style="opacity:.7">The return is just an assumed example; real returns can differ, and you can lose money too.</small>') +
      box('✅ Pre-trade checklist', '<label class="ck"><input type="checkbox"> Have I written my plan (what, why)?</label><label class="ck"><input type="checkbox"> Are entry, stop-loss and target decided?</label><label class="ck"><input type="checkbox"> Risk:Reward at least 1:2?</label><label class="ck"><input type="checkbox"> Risk below 1-2% of capital?</label><label class="ck"><input type="checkbox"> Is this not borrowed money or study money?</label><label class="ck"><input type="checkbox"> Am I calm (no FOMO/anger)?</label><div id="ck-o" style="margin-top:8px;font-weight:700"></div>') +
      box('📓 Trade Journal', journalHtml()) +
      box('📈 Expectancy calculator', '<div class="row"><label>Win rate %<input id="ex-w" type="number" value="45"></label><label>Avg win ₹<input id="ex-a" type="number" value="300"></label><label>Avg loss ₹<input id="ex-l" type="number" value="150"></label></div><div id="ex-o" style="margin-top:10px"></div>') +
      box('📉 Drawdown recovery', '<div class="row"><label>How much % fall<input id="dd-p" type="number" value="30"></label></div><div id="dd-o" style="margin-top:10px"></div>') +
      box('⚖️ Risk : Reward', '<div class="row"><label>Entry ₹<input id="rr-e" type="number" step="0.05" value="100"></label><label>SL ₹<input id="rr-s" type="number" step="0.05" value="97"></label><label>Target ₹<input id="rr-t" type="number" step="0.05" value="106"></label></div><div id="rr-o" style="margin-top:10px"></div>');
  }
  var JK = 'sp_trade_journal_v1';
  function jload() { try { return JSON.parse(localStorage.getItem(JK)) || []; } catch (e) { return []; } }
  function jsave(a) { try { localStorage.setItem(JK, JSON.stringify(a)); } catch (e) {} }
  function journalHtml() {
    var a = jload(), tot = a.reduce(function (t, x) { return t + x.pl; }, 0);
    return '<div class="row"><label>Stock / name<input id="j-n" type="text" placeholder="e.g. NIFTY"></label><label>P&amp;L ₹ (+/-)<input id="j-p" type="number" placeholder="-100 or 250"></label></div><label style="display:block;margin-top:8px">What did I learn / how did it feel?<input id="j-t" type="text" placeholder="Did I follow my plan? Was it FOMO?"></label><button class="bt" id="j-add" style="margin-top:8px">Save</button>' +
      '<div style="margin-top:10px"><b>Total: <span class="' + (tot >= 0 ? 'up' : 'dn') + '">' + (tot >= 0 ? '+' : '') + inrf(tot) + '</span></b> · ' + a.length + ' entries</div>' +
      a.slice(0, 6).map(function (x, i) { return '<div class="kv"><span>' + esc(x.n || '-') + ' <small style="opacity:.7">' + esc(x.t || '') + '</small></span><b class="' + (x.pl >= 0 ? 'up' : 'dn') + '">' + (x.pl >= 0 ? '+' : '') + inrf(x.pl) + ' <a href="#" data-jd="' + i + '" style="color:#f87171;text-decoration:none">✕</a></b></div>'; }).join('');
  }
  function bindTools() {
    var gg = function (i) { return document.getElementById(i); };
    gg('j-add').onclick = function () { var p = parseFloat(gg('j-p').value); if (isNaN(p)) { gg('j-p').focus(); return; } var a = jload(); a.unshift({ n: gg('j-n').value.trim(), pl: p, t: gg('j-t').value.trim(), at: Date.now() }); jsave(a); draw(); };
    Array.prototype.forEach.call(ov.querySelectorAll('[data-jd]'), function (el) { el.onclick = function (e) { e.preventDefault(); var a = jload(); a.splice(+el.dataset.jd, 1); jsave(a); draw(); }; });
    var cks = ov.querySelectorAll('.ck input'), co = gg('ck-o');
    function ckU() { var n = Array.prototype.filter.call(cks, function (c) { return c.checked; }).length; co.innerHTML = n === cks.length ? '<span class="up">✅ All good. Stick to your plan.</span>' : '<span class="dn">' + n + ' / ' + cks.length + ' complete. Do not trade until the rest are done.</span>'; }
    Array.prototype.forEach.call(cks, function (c) { c.onchange = ckU; }); ckU();
    var $ = function (i) { return +document.getElementById(i).value || 0; }, set = function (i, h) { document.getElementById(i).innerHTML = h; };
    function ps() { var c = $('ps-c'), r = $('ps-r'), e = $('ps-e'), s = $('ps-s'), risk = c * r / 100, d = Math.abs(e - s); if (!d) return set('ps-o', 'Keep entry and SL different.'); var q = Math.floor(risk / d); set('ps-o', '<div class="kv"><span>Max loss (risk)</span><b>' + inrf(risk) + '</b></div><div class="kv"><span>Quantity</span><b class="up">' + q + ' shares</b></div><div class="kv"><span>Full position</span><b>' + inrf(q * e) + '</b></div>' + (q * e > c ? '<div class="dn" style="margin-top:6px">⚠️ Position is bigger than your capital, so it needs leverage. Keep it smaller.</div>' : '')); }
    function sp() { var m = $('sp-m'), y = $('sp-y'), r = $('sp-r') / 100 / 12, n = y * 12, fv = r ? m * ((Math.pow(1 + r, n) - 1) / r) * (1 + r) : m * n, inv = m * n; set('sp-o', '<div class="kv"><span>You invested</span><b>' + inrf(inv) + '</b></div><div class="kv"><span>Assumed value</span><b class="up">' + inrf(fv) + '</b></div><div class="kv"><span>Assumed gain</span><b>' + inrf(fv - inv) + '</b></div><div style="height:12px;border-radius:6px;background:#ffffff22;margin-top:8px;overflow:hidden"><i style="display:block;height:100%;width:' + Math.min(100, inv / fv * 100) + '%;background:#fbbf24"></i></div><small>Yellow part = your money, the rest = assumed growth.</small>'); }
    function ex() { var w = $('ex-w') / 100, a = $('ex-a'), l = $('ex-l'), e = w * a - (1 - w) * l; set('ex-o', '<div class="kv"><span>Expectancy / trade</span><b class="' + (e >= 0 ? 'up' : 'dn') + '">' + (e >= 0 ? '+' : '') + inrf(e) + '</b></div><div class="kv"><span>In 100 trades</span><b>' + (e >= 0 ? '+' : '') + inrf(e * 100) + '</b></div><div>' + (e > 0 ? '✅ Positive: the system can work over the long run (if you follow the rules).' : '⚠️ Negative: this system will lose money over the long run. Change the win rate or R:R.') + '</div>'); }
    function dd() { var p = Math.min(99, $('dd-p')), need = p / (100 - p) * 100; set('dd-o', '<div class="kv"><span>Gain needed to recover</span><b class="dn">' + need.toFixed(1) + '%</b></div><small>That is why you keep losses small.</small>'); }
    function rr() { var e = $('rr-e'), s = $('rr-s'), t = $('rr-t'), risk = Math.abs(e - s), rw = Math.abs(t - e); if (!risk) return set('rr-o', 'Keep SL different from entry.'); var x = rw / risk; set('rr-o', '<div class="kv"><span>Risk : Reward</span><b class="' + (x >= 2 ? 'up' : 'dn') + '">1 : ' + x.toFixed(2) + '</b></div><div>' + (x >= 2 ? '✅ Good setup (1:2 or better).' : '⚠️ Reward is low. Look for at least 1:2.') + '</div>'); }
    [['ps-c', 'ps-r', 'ps-e', 'ps-s'], ['sp-m', 'sp-y', 'sp-r'], ['rr-e', 'rr-s', 'rr-t'], ['ex-w', 'ex-a', 'ex-l'], ['dd-p']].forEach(function (ids, k) { ids.forEach(function (i) { document.getElementById(i).oninput = [ps, sp, rr, ex, dd][k]; }); }); ps(); sp(); rr(); ex(); dd();
  }
  var WORDS = [['Bull / Bullish', 'Expecting the market to go up. A bull thrusts its horns upward.'], ['Bear / Bearish', 'Expecting the market to fall. A bear swipes its paw downward.'], ['Nifty 50', 'Index of India\'s top 50 big companies. A thermometer for "how the market moved".'], ['Sensex', 'Index of the top 30 companies on the BSE.'], ['Demat account', 'A digital locker to hold shares.'], ['Broker', 'The app/company through which you buy and sell (Zerodha, Groww, Upstox...).'], ['Intraday', 'Buying and selling on the same day.'], ['Delivery', 'Buying a share and holding it for days/years.'], ['Long / Short', 'Long = buy low, sell high. Short = sell high, buy low (profit when price falls).'], ['Stop-loss (SL)', 'A pre-decided level where you cut your loss and exit. The most important tool.'], ['Target', 'The price where you will book profit.'], ['Risk : Reward', 'How much you are ready to lose vs how much you plan to earn. 1:2 means a ₹2 target for ₹1 of risk.'], ['Leverage / Margin', 'Like borrowing from your broker so you can take a bigger trade. Profits and losses are both multiplied. Dangerous for beginners.'], ['F&O (Futures, Options)', 'Derivatives. This is where most people lose money. Stay away at the start.'], ['P&L', 'Profit and Loss, i.e. gain or loss.'], ['Volatility', 'How fast price moves up and down.'], ['IPO', 'A company sells shares to the public for the first time.'], ['SIP', 'Investing a small fixed amount in a mutual fund every month.'], ['Mutual Fund / Index Fund', 'Many people\'s money pooled together, managed by an expert or following an index. The safest route for beginners.'], ['Circuit', 'Price cannot move above/below a set limit in one day.'], ['Market cap', 'Total value of the company = share price × total shares.'], ['EPS', 'Earnings Per Share: profit per share.'], ['P/E ratio', 'Price ÷ EPS. How many years of profit you are paying for the share price.'], ['Moving Average', 'Average price of the last few days; shows the trend smoothly.'], ['RSI', 'A 0-100 indicator. Above 70 is overbought, below 30 is oversold.'], ['Square-off', 'Closing an open position.'], ['Large / Mid / Small cap', 'Groups by company size. Small caps carry more risk.'], ['Dividend', 'The part of a company\'s profit paid to shareholders.'], ['Breakout', 'Price moving out above resistance.'], ['FOMO', 'Fear Of Missing Out: jumping in without thinking after seeing everyone earn. The no.1 cause of losses.']];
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
    if (q < 1 || q * sim.p > sim.bal * 5) { msg = 'Enter a valid quantity.'; return draw(); }
    sim.pos = dir; sim.ent = sim.p; sim.qty = q; sim.rp = slp ? slp * sim.p * q / sim.bal : 0; sim.hasSL = !!slp;
    sim.sl = slp ? sim.p * (1 - dir * slp / 100) : 0; sim.tg = slp ? sim.p * (1 + dir * slp * 2 / 100) : 0;
    msg = slp ? 'Trade opened. Stop-loss ' + slp + '% and target 2x (1:2) are set automatically.' : '⚠️ Trade without a stop-loss! This is a mistake.'; saveSim();
  }
  function closePos(why) { var r = pnl(); sim.bal += r; sim.trades++; if (r > 0) sim.wins++; var good = sim.hasSL && sim.rp <= 2; sim.good = (sim.good || 0) + (good ? 1 : 0); var coach = !sim.hasSL ? ' ⚠️ no SL' : sim.rp > 2 ? ' ⚠️ risk ' + sim.rp.toFixed(1) + '% (too high)' : ' ✔ disciplined'; sim.hist.unshift((r >= 0 ? '+' : '') + inr(r) + ' (' + (why || 'closed') + ')' + coach); sim.hist = sim.hist.slice(0, 8); msg = (r >= 0 ? '✅ Profit ' : '❌ Loss ') + inr(Math.abs(r)) + ' · ' + (why || 'closed') + '. ' + (!sim.hasSL ? 'Coach: a trade without a stop-loss is a mistake, even if it made a profit.' : sim.rp > 2 ? 'Coach: risk was above 1-2%, keep the quantity lower.' : 'Coach: nice! Both SL and risk were right.'); sim.pos = 0; sim.qty = 0; sim.sl = sim.tg = 0; saveSim(); }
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
    return '<div class="cd warn" style="padding:10px;font-size:13px">🎮 This is <b>fake money</b> and the price is randomly generated. Practice to learn how the real market works, not a guarantee of profit.</div>' +
      '<div class="row" style="margin:8px 0">' + [['easy', '🐢 Easy'], ['normal', '⚖️ Normal'], ['wild', '🌪️ Volatile']].map(function (d) { return '<button class="tb' + (diff() === d[0] ? ' on' : '') + '" data-df="' + d[0] + '" style="text-align:center">' + d[1] + '</button>'; }).join('') + '</div><canvas id="tr-cv"></canvas>' +
      '<div class="cd"><div class="kv"><span>Balance</span><b>' + inr(sim.bal) + '</b></div><div class="kv"><span>Equity (live)</span><b class="' + (eq >= sim.bal ? 'up' : 'dn') + '">' + inr(eq) + '</b></div><div class="kv"><span>Open P&amp;L</span><b class="pl ' + (r >= 0 ? 'up' : 'dn') + '">' + (r >= 0 ? '+' : '') + inr(r) + '</b></div><div class="kv"><span>Trades / Win rate</span><b>' + sim.trades + ' / ' + wr + '%</b></div><div class="kv"><span>Disciplined trades (SL + risk ≤2%)</span><b>' + (sim.good || 0) + ' / ' + sim.trades + '</b></div></div>' +
      '<div class="cd"><div class="row"><label>Quantity<br><input id="tr-q" type="number" min="1" value="' + (sim.qty || 100) + '" style="width:100%;padding:9px;border-radius:10px;border:1px solid #ffffff33;background:#0003;color:#fff"></label><label>Stop-loss %<br><input id="tr-sl" type="number" min="0" step="0.5" value="1" style="width:100%;padding:9px;border-radius:10px;border:1px solid #ffffff33;background:#0003;color:#fff"></label></div>' +
      '<div class="row" style="margin-top:10px"><button class="bt g" id="tr-buy"' + (sim.pos ? ' disabled' : '') + '>BUY (Long)</button><button class="bt r" id="tr-sell"' + (sim.pos ? ' disabled' : '') + '>SELL (Short)</button><button class="bt" id="tr-close"' + (sim.pos ? '' : ' disabled') + '>Close</button></div>' +
      '<div style="margin-top:10px;font-size:14px;min-height:20px">' + esc(msg) + '</div></div>' +
      '<div class="cd"><h2>Past trades</h2>' + (sim.hist.length ? sim.hist.map(function (h) { return '<div class="kv"><span>' + esc(h) + '</span></div>'; }).join('') : 'No trades yet.') + '<div style="margin-top:10px"><button class="bt o" id="tr-reset">🔄 Reset (₹1,00,000)</button></div></div>';
  }
  function loadSimFull() { var s = loadSim(); newSim(); if (s) { sim.bal = s.bal; sim.pos = s.pos; sim.ent = s.ent; sim.qty = s.qty; sim.sl = s.sl; sim.tg = s.tg; sim.trades = s.trades; sim.wins = s.wins; sim.hist = s.hist || []; sim.good = s.good || 0; } return sim; }
  function bindSim() {
    var g = function (i) { return document.getElementById(i); };
    Array.prototype.forEach.call(ov.querySelectorAll('[data-df]'), function (b) { b.onclick = function () { try { localStorage.setItem(DK, b.dataset.df); } catch (e) {} msg = 'Difficulty: ' + b.textContent; draw(); }; });
    g('tr-buy').onclick = function () { openPos(1); draw(); }; g('tr-sell').onclick = function () { openPos(-1); draw(); };
    g('tr-close').onclick = function () { closePos(); draw(); };
    g('tr-reset').onclick = function () { if (confirm('Reset the simulator?')) { try { localStorage.removeItem(KEY); } catch (e) {} sim = null; msg = ''; sim = loadSimFull(); draw(); } };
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
    ['What does a stop-loss do?', ['Increase profit', 'Cap your loss at a set limit', 'Save tax', 'Pay fees to the broker'], 1, 'An SL is a pre-decided exit that protects you from a big loss.'],
    ['What does a green candle mean?', ['Close is above Open', 'Close is below Open', 'Volume is zero', 'Market is closed'], 0, 'Green = price rose in that period (Close > Open).'],
    ['₹20,000 capital, 1% risk rule. What is the maximum risk on one trade?', ['₹2,000', '₹200', '₹20', '₹5,000'], 1, '1% of 20,000 = ₹200.'],
    ['Which route is the least risky for a beginner?', ['Intraday F&O', 'Leverage trading', 'Index fund SIP', 'Telegram tips'], 2, 'An index fund SIP is long-term and diversified.'],
    ['If you lose 50%, how much must you gain to get back to even?', ['50%', '75%', '100%', '25%'], 2, '₹100 → ₹50. To turn ₹50 back into ₹100 you need a 100% gain.'],
    ['What should you do if you get a "sure-shot 100% return" tip?', ['Invest money right away', 'Tell your friends too', 'Treat it as a scam and stay away', 'Use leverage'], 2, 'There are no guarantees in the market. Most such tips are fraud.'],
    ['What is resistance?', ['A level where price keeps stalling and then falls', 'A level where price always goes up', 'A broker charge', 'Dividend'], 0, 'Resistance is like a ceiling that holds price back.'],
    ['What does a Risk:Reward of 1:2 mean?', ['Risk ₹2 for a ₹1 target', 'Risk ₹1 for a ₹2 target', 'Both are equal', 'No SL'], 1, 'A plan to risk ₹1 to earn ₹2.']
  ];
  LESSONS.forEach(function (l) { Q.push(l.q); });
  var QALL = Q.slice(); function pick10() { var a = QALL.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } Q = a.slice(0, 10); }
  pick10();
  var qs = { i: 0, s: 0, ans: -1 };
  function quiz() {
    if (qs.i >= Q.length) { var best = 0; try { best = Math.max(+localStorage.getItem(QK) || 0, qs.s); localStorage.setItem(QK, best); } catch (e) {} return '<div class="cd ok" style="text-align:center"><h2>Score: ' + qs.s + ' / ' + Q.length + '</h2>Best: ' + best + '<br>' + (qs.s >= 7 ? 'Well done! Your basics are clear. 🎉' : 'Re-read the Basics and Risk sections.') + '<div style="margin-top:12px"><button class="bt" id="q-again">Try again</button></div></div>'; }
    var q = Q[qs.i];
    return '<div class="cd"><small style="color:#93c5fd">Question ' + (qs.i + 1) + ' / ' + Q.length + '</small><h2>' + esc(q[0]) + '</h2>' + q[1].map(function (o, i) { var c = qs.ans < 0 ? '' : i === q[2] ? ' y' : i === qs.ans ? ' n' : ''; return '<button class="qo' + c + '" data-o="' + i + '">' + esc(o) + '</button>'; }).join('') +
      (qs.ans >= 0 ? '<div style="margin-top:8px">' + esc(q[3]) + '</div><div style="margin-top:10px"><button class="bt" id="q-next">Next →</button></div>' : '') + '</div>';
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
    { t: 'Money and Shares', ic: '🌱', goal: 'Understand what a share is and why the market moves up and down.', steps: [{ k: 'les', id: 'l1' }, { k: 'chk', id: 'l1' }, { k: 'les', id: 'l2' }, { k: 'chk', id: 'l2' }, { k: 'task', id: 'd1' }] },
    { t: 'The Market and Getting Started', ic: '🏪', goal: 'Market timings, Nifty/Sensex, and understanding Demat/brokers.', steps: [{ k: 'les', id: 'l3' }, { k: 'chk', id: 'l3' }, { k: 'les', id: 'l4' }, { k: 'chk', id: 'l4' }, { k: 'task', id: 'd2' }] },
    { t: 'Reading Charts', ic: '🕯️', goal: 'Recognize candles, trends, support and resistance.', steps: [{ k: 'les', id: 'l5' }, { k: 'chk', id: 'l5' }, { k: 'les', id: 'l6' }, { k: 'chk', id: 'l6' }, { k: 'task', id: 'd3' }] },
    { t: 'Orders and Risk', ic: '🛡️', goal: 'Learn stop-loss, order types and position sizing.', steps: [{ k: 'les', id: 'l7' }, { k: 'chk', id: 'l7' }, { k: 'les', id: 'l8' }, { k: 'chk', id: 'l8' }, { k: 'task', id: 'd4' }] },
    { t: 'Mindset and Scams', ic: '🧠', goal: 'Control your emotions and spot scams.', steps: [{ k: 'les', id: 'l9' }, { k: 'chk', id: 'l9' }, { k: 'les', id: 'l10' }, { k: 'chk', id: 'l10' }, { k: 'task', id: 'd5' }] },
    { t: 'Analysis Tools', ic: '🔍', goal: 'A basic company check, plus MA/RSI.', steps: [{ k: 'les', id: 'l13' }, { k: 'chk', id: 'l13' }, { k: 'les', id: 'l14' }, { k: 'chk', id: 'l14' }, { k: 'task', id: 'd6' }] },
    { t: 'Plan and Final Test', ic: '🏆', goal: 'Build your plan and take the final test. Pass to earn a certificate.', steps: [{ k: 'les', id: 'l17' }, { k: 'chk', id: 'l17' }, { k: 'task', id: 'd7' }] }
  ];
  var RECAP = [['Share = a small piece of a company; price moves with demand and supply', 'Inflation reduces the value of money', 'Risk is always there'], ['Market hours 9:15-3:30, Mon-Fri', 'Nifty/Sensex are the market thermometer', 'You need a Demat + a SEBI-registered broker'], ['Candle = Open, High, Low, Close', 'Go with the trend', 'Support = floor, Resistance = ceiling'], ['Always use a stop-loss', 'Risk no more than 1-2%, R:R at least 1:2', 'Quantity = risk ÷ (entry - SL)'], ['FOMO and greed are the biggest enemies', '"Guaranteed return" = scam', 'Never share your OTP/password'], ['Check a company basically with P/E, EPS, debt', 'MA smooths the trend, RSI 70/30', 'Indicators look at the past, no guarantee'], ['Write a plan before every trade', 'Catch your mistakes through a journal', 'Studies first, learning trading later']];
  var TIPS = ['Protect first, earn later. Keep your losses small.', 'Never put money into something you do not understand.', 'Never put all your money in one trade.', 'Write a plan, then follow it.', 'The market will open tomorrow too. What is the hurry?', 'Trust your own understanding, not tips.', 'A stop-loss is your seat belt.', 'A trade taken in anger costs the most.', 'Small start, long journey.', 'Your studies are your biggest investment.'];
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
    var n = streak(w), tipc = box('💡 Tip of the day', TIPS[Math.floor(Date.now() / 86400000) % TIPS.length]), o = box('', '<div style="text-align:center"><b style="font-size:19px;color:#fcd34d">7-Day Trading Course ⏱️</b><div style="margin:6px 0 10px;font-size:14px">Just <b>10 minutes</b> a day. The timer starts the moment you press Start. From basics to top-notch.</div><div style="display:flex;gap:6px;justify-content:center">' + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return '<span style="width:34px;height:34px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-weight:800;background:' + (w.done['d' + i] ? '#22c55e;color:#04210f' : '#ffffff1c') + '">' + (i + 1) + '</span>'; }).join('') + '</div><div style="font-size:13px;margin-top:8px">' + n + ' / 7 days complete</div></div>', 'ok');
    o += tipc;
    if (n === 7) o += w.done.cert ? certHtml(w) : '';
    DAYS.forEach(function (d, i) {
      var st = dayStatus(w, i), sub = st === 'done' ? 'Complete ✅ (' + Math.max(1, Math.round((w.done['d' + i].secs || 0) / 60)) + ' min)' : st === 'lock' ? '🔒 Complete Day ' + i + ' first' : st === 'wait' ? '⏳ Unlocks tomorrow (one day at a time)' : '10 min · ' + d.goal;
      o += '<button class="lc wd" data-d="' + i + '" style="' + (st === 'lock' ? 'opacity:.5' : '') + '"><span style="font-size:26px">' + d.ic + '</span><span style="flex:1;text-align:left"><b>Day ' + (i + 1) + ': ' + d.t + '</b><br><small style="opacity:.75">' + sub + '</small></span><span>' + (st === 'done' ? '✅' : st === 'open' ? '▶' : st === 'wait' ? '⏳' : '🔒') + '</span></button>';
    });
    return o;
  }
  function celebView(w) {
    var i = wst.cdone, d = DAYS[i], rec = w.done['d' + i], mins = Math.max(1, Math.round((rec.secs || 0) / 60)), n = streak(w);
    return '<canvas id="cf" style="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:5;background:transparent;height:100%;border-radius:0"></canvas>' +
      '<div class="cd ok" style="text-align:center"><div style="font-size:54px">' + (i === 6 ? '🏆' : '🎉') + '</div><b style="font-size:22px;color:#fcd34d">Day ' + (i + 1) + ' complete!</b><div style="margin:6px 0">' + d.t + '</div><div class="row" style="margin-top:10px"><div><b style="font-size:22px">' + mins + ' min</b><br><small>time spent</small></div><div><b style="font-size:22px">' + n + ' / 7</b><br><small>days complete</small></div><div><b style="font-size:22px">🔥 ' + n + '</b><br><small>streak</small></div></div></div>' +
      '<div class="cd"><h2>📌 3 takeaways for today</h2>' + RECAP[i].map(function (x) { return '<div class="kv"><span>✔ ' + x + '</span></div>'; }).join('') + '</div>' +
      (i === 6 ? certHtml(w) : '<div class="cd" style="text-align:center">Next: <b>Day ' + (i + 2) + ' · ' + DAYS[i + 1].t + '</b><br><small>Unlocks tomorrow. Come back! ⏰</small></div>') +
      '<button class="bt" id="cel-ok" style="width:100%">Got it →</button>';
  }
  function confetti() {
    var c = document.getElementById('cf'); if (!c) return; c.width = innerWidth; c.height = innerHeight; var x = c.getContext('2d'), P = [], cols = ['#fcd34d', '#22c55e', '#38bdf8', '#f472b6', '#a78bfa'];
    for (var i = 0; i < 140; i++) P.push({ x: Math.random() * c.width, y: -Math.random() * c.height * .6, vx: (Math.random() - .5) * 3, vy: 2 + Math.random() * 4, r: 4 + Math.random() * 5, c: cols[i % 5], a: Math.random() * 6 });
    var t0 = Date.now(); (function f() { if (!document.getElementById('cf') || Date.now() - t0 > 3500) { if (document.getElementById('cf')) x.clearRect(0, 0, c.width, c.height); return; } x.clearRect(0, 0, c.width, c.height); P.forEach(function (p) { p.x += p.vx; p.y += p.vy; p.a += .15; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); x.restore(); }); requestAnimationFrame(f); })();
  }
  function certHtml(w) {
    var dt = new Date(w.done.cert.at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
    return '<div class="cd" style="text-align:center;border:2px solid #fcd34d;background:linear-gradient(135deg,#3b2a05,#1a1203)"><div style="font-size:42px">🏆</div><b style="font-size:20px;color:#fcd34d">Trading Basics Certificate</b><div style="margin:6px 0">Completed the Sunny Prep 7-Day Course</div><div style="font-size:13px;opacity:.8">' + dt + ' · Final score ' + w.done.cert.score + '/10</div></div>';
  }
  function dayView(w) {
    var d = DAYS[wst.day], r = w.run && w.run.day === wst.day ? w.run : null, total = d.steps.length, s = d.steps[wst.step];
    var head = '<button class="bt o" id="wk-back" style="margin:6px 0">← 7-Day</button><div class="cd" style="margin:8px 0"><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:17px">' + d.ic + ' Day ' + (wst.day + 1) + ': ' + d.t + '</b><span id="wk-t" style="font-family:monospace;font-size:24px;font-weight:900;color:#fcd34d">' + fmt(DAYMIN * 60 - elapsed(r)) + '</span></div><div style="height:8px;border-radius:5px;background:#ffffff22;margin-top:8px;overflow:hidden"><i id="wk-bar" style="display:block;height:100%;width:' + Math.min(100, elapsed(r) / (DAYMIN * 6)) + '%;background:linear-gradient(90deg,#22c55e,#fcd34d)"></i></div><div style="display:flex;justify-content:space-between;font-size:12px;margin-top:5px;opacity:.8"><span>Step ' + Math.min(wst.step + 1, total) + ' / ' + total + '</span><span id="wk-msg"></span></div></div>';
    if (!r) {
      return head + '<div class="cd" style="text-align:center"><div style="font-size:15px;margin-bottom:10px">' + d.goal + '</div><div style="font-size:13px;opacity:.8;margin-bottom:12px">Pressing Start begins a 10-minute timer. ' + total + ' short steps.</div><button class="bt g" id="wk-start" style="font-size:18px;padding:14px 26px">▶ Start (10:00)</button></div>';
    }
    var paused = !r.at, body = '';
    if (s.k === 'les') body = lessonById(s.id).h();
    else if (s.k === 'chk') { var l = lessonById(s.id), q = l.q; body = '<div class="cd"><h2>✅ Got it? One question</h2><div style="margin-bottom:6px">' + q[0] + '</div>' + q[1].map(function (o, k) { var c = wst.ans < 0 ? '' : k === q[2] ? ' y' : k === wst.ans ? ' n' : ''; return '<button class="qo' + c + '" data-wo="' + k + '">' + o + '</button>'; }).join('') + (wst.ans >= 0 ? '<div style="margin-top:8px">' + (wst.ans === q[2] ? '🎉 Correct! ' : '❌ Wrong. ') + q[3] + '</div>' : '') + '</div>'; }
    else body = taskHtml(s.id, w);
    var last = wst.step >= total - 1, ok = s.k === 'chk' ? wst.ans >= 0 : s.k === 'task' ? taskOk(s.id) : true;
    var nav = '<div class="row" style="margin:10px 0 4px"><button class="bt o" id="wk-pause" style="flex:0 0 120px">' + (paused ? '▶ Resume' : '⏸ Pause') + '</button>' + (last ? '<button class="bt g" id="wk-fin"' + (ok ? '' : ' disabled') + '>🎯 Complete the day</button>' : '<button class="bt" id="wk-next"' + (ok ? '' : ' disabled') + '>Next →</button>') + '</div>';
    return head + (paused ? '<div class="cd warn">⏸ The timer is paused. Press Resume.</div>' : '') + body + nav;
  }
  // tasks
  function taskHtml(id, w) {
    var t = wst.tAns;
    if (id === 'd1') return box('✍️ Task: Write your thoughts', 'Write the names of <b>3 companies/brands</b> you use every day (like Jio, Maggi, Tata). Think about it: their shares can be bought and sold too!<br><input id="t-d1" type="text" value="' + esc(t.d1 || '') + '" placeholder="Jio, Maggi, Tata..." style="margin-top:8px">');
    if (id === 'd2') return box('☑️ Task: Broker checklist', 'To pick a good broker, you need to check all of this. Read and tick:' + ['SEBI registered (check the number on the SEBI site)', 'Fees/brokerage are clearly stated', 'The app has good reviews', 'Never asks for your OTP/password', 'If you are not 18 yet: the account can only be opened with your parents'].map(function (x, i) { return '<label class="ck"><input type="checkbox" data-tc="d2_' + i + '"' + (t['d2_' + i] ? ' checked' : '') + '> ' + x + '</label>'; }).join(''));
    if (id === 'd3') { var Pt = [['Hammer', [[60, 62, 10, 63]]], ['Doji', [[50, 80, 20, 51]]], ['Bullish engulfing', [[60, 62, 40, 42], [38, 70, 36, 68]]]]; var names = ['Hammer', 'Doji', 'Bullish engulfing'];
      return box('🎯 Task: Identify', 'Here are 3 candle patterns. Pick the correct name for each.' + [2, 0, 1].map(function (pi, qi) { return '<div style="margin:10px 0">' + svgCandles(Pt[pi][1], 200, 100) + '<div class="row" style="margin-top:6px">' + names.map(function (nm) { var sel = t['d3_' + qi], cl = sel == null ? '' : nm === Pt[pi][0] && sel === nm ? ' y' : sel === nm ? ' n' : ''; return '<button class="qo' + cl + '" data-tp="d3_' + qi + '|' + nm + '|' + Pt[pi][0] + '" style="width:auto;flex:1">' + nm + '</button>'; }).join('') + '</div></div>'; }).join('')); }
    if (id === 'd4') return box('🧮 Task: Position size', '<b>Capital ₹20,000, risk 1%, entry ₹80, stop-loss ₹76.</b> How many shares should you buy?<br><input id="t-d4" type="number" value="' + (t.d4 || '') + '" placeholder="shares" style="margin-top:8px"><div id="t-d4o" style="margin-top:6px;font-weight:700">' + (t.d4 === '50' || +t.d4 === 50 ? '<span class="up">✅ Correct! 200 ÷ 4 = 50 shares</span>' : t.d4 ? '<span class="dn">Try again. Hint: risk ₹200 ÷ (80−76)</span>' : '') + '</div>');
    if (id === 'd5') { var M = [['"Bro, guaranteed 3x return, join the VIP group today, send ₹5,000"', true], ['Official SMS from the broker app: "Your KYC has been updated."', false], ['"Instagram page: Follow my tips, guaranteed ₹5,000 every day. Send your OTP to link your account."', true]];
      return box('🚨 Task: Scam or Safe?', 'Choose one for each message.' + M.map(function (m, i) { var sel = t['d5_' + i]; return '<div style="margin:10px 0;padding:10px;border-radius:12px;background:#0003">' + m[0] + '<div class="row" style="margin-top:6px"><button class="qo' + (sel == null ? '' : sel === true && m[1] ? ' y' : sel === true ? ' n' : '') + '" data-tp="d5_' + i + '|S|' + m[1] + '" style="flex:1">🚨 Scam</button><button class="qo' + (sel == null ? '' : sel === false && !m[1] ? ' y' : sel === false ? ' n' : '') + '" data-tp="d5_' + i + '|N|' + m[1] + '" style="flex:1">✅ Safe</button></div></div>'; }).join('')); }
    if (id === 'd6') return box('🔍 Task: Practice', 'Now take <b>1 trade with a stop-loss</b> in the Practice simulator (BUY or SELL, then close it). Come Back and press Resume in the "7-Day" tab. Once you have done it, tick the boxes below.<br><div style="margin:10px 0"><button class="bt o" id="wk-sim">🎮 Open Practice</button></div><label class="ck"><input type="checkbox" data-tc="d6_0"' + (t.d6_0 ? ' checked' : '') + '> I took 1 trade (with a stop-loss)</label><label class="ck"><input type="checkbox" data-tc="d6_1"' + (t.d6_1 ? ' checked' : '') + '> I looked at the candle trend</label>');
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
    if (e.i >= e.q.length) return box('🏁 Final test complete', '<div style="text-align:center;font-size:20px"><b>' + e.s + ' / 10</b><br>' + (e.s >= 7 ? '<span class="up">Pass! 🎉 Press "Complete the day" to get your certificate.</span>' : '<span class="dn">Pass mark is 7. Try again.</span><div style="margin-top:10px"><button class="bt" id="ex-again">Retake test</button></div>') + '</div>');
    var q = e.q[e.i];
    return box('🏁 Final test (' + (e.i + 1) + '/10)', '<div style="margin-bottom:6px"><b>' + esc(q[0]) + '</b></div>' + q[1].map(function (o, k) { var c = e.ans < 0 ? '' : k === q[2] ? ' y' : k === e.ans ? ' n' : ''; return '<button class="qo' + c + '" data-ex="' + k + '">' + esc(o) + '</button>'; }).join('') + (e.ans >= 0 ? '<div style="margin-top:8px">' + esc(q[3]) + '</div><div style="margin-top:8px"><button class="bt" id="ex-next">' + (e.i + 1 >= 10 ? 'See result' : 'Next question →') + '</button></div>' : ''));
  }
  function bindWeek() {
    var g = function (i) { return document.getElementById(i); }, w = wload();
    Array.prototype.forEach.call(ov.querySelectorAll('.wd'), function (b) { b.onclick = function () {
      var i = +b.dataset.d, st = dayStatus(w, i); if (st === 'lock') return;
      if (st === 'wait' && !confirm('The rule is one day at a time, but do you want to open the next day right now?')) return;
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
    var t4 = g('t-d4'); if (t4) t4.oninput = function () { wst.tAns.d4 = t4.value; save(); g('t-d4o').innerHTML = +t4.value === 50 ? '<span class="up">✅ Correct! 200 ÷ 4 = 50 shares</span>' : t4.value ? '<span class="dn">Try again. Hint: risk ₹200 ÷ (80−76)</span>' : ''; var f = g('wk-fin'), n = g('wk-next'); if (f) f.disabled = !taskOk('d4'); if (n) n.disabled = !taskOk('d4'); };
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
    if (r0 && r0.at) wtimer = setInterval(function () { if (!ov || sec !== 'week') return clearInterval(wtimer); var x = wload(), r = x.run; if (!r || !r.at) return; var rem = DAYMIN * 60 - elapsed(r), t = g('wk-t'), b = g('wk-bar'), m = g('wk-msg'); if (t) t.textContent = fmt(rem); if (b) b.style.width = Math.min(100, elapsed(r) / (DAYMIN * 6)) + '%'; if (m) m.textContent = rem <= 0 ? '⏰ 10 min are up! Finish this step and complete the Day' : ''; if (t && rem <= 60) t.style.color = '#f87171'; }, 500);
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
    return [['🌱', 'First Lesson', s.lessons >= 1], ['📚', '5 Lessons', s.lessons >= 5], ['🎓', 'Level 1 Complete', s.l1 >= s.tot1], ['🚀', 'Level 2 Complete', s.l2 >= s.tot2], ['⏱️', '3-Day Streak', s.days >= 3], ['🏆', '7-Day Course', s.cert], ['🎯', 'Scenario 8+', s.scb >= 8], ['🛡️', '10 Disciplined Trades', s.good >= 10], ['📓', '5 Journal Entries', s.jr >= 5], ['🧠', 'Quiz 9+/10', s.qb >= 9]];
  }
  function profileView() {
    var s = stats(), xp = xpOf(s), li = levelOf(xp), cur = LV[li], nx = LV[li + 1], pct = nx ? Math.round((xp - cur[0]) * 100 / (nx[0] - cur[0])) : 100, bs = badges(s), got = bs.filter(function (b) { return b[2]; }).length;
    return '<div class="cd ok" style="text-align:center"><div style="font-size:56px">' + cur[2] + '</div><b style="font-size:24px;color:#fcd34d">' + cur[1] + '</b><div style="margin:4px 0 10px;font-size:14px">Level ' + (li + 1) + ' · <b>' + xp + ' XP</b></div><div style="height:12px;border-radius:7px;background:#ffffff22;overflow:hidden"><i style="display:block;height:100%;width:' + pct + '%;background:linear-gradient(90deg,#22c55e,#fcd34d)"></i></div><div style="font-size:12px;margin-top:5px;opacity:.85">' + (nx ? 'Next: ' + nx[2] + ' ' + nx[1] + ' (' + (nx[0] - xp) + ' XP to go)' : 'Max level! 👑') + '</div><button class="bt" id="pf-share" style="margin-top:12px">📤 Create share card</button></div>' +
      '<div class="cd"><h2>📊 My progress</h2><div class="kv"><span>Lessons</span><b>' + s.lessons + ' / ' + LESSONS.length + '</b></div><div class="kv"><span>7-Day course</span><b>' + s.days + ' / 7' + (s.cert ? ' 🏆' : '') + '</b></div><div class="kv"><span>Scenario best</span><b>' + s.scb + ' / 10</b></div><div class="kv"><span>Practice: disciplined trades</span><b>' + s.good + ' / ' + s.trades + '</b></div><div class="kv"><span>Journal entries</span><b>' + s.jr + '</b></div><div class="kv"><span>Quiz best</span><b>' + s.qb + ' / 10</b></div></div>' +
      '<div class="cd"><h2>🏅 Badges (' + got + ' / ' + bs.length + ')</h2><div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px">' + bs.map(function (b) { return '<div style="padding:10px;border-radius:12px;text-align:center;background:' + (b[2] ? '#fcd34d22;border:1px solid #fcd34d88' : '#ffffff0a;border:1px solid #ffffff1a;opacity:.45') + '"><div style="font-size:28px;filter:' + (b[2] ? 'none' : 'grayscale(1)') + '">' + b[0] + '</div><div style="font-size:12px;font-weight:700">' + b[1] + '</div></div>'; }).join('') + '</div></div>' +
      '<div class="cd"><h2>⚡ How to earn XP</h2>Lesson +20 · Each day of the 7-Day course +50 · Certificate +200 · Each correct Scenario +15 · Disciplined trade +10 · Journal entry +5 · Quiz best ×5</div>';
  }
  function shareCard() {
    var s = stats(), xp = xpOf(s), li = levelOf(xp), cur = LV[li], bs = badges(s).filter(function (b) { return b[2]; }), c = document.createElement('canvas'); c.width = 1080; c.height = 1350; var x = c.getContext('2d');
    var gr = x.createLinearGradient(0, 0, 1080, 1350); gr.addColorStop(0, '#07101f'); gr.addColorStop(1, '#14301f'); x.fillStyle = gr; x.fillRect(0, 0, 1080, 1350);
    var rg = x.createRadialGradient(540, 520, 20, 540, 520, 600); rg.addColorStop(0, '#fcd34d55'); rg.addColorStop(1, '#0000'); x.fillStyle = rg; x.fillRect(0, 0, 1080, 1350);
    x.textAlign = 'center'; x.fillStyle = '#fcd34d'; x.font = '900 54px sans-serif'; x.fillText('SUNNY PREP · TRADING CORNER', 540, 110);
    x.font = '220px serif'; x.fillText(cur[2], 540, 420); x.fillStyle = '#fff'; x.font = '900 96px sans-serif'; x.fillText(cur[1], 540, 560); x.fillStyle = '#93c5fd'; x.font = '700 48px sans-serif'; x.fillText('Level ' + (li + 1) + '  •  ' + xp + ' XP', 540, 640);
    var st = [['Lessons', s.lessons + '/' + LESSONS.length], ['7-Day', s.days + '/7'], ['Scenario', s.scb + '/10']]; st.forEach(function (a, i) { var cx = 220 + i * 320; x.fillStyle = '#ffffff14'; x.fillRect(cx - 130, 720, 260, 170); x.fillStyle = '#fcd34d'; x.font = '900 64px sans-serif'; x.fillText(a[1], cx, 810); x.fillStyle = '#e5e7eb'; x.font = '600 34px sans-serif'; x.fillText(a[0], cx, 862); });
    x.font = '70px serif'; bs.slice(0, 8).forEach(function (b, i) { x.fillText(b[0], 140 + i * 115, 1010); });
    x.fillStyle = '#e5e7eb'; x.font = '600 38px sans-serif'; x.fillText(bs.length + ' badges unlocked', 540, 1090);
    x.fillStyle = '#fcd34d'; x.font = '900 42px sans-serif'; x.fillText('Learn with us 👇', 540, 1195); x.font = '800 36px sans-serif'; x.fillText('afmc-cbt.sunnyjaattttt.workers.dev', 540, 1250); x.fillStyle = '#9ca3af'; x.font = '500 28px sans-serif'; x.fillText('For education only. Not investment advice.', 540, 1305);
    return c;
  }
  function bindProfile() {
    var b = document.getElementById('pf-share'); if (!b) return;
    b.onclick = function () { var c = shareCard(); c.toBlob(function (bl) { var f; try { f = new File([bl], 'sunny-prep-trading.png', { type: 'image/png' }); } catch (e) {} if (f && navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ files: [f], text: 'My Sunny Prep Trading Corner progress 📈' }).catch(function () {}); } else { var a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = 'sunny-prep-trading.png'; document.body.appendChild(a); a.click(); a.remove(); } }, 'image/png'); };
  }
  // ---------- shell
  function draw(keep) {
    if (!ov) return; var sc = ov.scrollTop;
    var body = sec === 'me' ? profileView() : sec === 'scen' ? scenView() : sec === 'week' ? weekView() : sec === 'learn' ? (curL ? lessonView() : lessonsView()) : sec === 'words' ? words() : sec === 'tools' ? toolsView() : sec === 'sim' ? simView() : quiz();
    ov.innerHTML = '<div class="w"><div class="top"><button class="bk" id="tr-back">← Back</button><h1>📈 Trading Corner</h1><div class="tabs">' + SECS.map(function (s) { return '<button class="tb' + (s[0] === sec ? ' on' : '') + '" data-s="' + s[0] + '">' + s[1] + '</button>'; }).join('') + '</div></div>' + body +
      '<div style="font-size:11px;opacity:.6;margin-top:18px">For education only. This is not investment advice. Please talk to a SEBI-registered advisor before investing.</div></div>';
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
