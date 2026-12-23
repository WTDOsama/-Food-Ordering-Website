/* =========================================================
   🍔 طلباتي — تطبيق طلب طعام (واجهة أمامية بمحاكاة كاملة)
   البيانات تُحفظ في LocalStorage (محاكاة لقاعدة البيانات)
   ========================================================= */

/* ---------- البيانات الأساسية ---------- */
const CATEGORIES = [
  {id:'pizza',   name:'بيتزا',       emoji:'🍕'},
  {id:'burger',  name:'برجر',        emoji:'🍔'},
  {id:'sushi',   name:'سوشي',        emoji:'🍣'},
  {id:'arabic',  name:'مأكولات عربية', emoji:'🍢'},
  {id:'dessert', name:'حلويات',      emoji:'🍰'},
  {id:'drinks',  name:'مشروبات',     emoji:'🥤'},
];

const DEFAULT_FOODS = [
  {id:1, name:'بيتزا مارجريتا',      emoji:'🍕', price:12, cat:'pizza',  rest:'مطعم إيطاليا', desc:'صلصة طماطم، موزاريلا طازجة وريحان', rating:4.5, offer:true},
  {id:2, name:'بيتزا بيبروني',       emoji:'🍕', price:15, cat:'pizza',  rest:'مطعم إيطاليا', desc:'بيبروني حار مع طبقة مزدوجة من الجبن', rating:4.7},
  {id:3, name:'بيتزا الخضار',        emoji:'🍕', price:11, cat:'pizza',  rest:'مطعم إيطاليا', desc:'فلفل، زيتون، فطر وذرة', rating:4.2},
  {id:4, name:'برجر لحم كلاسيك',     emoji:'🍔', price:10, cat:'burger', rest:'برجر هاوس',  desc:'لحم بقري مشوي مع جبنة شيدر وصوص خاص', rating:4.8, offer:true},
  {id:5, name:'برجر دجاج مقرمش',     emoji:'🍔', price:9,  cat:'burger', rest:'برجر هاوس',  desc:'صدر دجاج مقرمش مع صوص الرانش', rating:4.4},
  {id:6, name:'برجر مزدوج',          emoji:'🍔', price:14, cat:'burger', rest:'برجر هاوس',  desc:'طبقتان من اللحم مع جبنة أمريكية', rating:4.9},
  {id:7, name:'سوشي سلمون',          emoji:'🍣', price:18, cat:'sushi',  rest:'طوكيو سوشي', desc:'سلمون طازج مع أرز سوشي وصوص الصويا', rating:4.6},
  {id:8, name:'سوشي تونة',           emoji:'🍣', price:16, cat:'sushi',  rest:'طوكيو سوشي', desc:'تونة حمراء طازجة مع الواسابي', rating:4.3},
  {id:9, name:'كومبو سوشي ميكس',     emoji:'🍱', price:25, cat:'sushi',  rest:'طوكيو سوشي', desc:'تشكيلة 24 قطعة تناسب شخصين', rating:4.7},
  {id:10,name:'شاورما دجاج',         emoji:'🌯', price:6,  cat:'arabic', rest:'الضيافة الشرقية', desc:'دجاج متبل مع ثومية وبطاطس', rating:4.8, offer:true},
  {id:11,name:'كباب لحم',            emoji:'🍢', price:13, cat:'arabic', rest:'الضيافة الشرقية', desc:'كباب مشوي على الفحم مع أرز وسلطات', rating:4.6},
  {id:12,name:'مندي دجاج',           emoji:'🍗', price:11, cat:'arabic', rest:'الضيافة الشرقية', desc:'دجاج مندي تقليدي مع أرز مبهّر', rating:4.5},
  {id:13,name:'كنافة نابلسية',       emoji:'🍰', price:7,  cat:'dessert',rest:'حلويات الشرق', desc:'كنافة بجبنة عكاوي وقطر الورد', rating:4.9},
  {id:14,name:'تشيز كيك التوت',      emoji:'🍰', price:8,  cat:'dessert',rest:'حلويات الشرق', desc:'تشيز كيك كريمي مع صوص التوت البري', rating:4.4},
  {id:15,name:'أم علي',             emoji:'🥧', price:6,  cat:'dessert',rest:'حلويات الشرق', desc:'حلوى شرقية دافئة بالمكسرات والقشطة', rating:4.7},
  {id:16,name:'عصير مانجو طازج',     emoji:'🥤', price:4,  cat:'drinks', rest:'عصير بار',   desc:'مانجو طبيعي 100٪ بدون سكر مضاف', rating:4.5},
  {id:17,name:'ميلك شيك أوريو',      emoji:'🥛', price:6,  cat:'drinks', rest:'عصير بار',   desc:'حليب مخفوق مع أوريو وكريمة', rating:4.6},
  {id:18,name:'قهوة مثلجة',          emoji:'🧋', price:5,  cat:'drinks', rest:'عصير بار',   desc:'إسبريسو مثلج مع حليب وكراميل', rating:4.3},
];

const RESTAURANTS = [
  {name:'مطعم إيطاليا',     emoji:'🍕', bg:'linear-gradient(135deg,#ff8a65,#ff5722)', rating:4.5, time:'30-40 دقيقة'},
  {name:'برجر هاوس',        emoji:'🍔', bg:'linear-gradient(135deg,#ffd54f,#ff9800)', rating:4.8, time:'20-30 دقيقة'},
  {name:'طوكيو سوشي',       emoji:'🍣', bg:'linear-gradient(135deg,#4db6ac,#00897b)', rating:4.6, time:'40-50 دقيقة'},
  {name:'الضيافة الشرقية',  emoji:'🍢', bg:'linear-gradient(135deg,#a1887f,#795548)', rating:4.7, time:'25-35 دقيقة'},
  {name:'حلويات الشرق',     emoji:'🍰', bg:'linear-gradient(135deg,#f06292,#e91e63)', rating:4.9, time:'15-25 دقيقة'},
  {name:'عصير بار',         emoji:'🥤', bg:'linear-gradient(135deg,#64b5f6,#1e88e5)', rating:4.4, time:'10-20 دقيقة'},
];

const REST_BGS = Object.fromEntries(RESTAURANTS.map(r => [r.name, r.bg]));
const STATUS_STEPS = ['📝 تم الطلب', '👨‍🍳 قيد التحضير', '🚴 في الطريق إليك', '✅ تم التوصيل'];
const COUPONS = { 'FOOD10': 0.10, 'YUMMY20': 0.20 };
const DELIVERY_FEE = 2, TAX_RATE = 0.05;

/* ---------- الحالة (محاكاة قاعدة البيانات عبر LocalStorage) ---------- */
const store = {
  get(k, d){ try{ return JSON.parse(localStorage.getItem(k)) ?? d }catch{ return d } },
  set(k, v){ localStorage.setItem(k, JSON.stringify(v)) },
};
let foods    = store.get('fo_foods', DEFAULT_FOODS);
let users    = store.get('fo_users', [{name:'مستخدم تجريبي', email:'user@food.com', pass:'123456', role:'user'}]);
let orders   = store.get('fo_orders', []);
let reviews  = store.get('fo_reviews', {});
let cart     = store.get('fo_cart', []);          // [{id, qty}]
let coupon   = store.get('fo_coupon', null);
let session  = store.get('fo_session', null);     // {email}
if(!localStorage.getItem('fo_seed')){ store.set('fo_foods', foods); localStorage.setItem('fo_seed','1'); }

const $  = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const currentUser = () => users.find(u => u.email === session?.email) || null;

/* ---------- أدوات مساعدة ---------- */
function toast(msg){
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(t._tm); t._tm = setTimeout(()=>t.classList.remove('show'), 2200);
}
function esc(s){ return String(s??'').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function stars(r){ return '⭐'.repeat(Math.round(r)) + ' <span style="color:var(--muted)">(' + r + ')</span>'; }
function getFood(id){ return foods.find(f => f.id == id); }
function foodRating(f){
  const rv = reviews[f.id] || [];
  if(!rv.length) return f.rating;
  return Math.round((rv.reduce((s,r)=>s+r.rating,0)/rv.length)*10)/10;
}
function saveAll(){
  store.set('fo_foods', foods); store.set('fo_users', users);
  store.set('fo_orders', orders); store.set('fo_reviews', reviews);
  store.set('fo_cart', cart); store.set('fo_coupon', coupon);
  store.set('fo_session', session);
}

/* ---------- التنقل بين الصفحات ---------- */
const VIEWS = ['homeView','menuView','ordersView','adminView'];
function showView(id){
  VIEWS.forEach(v => $('#'+v).style.display = v===id ? 'block' : 'none');
  window.scrollTo({top:0});
}
function goHome(e){ if(e) e.preventDefault(); showView('homeView'); renderHome(); }

/* ---------- عرض الرئيسية ---------- */
function renderHome(){
  $('#categories').innerHTML = CATEGORIES.map(c =>
    `<div class="cat-card" onclick="filterCategory('${c.id}')"><span class="em">${c.emoji}</span>${c.name}</div>`).join('');

  $('#restaurants').innerHTML = RESTAURANTS.map(r =>
    `<div class="rest-card" onclick="filterRestaurant('${r.name}')">
       <div class="rest-banner" style="background:${r.bg}">${r.emoji}</div>
       <div class="rest-body"><h3>${r.name}</h3>
         <div class="rest-meta">⭐ ${r.rating} · 🕐 ${r.time}</div></div>
     </div>`).join('');

  renderFoodGrid($('#menuGrid'), [...foods].sort((a,b)=>foodRating(b)-foodRating(a)).slice(0,8));
}

function foodCard(f){
  const bg = REST_BGS[f.rest] || 'linear-gradient(135deg,#eee,#ddd)';
  return `<div class="food-card">
    <div class="food-img" style="background:${bg}" onclick="openFood(${f.id})">
      ${f.emoji}${f.offer ? '<span class="food-offer">عرض خاص 🔥</span>' : ''}
    </div>
    <div class="food-body">
      <h3 onclick="openFood(${f.id})">${esc(f.name)}</h3>
      <div class="food-rating">${stars(foodRating(f))}</div>
      <div class="food-desc">${esc(f.desc)} · ${f.rest}</div>
      <div class="food-foot">
        <span class="price">${f.price}$</span>
        <button class="add-btn" onclick="addToCart(${f.id})">أضف +</button>
      </div>
    </div>
  </div>`;
}
function renderFoodGrid(el, list){
  el.innerHTML = list.length ? list.map(foodCard).join('')
    : '<p class="empty-msg">😕 لا توجد نتائج مطابقة</p>';
}

/* ---------- فلاتر: تصنيف / مطعم / بحث ---------- */
let menuFilter = {type:null, value:null};
function filterCategory(id){
  menuFilter = {type:'cat', value:id};
  const c = CATEGORIES.find(x=>x.id===id);
  $('#menuTitle').textContent = c.emoji + ' ' + c.name;
  renderFoodGrid($('#menuGrid2'), foods.filter(f=>f.cat===id));
  showView('menuView');
}
function filterRestaurant(name){
  menuFilter = {type:'rest', value:name};
  $('#menuTitle').textContent = '🏪 ' + name;
  renderFoodGrid($('#menuGrid2'), foods.filter(f=>f.rest===name));
  showView('menuView');
}
function onSearch(q){
  q = q.trim();
  if(!q){ goHome(); return; }
  menuFilter = {type:'search', value:q};
  $('#menuTitle').textContent = '🔍 نتائج البحث: ' + q;
  renderFoodGrid($('#menuGrid2'), foods.filter(f =>
    f.name.includes(q) || f.desc.includes(q) || f.rest.includes(q)));
  showView('menuView');
}

/* =========================================================
   السلة 🛒
   ========================================================= */
function cartTotalQty(){ return cart.reduce((s,i)=>s+i.qty,0); }

function addToCart(id){
  const item = cart.find(i=>i.id===id);
  if(item) item.qty++;
  else cart.push({id, qty:1});
  saveAll(); renderCart(); toast('✅ تمت الإضافة إلى السلة');
}
function changeQty(id, d){
  const item = cart.find(i=>i.id===id);
  if(!item) return;
  item.qty += d;
  if(item.qty <= 0) cart = cart.filter(i=>i.id!==id);
  saveAll(); renderCart();
}
function removeFromCart(id){
  cart = cart.filter(i=>i.id!==id);
  saveAll(); renderCart();
}
function toggleCart(open){
  document.body.classList.toggle('cart-open', open);
  if(open) renderCart();
}
function applyCoupon(){
  const code = $('#couponInput').value.trim().toUpperCase();
  if(COUPONS[code]){ coupon = code; saveAll(); renderCart(); toast('🎉 تم تطبيق خصم ' + COUPONS[code]*100 + '٪'); }
  else toast('❌ كود الخصم غير صالح');
}
function calcTotals(){
  const subtotal = cart.reduce((s,i)=> s + getFood(i.id).price * i.qty, 0);
  const discount = coupon ? subtotal * COUPONS[coupon] : 0;
  const afterDisc = subtotal - discount;
  const tax = afterDisc * TAX_RATE;
  const delivery = cart.length ? DELIVERY_FEE : 0;
  return {subtotal, discount, tax, delivery, grand: afterDisc + tax + delivery};
}
function renderCart(){
  $('#cartCount').textContent = cartTotalQty();
  const box = $('#cartItems');
  if(!cart.length){
    box.innerHTML = '<p class="empty-msg">🛒 سلتك فارغة... اختر أطباقك المفضلة!</p>';
    $('#cartTotals').innerHTML = ''; return;
  }
  box.innerHTML = cart.map(i => { const f = getFood(i.id); return `
    <div class="cart-item">
      <span class="em">${f.emoji}</span>
      <div class="info"><b>${esc(f.name)}</b><br><small style="color:var(--muted)">${f.price}$</small></div>
      <div class="qty-ctrl">
        <button onclick="changeQty(${f.id},1)">+</button><b>${i.qty}</b><button onclick="changeQty(${f.id},-1)">−</button>
      </div>
      <b>${f.price*i.qty}$</b>
      <button class="icon-btn del" onclick="removeFromCart(${f.id})">🗑</button>
    </div>`; }).join('');
  const t = calcTotals();
  $('#cartTotals').innerHTML = `
    <div class="total-row"><span>المجموع الفرعي</span><span>${t.subtotal.toFixed(2)}$</span></div>
    ${t.discount ? `<div class="total-row" style="color:#4caf50"><span>الخصم (${coupon})</span><span>−${t.discount.toFixed(2)}$</span></div>` : ''}
    <div class="total-row"><span>الضريبة (5٪)</span><span>${t.tax.toFixed(2)}$</span></div>
    <div class="total-row"><span>رسوم التوصيل</span><span>${t.delivery.toFixed(2)}$</span></div>
    <div class="total-row grand"><span>الإجمالي</span><span>${t.grand.toFixed(2)}$</span></div>`;
}

/* =========================================================
   الدفع وإتمام الطلب 💳
   ========================================================= */
function openCheckout(){
  if(!cart.length){ toast('⚠️ السلة فارغة'); return; }
  if(!currentUser()){ toggleCart(false); openAuth(); toast('🔐 سجّل دخول أولاً لإتمام الطلب'); return; }
  const t = calcTotals();
  $('#checkoutSummary').innerHTML =
    cart.map(i=>{const f=getFood(i.id);return `<div class="summary-item"><span>${f.emoji} ${esc(f.name)} × ${i.qty}</span><span>${f.price*i.qty}$</span></div>`;}).join('') +
    `<hr style="border-color:var(--border);margin:8px 0">
     <div class="summary-item"><b>الإجمالي النهائي</b><b style="color:var(--primary)">${t.grand.toFixed(2)}$</b></div>`;
  toggleCart(false);
  $('#checkoutModal').classList.add('open');
}
function placeOrder(){
  const address = $('#coAddress').value.trim(), phone = $('#coPhone').value.trim();
  if(!address || !phone){ toast('⚠️ أدخل العنوان ورقم الجوال'); return; }
  const pay = document.querySelector('input[name="pay"]:checked').value;
  const t = calcTotals();
  // منع الطلب المكرر: نفس المستخدم + نفس العناصر خلال دقيقة
  const now = Date.now();
  const dup = orders.find(o => o.user===session.email && now-o.placedAt < 60000 &&
    JSON.stringify(o.items)===JSON.stringify(cart));
  if(dup){ toast('⚠️ يوجد طلب مطابق قيد المعالجة!'); return; }
  const order = {
    id: 'ORD-' + Math.random().toString(36).slice(2,8).toUpperCase(),
    user: session.email, items: [...cart], address, phone, pay,
    notes: $('#coNotes').value.trim(), total: t.grand, coupon,
    placedAt: now, status: 0,
  };
  orders.unshift(order);
  cart = []; coupon = null; $('#couponInput').value='';
  $('#coAddress').value=''; $('#coPhone').value=''; $('#coNotes').value='';
  saveAll(); renderCart();
  closeModal('checkoutModal');
  toast('🎉 تم تأكيد طلبك بنجاح! رقم الطلب: ' + order.id);
  showOrders();
}

/* =========================================================
   تتبع الطلبات 📦 (محاكاة تقدم الحالة بالزمن)
   ========================================================= */
function orderStatus(o){
  const mins = (Date.now() - o.placedAt) / 60000;
  if(o.manual !== undefined) return o.manual;       // تعديل يدوي من الإدارة
  if(mins < 1) return 0;
  if(mins < 3) return 1;
  if(mins < 6) return 2;
  return 3;
}
function renderTracker(st){
  return `<div class="tracker">` + STATUS_STEPS.map((s,i)=>
    `<div class="step ${i<=st?'active':''}"><div class="dot">${s.split(' ')[0]}</div>${s.split(' ').slice(1).join(' ')}</div>`).join('') + `</div>`;
}
function showOrders(){
  if(!currentUser()){ openAuth(); toast('🔐 سجّل دخول أولاً'); return; }
  const mine = orders.filter(o => o.user===session.email);
  $('#ordersList').innerHTML = mine.length ? mine.map(o => {
    const st = orderStatus(o);
    return `<div class="order-card">
      <div class="order-head">
        <span>📋 <b>${o.id}</b> · ${new Date(o.placedAt).toLocaleString('ar')}</span>
        <span class="status-chip ${st===3?'done':''}">${STATUS_STEPS[st]}</span>
      </div>
      ${renderTracker(st)}
      <div class="order-items">${o.items.map(i=>{const f=getFood(i.id);return `${f.emoji} ${esc(f.name)} × ${i.qty}`;}).join(' · ')}</div>
      <div class="order-items">💳 ${o.pay} · 📍 ${esc(o.address)} · <b style="color:var(--primary)">${o.total.toFixed(2)}$</b></div>
    </div>`;
  }).join('') : '<p class="empty-msg">📭 لا توجد طلبات بعد — ابدأ بطلبك الأول!</p>';
  showView('ordersView');
}

/* =========================================================
   الحسابات 👤 (محاكاة JWT + bcrypt عبر LocalStorage)
   ========================================================= */
function openAuth(){ $('#authModal').classList.add('open'); }
function switchAuth(mode){
  $('#loginForm').style.display = mode==='login' ? 'block':'none';
  $('#regForm').style.display   = mode==='register' ? 'block':'none';
  $('#loginTab').classList.toggle('active', mode==='login');
  $('#regTab').classList.toggle('active', mode==='register');
}
function doRegister(){
  const name=$('#regName').value.trim(), email=$('#regEmail').value.trim().toLowerCase();
  const p1=$('#regPass').value, p2=$('#regPass2').value;
  if(!name || !/^\S+@\S+\.\S+$/.test(email)) return toast('⚠️ أدخل اسماً وبريداً صحيحاً');
  if(p1.length < 6) return toast('⚠️ كلمة المرور 6 أحرف على الأقل');
  if(p1 !== p2) return toast('⚠️ كلمتا المرور غير متطابقتين');
  if(users.some(u=>u.email===email)) return toast('⚠️ البريد مسجّل مسبقاً');
  users.push({name, email, pass:p1, role:'user'});   // ملاحظة: في الإنتاج تُشفّر بـ bcrypt
  session = {email}; saveAll(); closeModal('authModal');
  updateAuthUI(); toast('🎉 أهلاً بك ' + name + '!');
}
function doLogin(){
  const email=$('#loginEmail').value.trim().toLowerCase(), pass=$('#loginPass').value;
  const u = users.find(u=>u.email===email && u.pass===pass);
  if(!u) return toast('❌ بيانات الدخول غير صحيحة');
  session = {email}; saveAll(); closeModal('authModal');
  updateAuthUI(); toast('👋 مرحباً ' + u.name);
}
function doLogout(){
  session = null; saveAll(); updateAuthUI(); goHome();
  toast('👋 تم تسجيل الخروج');
}
function updateAuthUI(){
  const u = currentUser();
  $('#ordersNavBtn').style.display = u ? 'inline-block' : 'none';
  $('#adminNavBtn').style.display  = u?.role==='admin' ? 'inline-block' : 'none';
  $('#authBtn').innerHTML = u ? `👤 ${esc(u.name)} ▾` : '👤 دخول';
  $('#authBtn').onclick = u ? null : openAuth;
  if(u){
    $('#authBtn').onclick = null;
    if(!$('#logoutBtn')){
      const b = document.createElement('button');
      b.id='logoutBtn'; b.className='nav-btn'; b.textContent='🚪 خروج';
      b.onclick = doLogout;
      $('#authBtn').after(b);
    }
  } else $('#logoutBtn')?.remove();
}

/* =========================================================
   تفاصيل الطبق + التقييمات ⭐
   ========================================================= */
let detailFoodId = null;
function openFood(id){
  detailFoodId = id;
  const f = getFood(id);
  const rv = (reviews[id] || []);
  $('#foodDetail').innerHTML = `
    <div class="food-detail-top">
      <span class="big">${f.emoji}</span>
      <div><h3>${esc(f.name)}</h3>
        <div class="food-rating">${stars(foodRating(f))} · ${f.rest}</div>
        <div class="price" style="font-size:22px">${f.price}$</div>
      </div>
    </div>
    <p style="color:var(--muted);margin-bottom:12px">${esc(f.desc)}</p>
    <button class="primary-btn full" onclick="addToCart(${f.id});closeModal('foodModal')">🛒 أضف إلى السلة</button>
    <h3 style="margin-top:20px">⭐ التقييمات والمراجعات (${rv.length})</h3>
    <div id="reviewsList">${rv.length ? rv.map((r,i)=>`
      <div class="review">
        <div class="review-head"><b>${esc(r.user)}</b>
          <span>${'⭐'.repeat(r.rating)}
          ${session && r.email===session.email ? `<button class="icon-btn del" onclick="deleteReview(${id},${i})">🗑 حذف</button>` : ''}
          </span>
        </div>${esc(r.text)}
      </div>`).join('') : '<p class="empty-msg">لا توجد تقييمات بعد — كن الأول!</p>'}</div>
    <div id="reviewForm"></div>`;
  renderReviewForm();
  $('#foodModal').classList.add('open');
}
function renderReviewForm(){
  const box = $('#reviewForm');
  if(!currentUser()){
    box.innerHTML = '<p class="hint">🔐 سجّل دخول لكتابة تقييم</p>'; return;
  }
  box.innerHTML = `<h3 style="margin-top:18px">✍️ أضف تقييمك</h3>
    <div class="stars-input" id="starsInput">${[1,2,3,4,5].map(i=>`<span onclick="setStars(${i})" data-v="${i}">☆</span>`).join('')}</div>
    <textarea id="reviewText" rows="2" placeholder="اكتب رأيك في هذا الطبق..."></textarea>
    <button class="primary-btn full" onclick="submitReview()">نشر التقييم</button>`;
}
let pickedStars = 0;
function setStars(v){
  pickedStars = v;
  $$('#starsInput span').forEach(s => s.textContent = +s.dataset.v <= v ? '★' : '☆');
}
function submitReview(){
  const text = $('#reviewText').value.trim();
  if(!pickedStars) return toast('⚠️ اختر عدد النجوم');
  if(!text) return toast('⚠️ اكتب نص التقييم');
  (reviews[detailFoodId] ||= []).unshift({user:currentUser().name, email:session.email, rating:pickedStars, text});
  pickedStars = 0; saveAll(); openFood(detailFoodId); renderHome(); toast('⭐ شكراً لتقييمك!');
}
function deleteReview(fid, idx){
  reviews[fid].splice(idx,1); saveAll(); openFood(fid); renderHome();
}

/* =========================================================
   لوحة الإدارة 🛠️
   ========================================================= */
function showAdmin(){
  if(currentUser()?.role !== 'admin'){ toast('🚫 صلاحيات الإدارة فقط'); return; }
  renderAdminFoods(); renderAdminOrders();
  showView('adminView');
}
function adminTab(tab, btn){
  $$('.admin-tabs .tab').forEach(t=>t.classList.remove('active')); btn.classList.add('active');
  $('#adminFoods').style.display = tab==='foods' ? 'block':'none';
  $('#adminOrders').style.display = tab==='orders' ? 'block':'none';
}
function renderAdminFoods(){
  $('#adminFoodsList').innerHTML = foods.map(f=>`
    <div class="admin-row"><span class="em">${f.emoji}</span>
      <div class="grow"><b>${esc(f.name)}</b> · ${f.price}$ · <small style="color:var(--muted)">${CATEGORIES.find(c=>c.id===f.cat)?.name||''}</small></div>
      <button class="icon-btn" onclick="openFoodForm(${f.id})">✏️ تعديل</button>
      <button class="icon-btn del" onclick="deleteFood(${f.id})">🗑 حذف</button>
    </div>`).join('');
}
function renderAdminOrders(){
  $('#adminOrdersList').innerHTML = orders.length ? orders.map((o,idx)=>`
    <div class="admin-row">
      <div class="grow"><b>${o.id}</b> · ${o.user}<br>
      <small style="color:var(--muted)">${o.items.map(i=>{const f=getFood(i.id);return f.emoji+' '+i.qty;}).join(' ')} · ${o.total.toFixed(2)}$ · ${o.pay}</small></div>
      <select onchange="setOrderStatus(${idx}, this.value)">
        ${STATUS_STEPS.map((s,i)=>`<option value="${i}" ${orderStatus(o)===i?'selected':''}>${s}</option>`).join('')}
      </select>
    </div>`).join('') : '<p class="empty-msg">لا توجد طلبات</p>';
}
function setOrderStatus(idx, v){ orders[idx].manual = +v; saveAll(); toast('📦 تم تحديث حالة الطلب'); }
function openFoodForm(id){
  $('#ffCat').innerHTML = CATEGORIES.map(c=>`<option value="${c.id}">${c.emoji} ${c.name}</option>`).join('');
  const f = id ? getFood(id) : null;
  $('#foodFormTitle').textContent = f ? '✏️ تعديل: ' + f.name : '➕ إضافة طبق جديد';
  $('#ffId').value = f?.id || '';
  $('#ffName').value = f?.name || ''; $('#ffEmoji').value = f?.emoji || '🍽';
  $('#ffPrice').value = f?.price || ''; $('#ffDesc').value = f?.desc || '';
  if(f) $('#ffCat').value = f.cat;
  $('#foodFormModal').classList.add('open');
}
function saveFood(){
  const id=$('#ffId').value, name=$('#ffName').value.trim(), em=$('#ffEmoji').value.trim()||'🍽';
  const price=+$('#ffPrice').value, desc=$('#ffDesc').value.trim(), cat=$('#ffCat').value;
  if(!name || !price || price<=0) return toast('⚠️ أدخل اسماً وسعراً صحيحاً');
  if(id){
    Object.assign(getFood(+id), {name, emoji:em, price, desc, cat});
  } else {
    foods.push({id: Date.now(), name, emoji:em, price, desc, cat, rest:'مطعم إيطاليا', rating:4.0});
  }
  saveAll(); closeModal('foodFormModal'); renderAdminFoods(); renderHome();
  toast('💾 تم الحفظ بنجاح');
}
function deleteFood(id){
  if(!confirm('حذف هذا الطبق نهائياً؟')) return;
  foods = foods.filter(f=>f.id!==id);
  cart = cart.filter(i=>i.id!==id);
  saveAll(); renderAdminFoods(); renderHome(); renderCart();
  toast('🗑 تم الحذف');
}

/* =========================================================
   عام: المودالات والوضع الليلي والتشغيل
   ========================================================= */
function closeModal(id){ $('#'+id).classList.remove('open'); }
$$('.modal-overlay').forEach(m => m.addEventListener('click', e => { if(e.target===m) m.classList.remove('open'); }));
function toggleDark(){
  document.body.classList.toggle('dark');
  store.set('fo_dark', document.body.classList.contains('dark'));
  $('#darkBtn').textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
}
if(store.get('fo_dark', false)){ document.body.classList.add('dark'); $('#darkBtn').textContent='☀️'; }

// حساب المدير الافتراضي (للعرض التجريبي)
if(!users.some(u=>u.email==='admin@food.com')){
  users.push({name:'المدير', email:'admin@food.com', pass:'admin123', role:'admin'});
  saveAll();
}

// تحديث دوري لتتبع حالات الطلبات تلقائياً
setInterval(()=>{ if($('#ordersView').style.display==='block') showOrders(); }, 30000);

renderHome(); renderCart(); updateAuthUI();
