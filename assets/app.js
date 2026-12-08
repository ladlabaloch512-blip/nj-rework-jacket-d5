/* NJ Rework Jacket - Design 5 shared app.
   State lives in ONE localStorage object. Settings (WhatsApp, email, bank
   dummy details, payment toggles) are the single source the storefront
   renders from; Admin edits the same object, so round-trips are real. */
const LSKEY='nj5_state_v1';
function deep(o){return JSON.parse(JSON.stringify(o))}
let ST;
function defaultState(){return{settings:deep(DEFAULT_SETTINGS),products:deep(DEFAULT_PRODUCTS),categories:deep(DEFAULT_CATEGORIES),slides:deep(DEFAULT_SLIDES),faqs:deep(DEFAULT_FAQS),gallery:deep(DEFAULT_GALLERY),cart:[],wishlist:[],orders:[],messages:[],newsletter:[]}}
function load(){try{const raw=localStorage.getItem(LSKEY);if(raw){ST=JSON.parse(raw);if(!ST.settings||!ST.products)throw 0}else{ST=defaultState();save()}}catch(e){ST=defaultState()}}
function save(){try{localStorage.setItem(LSKEY,JSON.stringify(ST))}catch(e){}}
load();
const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>Array.from((r||document).querySelectorAll(s));
const money=n=>'PKR '+Number(n||0).toLocaleString('en-US');
const waNum=()=>String(ST.settings.whatsapp||'').replace(/\D/g,'');
const waLink=text=>'https://wa.me/'+waNum()+(text?('?text='+encodeURIComponent(text)):'');
const catName=id=>{const c=ST.categories.find(c=>c.id===id);return c?c.name:id};
const prod=id=>ST.products.find(p=>p.id===id);
const reduced=()=>window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function toast(msg){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t)}t.textContent=msg;t.classList.add('on');setTimeout(()=>t.classList.remove('on'),2400)}
const ico={
 search:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',
 heart:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C7 16.5 3 13.2 3 9.3 3 6.4 5.2 4.5 7.7 4.5c1.7 0 3.4.9 4.3 2.4.9-1.5 2.6-2.4 4.3-2.4 2.5 0 4.7 1.9 4.7 4.8 0 3.9-4 7.2-9 11.2z"/></svg>',
 bag:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8L5 8z"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/></svg>',
 menu:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
 wa:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.1.3.7 1.2 1.6 1.9 1.1.9 2 1.2 2.3 1.3.3.1.5.1.6-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2z"/></svg>'};
function renderChrome(){
  const h=$('#siteheader'); if(!h)return;
  const cartCount=ST.cart.reduce((a,i)=>a+i.qty,0);
  h.innerHTML=
  '<div class="announce"><span class="ann-full">'+ST.settings.announcement+'</span><span class="ann-short">'+(ST.settings.announcementShort||'Premium Quality Jackets - Wholesale Supplier')+'</span></div>'+
  '<div class="wrap hrow">'+
    '<button class="iconbtn" id="burger" aria-label="Open menu">'+ico.menu+'</button>'+
    '<a class="brand" href="index.html"><img src="assets/img/logo.jpg" alt="NJ Rework Jacket logo"><span class="bname">NJ <span>Rework</span> Jacket</span></a>'+
    '<nav class="hnav" aria-label="Main">'+
      '<a href="index.html">Home</a><a href="shop.html">Shop</a><a href="index.html#categories">Categories</a><a href="wholesale.html">Wholesale</a><a href="process.html">Our Process</a><a href="gallery.html">Gallery</a><a href="about.html">About</a><a href="contact.html">Contact</a>'+
    '</nav><div class="hspacer"></div>'+
    '<form class="hsearch" id="hsearch" role="search"><input name="q" type="search" placeholder="Search jackets" aria-label="Search jackets"><button type="submit">Search</button></form>'+
    '<button class="iconbtn" id="searchtog" aria-label="Search">'+ico.search+'</button>'+
    '<a class="iconbtn" href="wishlist.html" aria-label="Wishlist">'+ico.heart+(ST.wishlist.length?'<span class="count">'+ST.wishlist.length+'</span>':'')+'</a>'+
    '<a class="iconbtn" href="cart.html" aria-label="Cart">'+ico.bag+(cartCount?'<span class="count">'+cartCount+'</span>':'')+'</a>'+
  '</div>'+
  '<form class="searchrow" id="searchrow" role="search"><input name="q" type="search" placeholder="Search jackets by name" aria-label="Search jackets"><button type="submit">Search</button></form>'+
  '<div class="scrim" id="scrim"></div>'+
  '<nav class="drawer" id="drawer" aria-label="Menu">'+
    '<div class="dhead"><strong>Menu</strong><button class="iconbtn" id="dclose" aria-label="Close menu" style="font-size:22px">&times;</button></div>'+
    '<a class="dlink" href="index.html">Home</a><a class="dlink" href="shop.html">Shop All Jackets</a>'+
    '<details><summary>Categories</summary>'+ST.categories.map(c=>'<a class="dlink" href="category.html?cat='+c.id+'">'+c.name+'</a>').join('')+'</details>'+
    '<a class="dlink" href="wholesale.html">Wholesale / Bulk Orders</a><a class="dlink" href="process.html">Our Process</a><a class="dlink" href="quality.html">Quality &amp; Materials</a><a class="dlink" href="gallery.html">Gallery</a><a class="dlink" href="wishlist.html">Wishlist</a><a class="dlink" href="cart.html">Cart</a>'+
    '<div class="dlabel">Help</div>'+
    '<a class="dlink" href="faq.html">FAQ</a><a class="dlink" href="size-guide.html">Size Guide</a><a class="dlink" href="care-guide.html">Jacket Care Guide</a><a class="dlink" href="about.html">About</a><a class="dlink" href="contact.html">Contact</a>'+
  '</nav>';
  const open=o=>{$('#drawer').classList.toggle('open',o);$('#scrim').classList.toggle('open',o)};
  $('#burger').addEventListener('click',()=>open(true));
  $('#dclose').addEventListener('click',()=>open(false));
  $('#scrim').addEventListener('click',()=>open(false));
  $$('#drawer a').forEach(a=>a.addEventListener('click',()=>open(false)));
  const goSearch=f=>{f.addEventListener('submit',e=>{e.preventDefault();const q=f.q.value.trim();location.href='shop.html'+(q?('?q='+encodeURIComponent(q)):'')})};
  goSearch($('#hsearch')); goSearch($('#searchrow'));
  $('#searchtog').addEventListener('click',()=>{const r=$('#searchrow');r.classList.toggle('open');const i=r.querySelector('input');if(r.classList.contains('open'))i.focus()});
  const f=$('#sitefooter'); if(!f)return;
  const pays=[]; if(ST.settings.payments.cod.on)pays.push('Cash on Delivery'); if(ST.settings.payments.bank.on)pays.push('Bank Transfer'); if(ST.settings.payments.whatsappOrder.on)pays.push('Order via WhatsApp');
  f.innerHTML='<div class="wrap"><div class="foot-main">'+
    '<div><a class="brand" href="index.html"><img src="assets/img/logo.jpg" alt="NJ Rework Jacket logo"><span class="bname">NJ <span>Rework</span> Jacket</span></a>'+
    '<p class="muted" style="margin-top:14px">Wholesale supplier of premium quality jackets. Rework, workwear, genuine leather, denim, bomber and winter jackets, finished to a top quality standard.</p>'+
    '<p style="margin:6px 0">WhatsApp: <a class="tlink" href="'+waLink()+'" target="_blank" rel="noopener">'+ST.settings.whatsapp+'</a></p>'+
    '<p class="muted" style="margin:0">Email: '+(ST.settings.email?ST.settings.email:'to be confirmed')+'</p></div>'+
    '<div><h3>Shop</h3><a class="flink" href="shop.html">Shop All Jackets</a>'+ST.categories.slice(0,4).map(c=>'<a class="flink" href="category.html?cat='+c.id+'">'+c.name+'</a>').join('')+'</div>'+
    '<div><h3>Help</h3><a class="flink" href="faq.html">FAQ</a><a class="flink" href="size-guide.html">Size Guide</a><a class="flink" href="care-guide.html">Jacket Care Guide</a><a class="flink" href="wholesale.html">Wholesale Orders</a><a class="flink" href="privacy.html">Privacy Policy</a><a class="flink" href="terms.html">Terms</a></div>'+
    '<div><h3>Order direct</h3><p class="muted">Add jackets to the cart and check out, or send the whole order on WhatsApp in one message.</p><a class="btn" href="'+waLink('Hello NJ Rework Jacket, I have a wholesale enquiry.')+'" target="_blank" rel="noopener">Message on WhatsApp</a></div>'+
  '</div>'+
  '<div class="foot-bottom stitch"><span>Crafted by ABIZ Global Services</span>'+(pays.length?'<span>Payment options: '+pays.join(', ')+'</span>':'')+'<span><a href="admin.html" style="color:var(--muted)">Admin</a></span></div></div>';
  if(!$('#wafloat')){const a=document.createElement('a');a.id='wafloat';a.className='wafloat';a.href=waLink();a.target='_blank';a.rel='noopener';a.setAttribute('aria-label','Chat on WhatsApp');a.innerHTML=ico.wa;document.body.appendChild(a)}
  if(!$('#totop')){const b=document.createElement('button');b.id='totop';b.className='totop';b.type='button';b.setAttribute('aria-label','Back to top');b.innerHTML='&#8593;';b.addEventListener('click',()=>window.scrollTo({top:0,behavior:reduced()?'auto':'smooth'}));document.body.appendChild(b)}
  if(!window.__nj5scroll){window.__nj5scroll=1;const onScroll=()=>{const hd=$('header.site');if(hd)hd.classList.toggle('scrolled',window.scrollY>8);const t=$('#totop');if(t)t.classList.toggle('on',window.scrollY>600)};window.addEventListener('scroll',onScroll,{passive:true});onScroll()}
}
function stockLine(p){if(p.stock==='Out of Stock')return '<span class="dot out"></span>Out of Stock';if(p.stock==='Low Stock')return '<span class="dot low"></span>Low Stock';return '<span class="dot"></span>In Stock'}
function cardHTML(p){
  const saved=ST.wishlist.includes(p.id);
  const out=p.stock==='Out of Stock';
  return '<article class="pcard"><div class="pimg"><a href="product.html?id='+p.id+'" aria-label="'+p.name+'"><img src="'+p.images[0]+'" alt="'+p.name+'" loading="lazy"></a>'+
  (out?'<span class="oosband">Out of Stock</span>':'')+
  '<button class="wishbtn'+(saved?' saved':'')+'" data-wish="'+p.id+'" aria-label="Save '+p.name+' to wishlist">'+(saved?'&#10084;':'&#9825;')+'</button></div>'+
  '<div class="pbody"><div class="pcat">'+catName(p.category)+' / '+p.material+'</div>'+
  '<h3 class="pname"><a href="product.html?id='+p.id+'">'+p.name+'</a></h3>'+
  '<div class="pprice">'+money(p.price)+'</div><div class="pstock">'+stockLine(p)+'</div>'+
  (out?'<button class="btn addbtn" disabled>Out of Stock</button>':'<button class="btn addbtn" data-add="'+p.id+'">Add to Cart</button>')+
  '</div></article>'}
function bindCards(root){
  $$('[data-add]',root).forEach(b=>b.addEventListener('click',e=>{e.preventDefault();addToCart(b.dataset.add,'M',1,b)}));
  $$('[data-wish]',root).forEach(b=>b.addEventListener('click',e=>{e.preventDefault();toggleWish(b.dataset.wish)}))}
function addToCart(id,size,qty,btn){const p=prod(id);if(!p||p.stock==='Out of Stock')return;const key=id+'|'+size;const ex=ST.cart.find(i=>i.key===key);if(ex)ex.qty+=qty;else ST.cart.push({key,id,size,qty});save();renderChrome();const bc=$('a[aria-label="Cart"] .count');if(bc)bc.classList.add('pop');if(btn&&!btn.disabled){const old=btn.textContent;btn.classList.add('added');btn.textContent='Added \u2713';setTimeout(()=>{btn.classList.remove('added');btn.textContent=old},1200)}toast('Added to cart: '+p.name+' ('+size+')')}
function toggleWish(id){const i=ST.wishlist.indexOf(id);if(i>=0)ST.wishlist.splice(i,1);else ST.wishlist.push(id);save();renderChrome();initPage();$$('[data-wish="'+id+'"]').forEach(b=>b.classList.add('pop'));const pw=$('#pwish');if(pw)pw.classList.add('pop');const wc=$('a[aria-label="Wishlist"] .count');if(wc)wc.classList.add('pop')}
function working(btn,label,done){if(!btn||btn.disabled){done();return}const old=btn.textContent;btn.disabled=true;btn.classList.add('working');btn.textContent=label;setTimeout(()=>{done();btn.disabled=false;btn.classList.remove('working');btn.textContent=old},280)}
function cartTotal(){return ST.cart.reduce((a,i)=>{const p=prod(i.id);return a+(p?p.price*i.qty:0)},0)}
/* ---------- pages ---------- */
function initHome(){
  const track=$('#slides'); if(!track)return;
  track.innerHTML=ST.slides.map((s,i)=>'<div class="hero-slide'+(i===0?' on':'')+'"><div class="hero-media"><img src="'+s.image+'" alt="'+s.headline+'">'+(i===0?'<div class="hero-dots" role="tablist">'+ST.slides.map((_,j)=>'<button data-dot="'+j+'" aria-label="Slide '+(j+1)+'" aria-current="'+(j===0)+'"><i></i></button>').join('')+'</div><div class="hero-nav"><button data-prev aria-label="Previous slide">&#8249;</button><button data-next aria-label="Next slide">&#8250;</button></div>':'')+'</div><div class="hero-cap"><div class="kick">NJ Rework Jacket</div>'+(i===0?'<h1>'+s.headline+'</h1>':'<div class="slide-title">'+s.headline+'</div>')+'<p>'+s.line+'</p><a class="btn" href="'+s.ctaLink+'">'+s.ctaText+'</a></div></div>').join('');
  let cur=0,timer=null;const slides=$$('.hero-slide',track);
  const show=n=>{cur=(n+slides.length)%slides.length;slides.forEach((el,j)=>el.classList.toggle('on',j===cur));$$('[data-dot]',track).forEach((d,j)=>d.setAttribute('aria-current',j===cur?'true':'false'))};
  const auto=()=>{if(reduced())return;clearInterval(timer);timer=setInterval(()=>show(cur+1),5000)};
  $('[data-next]',track).addEventListener('click',()=>{show(cur+1);auto()});
  $('[data-prev]',track).addEventListener('click',()=>{show(cur-1);auto()});
  $$('[data-dot]',track).forEach(d=>d.addEventListener('click',()=>{show(+d.dataset.dot);auto()}));
  auto();
  $('#catgrid').innerHTML=ST.categories.map((c,i)=>'<a class="cattile'+(i===0?' wide':'')+'" href="category.html?cat='+c.id+'"><img src="'+c.image+'" alt="'+c.name+'" loading="lazy"><span class="cname">'+c.name+'<b>&#8250;</b></span></a>').join('');
  const feat=ST.products.filter(p=>p.isFeatured);
  $('#featgrid').innerHTML=feat.map(cardHTML).join('');
  const rest=ST.products.filter(p=>!p.isFeatured).slice(0,8);
  $('#allgrid').innerHTML=rest.map(cardHTML).join('');
  bindCards(document);
  const nl=$('#nlform'); if(nl)nl.addEventListener('submit',e=>{e.preventDefault();working(nl.querySelector('button'),'Joining the List\u2026',()=>{ST.newsletter.push({email:nl.email.value,at:Date.now()});save();nl.reset();toast('Thanks, you are on the update list.')})});
}
function productGridInto(el,list){el.innerHTML=list.length?list.map(cardHTML).join(''):'<div class="emptybox"><h3>No jackets found</h3><p class="muted">Try a different category, material or search word.</p><a class="tlink" href="shop.html">See all jackets</a></div>';bindCards(el)}
function initShop(){
  const grid=$('#shopgrid'); if(!grid)return;
  const params=new URLSearchParams(location.search);
  const fc=$('#fcat'),fm=$('#fmat'),fs=$('#fsize'),fsort=$('#fsort');
  fc.innerHTML='<option value="">All Categories</option>'+ST.categories.map(c=>'<option value="'+c.id+'">'+c.name+'</option>').join('');
  fm.innerHTML='<option value="">All Materials</option>'+['Canvas','Leather','Denim','Polyester'].map(m=>'<option>'+m+'</option>').join('');
  fs.innerHTML='<option value="">All Sizes</option>'+['S','M','L','XL','XXL'].map(m=>'<option>'+m+'</option>').join('');
  if(params.get('cat'))fc.value=params.get('cat');
  const q=(params.get('q')||'').toLowerCase();
  const run=()=>{let list=ST.products.slice();
    if(q)list=list.filter(p=>(p.name+' '+p.description+' '+catName(p.category)).toLowerCase().includes(q));
    if(fc.value)list=list.filter(p=>p.category===fc.value);
    if(fm.value)list=list.filter(p=>p.material===fm.value);
    if(fs.value)list=list.filter(p=>p.sizes.includes(fs.value));
    if(fsort.value==='low')list.sort((a,b)=>a.price-b.price); if(fsort.value==='high')list.sort((a,b)=>b.price-a.price); if(fsort.value==='name')list.sort((a,b)=>a.name.localeCompare(b.name));
    const sc=$('#shopcount');sc.textContent=list.length+' jackets';sc.classList.remove('fadein');void sc.offsetWidth;sc.classList.add('fadein');
    productGridInto(grid,list)};
  [fc,fm,fs,fsort].forEach(el=>el.addEventListener('change',run)); run();
}
function initCategory(){
  const grid=$('#catgrid2'); if(!grid)return;
  const slug=new URLSearchParams(location.search).get('cat')||ST.categories[0].id;
  const c=ST.categories.find(x=>x.id===slug)||ST.categories[0];
  document.title=c.name+' - NJ Rework Jacket';
  $('#catbanner').src=c.banner; $('#catbanner').alt=c.name;
  $('#catname').textContent=c.name; $('#catdesc').textContent=c.description;
  productGridInto(grid,ST.products.filter(p=>p.category===c.id));
  $('#catothers').innerHTML=ST.categories.filter(x=>x.id!==c.id).map(x=>'<a class="tlink" href="category.html?cat='+x.id+'">'+x.name+'</a>').join(' &nbsp; ');
}
let selSize='M',selQty=1;
function initProduct(){
  const root=$('#proot'); if(!root)return;
  const id=new URLSearchParams(location.search).get('id')||ST.products[0].id;
  const p=prod(id)||ST.products[0];
  document.title=p.name+' - NJ Rework Jacket';
  selSize=p.sizes.includes('M')?'M':p.sizes[0];
  $('#pmain').src=p.images[0]; $('#pmain').alt=p.name;
  $('#pthumbs').innerHTML=p.images.map((im,i)=>'<button data-th="'+i+'" class="'+(i===0?'sel':'')+'" aria-label="Picture '+(i+1)+'"><img src="'+im+'" alt="'+p.name+' picture '+(i+1)+'"></button>').join('');
  let mainIdx=0;
  const setMain=(n,anim)=>{mainIdx=(n+p.images.length)%p.images.length;const m=$('#pmain');m.src=p.images[mainIdx];m.alt=p.name;$$('#pthumbs button').forEach((x,j)=>x.classList.toggle('sel',j===mainIdx));if(anim&&!reduced()){m.classList.remove('swap');void m.offsetWidth;m.classList.add('swap')}};
  $$('#pthumbs [data-th]').forEach(b=>b.addEventListener('click',()=>setMain(+b.dataset.th,true)));
  const oldLb=$('.lightbox');if(oldLb)oldLb.remove();
  const lb=document.createElement('div');lb.className='lightbox';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Picture viewer: '+p.name);
  lb.innerHTML='<img alt=""><div class="lbcap"></div><button type="button" class="lbnav lbprev" aria-label="Previous picture">&#8249;</button><button type="button" class="lbnav lbnext" aria-label="Next picture">&#8250;</button><button type="button" class="lbclose" aria-label="Close viewer">&times;</button>';
  document.body.appendChild(lb);
  const lbimg=$('img',lb),lbcap=$('.lbcap',lb);
  const lbShow=n=>{setMain(n,false);lbimg.src=p.images[mainIdx];lbimg.alt=p.name+' picture '+(mainIdx+1);lbcap.textContent=p.name+' - '+(mainIdx+1)+' / '+p.images.length;if(!reduced()){lbimg.classList.remove('swap');void lbimg.offsetWidth;lbimg.classList.add('swap')}};
  const lbClose=()=>{lb.classList.remove('open');document.body.style.overflow=''};
  $('#pmain').addEventListener('click',()=>{lbShow(mainIdx);lb.classList.add('open');document.body.style.overflow='hidden'});
  $('.lbclose',lb).addEventListener('click',lbClose);
  $('.lbprev',lb).addEventListener('click',()=>lbShow(mainIdx-1));
  $('.lbnext',lb).addEventListener('click',()=>lbShow(mainIdx+1));
  lb.addEventListener('click',e=>{if(e.target===lb)lbClose()});
  document.addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')lbClose();else if(e.key==='ArrowLeft')lbShow(mainIdx-1);else if(e.key==='ArrowRight')lbShow(mainIdx+1)});
  $('#pcat').textContent=catName(p.category)+' / '+p.material;
  $('#pname').textContent=p.name; $('#psku').textContent='SKU: '+p.sku;
  $('#pprice').textContent=money(p.price);
  $('#pstock').innerHTML=stockLine(p);
  $('#pdesc').textContent=p.description;
  $('#pmat').textContent='Made in '+p.material.toLowerCase()+' with durable stitching and a top quality finish. Colour listed for this jacket: '+p.color+'.';
  $('#psizes').innerHTML=p.sizes.map(s=>'<button data-size="'+s+'" class="'+(s===selSize?'sel':'')+'">'+s+'</button>').join('');
  $$('#psizes [data-size]').forEach(b=>b.addEventListener('click',()=>{selSize=b.dataset.size;$$('#psizes button').forEach(x=>x.classList.toggle('sel',x===b))}));
  $('#pqty').addEventListener('change',e=>{selQty=Math.max(1,+e.target.value||1)});
  const add=$('#padd');
  if(p.stock==='Out of Stock'){add.disabled=true;add.textContent='Out of Stock'}
  add.addEventListener('click',()=>addToCart(p.id,selSize,selQty,add));
  const wish=$('#pwish'); wish.textContent=ST.wishlist.includes(p.id)?'Saved in Wishlist':'Save to Wishlist';
  wish.addEventListener('click',()=>toggleWish(p.id));
  $('#pwa').href=waLink('Hello NJ Rework Jacket, I am interested in '+p.name+' ('+p.sku+'), '+money(p.price)+'.');
  const rel=ST.products.filter(x=>x.category===p.category&&x.id!==p.id).slice(0,4);
  productGridInto($('#prel'),rel);
}
function initCart(){
  const root=$('#cartroot'); if(!root)return;
  if(!ST.cart.length){root.innerHTML='<div class="emptybox"><h3>Your cart is empty</h3><p class="muted">Browse the shop and add the jackets you need for your wholesale order.</p><a class="btn" href="shop.html">Shop Jackets</a></div>';$('#cartside').innerHTML='';return}
  root.innerHTML=ST.cart.map(i=>{const p=prod(i.id);if(!p)return'';return '<div class="cartrow"><img src="'+p.images[0]+'" alt="'+p.name+'"><div><strong>'+p.name+'</strong><div class="small">'+p.sku+' / Size '+i.size+' / '+money(p.price)+'</div><div style="margin-top:8px;display:flex;gap:14px;align-items:center;flex-wrap:wrap"><span class="qtyctl"><button data-dec="'+i.key+'" aria-label="Reduce quantity">-</button><span>'+i.qty+'</span><button data-inc="'+i.key+'" aria-label="Increase quantity">+</button></span><button class="tlink" data-rem="'+i.key+'">Remove</button></div></div></div>'}).join('');
  $$('[data-inc]',root).forEach(b=>b.addEventListener('click',()=>{qtyKey=b.dataset.inc;ST.cart.find(i=>i.key===b.dataset.inc).qty++;save();renderChrome();initCart()}));
  $$('[data-dec]',root).forEach(b=>b.addEventListener('click',()=>{qtyKey=b.dataset.dec;const it=ST.cart.find(i=>i.key===b.dataset.dec);it.qty=Math.max(1,it.qty-1);save();renderChrome();initCart()}));
  $$('[data-rem]',root).forEach(b=>b.addEventListener('click',()=>{const apply=()=>{ST.cart=ST.cart.filter(i=>i.key!==b.dataset.rem);save();renderChrome();initCart()};const row=b.closest('.cartrow');if(row&&!reduced()){row.classList.add('leaving');setTimeout(apply,230)}else apply()}));
  $('#cartside').innerHTML='<div class="patch"><h3>Order summary</h3><div class="sumrow"><span>Items</span><span>'+ST.cart.reduce((a,i)=>a+i.qty,0)+'</span></div><div class="sumrow"><span>Delivery</span><span>Confirmed on order</span></div><div class="sumrow total"><span>Total</span><span>'+money(cartTotal())+'</span></div><a class="btn" href="checkout.html" style="width:100%;margin-top:12px">Go to Checkout</a><p style="margin-top:10px"><a class="tlink" href="shop.html">Continue shopping</a></p></div>';
  if(qtyKey){const rb=$('[data-inc="'+qtyKey+'"]',root);if(rb){const row=rb.closest('.cartrow');const qs=row&&row.querySelector('.qtyctl span');if(qs)qs.classList.add('flash')}const tt=$('#cartside .sumrow.total span:last-child');if(tt)tt.classList.add('flash');qtyKey=''}
}
let qtyKey='';
function initCheckout(){
  const form=$('#coform'); if(!form)return;
  if(!ST.cart.length){$('#costate').innerHTML='<div class="emptybox"><h3>Your cart is empty</h3><p class="muted">Add jackets to the cart first, then check out.</p><a class="btn" href="shop.html">Shop Jackets</a></div>';return}
  $('#cosummary').innerHTML=ST.cart.map(i=>{const p=prod(i.id);return p?'<div class="sumrow"><span>'+p.name+' ('+i.size+') x '+i.qty+'</span><span>'+money(p.price*i.qty)+'</span></div>':''}).join('')+'<div class="sumrow"><span>Delivery</span><span>'+ST.settings.deliveryNote+'</span></div><div class="sumrow total"><span>Total</span><span>'+money(cartTotal())+'</span></div>';
  const pays=[]; const P=ST.settings.payments;
  if(P.cod.on)pays.push({id:'cod',name:'Cash on Delivery',note:P.cod.note});
  if(P.bank.on)pays.push({id:'bank',name:'Bank Transfer',note:'Transfer to the account below, then upload your receipt.'});
  if(P.whatsappOrder.on)pays.push({id:'whatsapp',name:'Order via WhatsApp',note:'Your order opens in WhatsApp with all items listed, ready to send.'});
  $('#payopts').innerHTML=pays.map((p,i)=>'<label class="payrow"><span class="prow1"><input type="radio" name="pay" value="'+p.id+'"'+(i===0?' checked':'')+'><span><span class="pname2">'+p.name+'</span><br><span class="muted">'+p.note+'</span></span></span>'+(p.id==='bank'?'<span class="paypanel" id="bankpanel" hidden><span class="bankline"><span>Bank:</span><strong>'+ST.settings.bankName+'</strong></span><span class="bankline"><span>Account title:</span><strong>'+ST.settings.accountTitle+'</strong></span><span class="bankline"><span>Account number:</span><code>'+ST.settings.accountNumber+'</code><button type="button" class="copybtn" data-copy="'+ST.settings.accountNumber+'">Copy</button></span><span class="bankline"><span>IBAN:</span><code>'+ST.settings.iban+'</code><button type="button" class="copybtn" data-copy="'+ST.settings.iban+'">Copy</button></span><span class="small" style="display:block;margin:8px 0">Placeholder bank details for this demo store, replace them in Admin with the real account before live orders.</span><label class="fl" for="receipt">Upload payment receipt</label><input class="fi" type="file" id="receipt" accept="image/*,.pdf"><span class="rcptname" id="rcptname"></span></span>':'')+'</label>').join('');
  let firstSync=true;
  const syncPanel=()=>{const bp=$('#bankpanel');if(!bp)return;const show=form.pay.value==='bank';
    if(firstSync){bp.hidden=!show;firstSync=false;return}
    if(show&&bp.hidden){bp.hidden=false;if(!reduced()&&bp.animate){bp.style.overflow='hidden';const a=bp.animate([{height:'0px',opacity:'0'},{height:bp.scrollHeight+'px',opacity:'1'}],{duration:260,easing:'ease'});a.onfinish=()=>{bp.style.overflow=''}}}
    else if(!show&&!bp.hidden){if(reduced()||!bp.animate){bp.hidden=true}else{bp.style.overflow='hidden';const a=bp.animate([{height:bp.scrollHeight+'px',opacity:'1'},{height:'0px',opacity:'0'}],{duration:220,easing:'ease'});a.onfinish=()=>{bp.hidden=true;bp.style.overflow=''}}}};
  $$('input[name="pay"]',form).forEach(r=>r.addEventListener('change',syncPanel)); syncPanel();
  $$('input[name="pay"]',form).forEach(r=>r.addEventListener('change',()=>{const tt=$('#cosummary .sumrow.total');if(tt){tt.classList.remove('flash');void tt.offsetWidth;tt.classList.add('flash')}}));
  $$('[data-copy]',form).forEach(b=>b.addEventListener('click',()=>{const done=()=>{b.textContent='Copied';b.classList.add('copied');setTimeout(()=>{b.textContent='Copy';b.classList.remove('copied')},1600)};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(b.dataset.copy).then(done,done);else done()}));
  const rc=form.querySelector('#receipt');if(rc)rc.addEventListener('change',()=>{const n=$('#rcptname');if(n){n.textContent=rc.files&&rc.files[0]?('Receipt attached: '+rc.files[0].name):'';n.classList.remove('fadein');void n.offsetWidth;if(n.textContent)n.classList.add('fadein')}});
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const name=form.cname.value.trim(),phone=form.cphone.value.trim(),city=form.ccity.value.trim();
    if(!name||!phone||!city){toast('Please add your name, phone and city.');return}
    working(form.querySelector('button[type="submit"]'),'Placing Order\u2026',()=>{
    const pay=form.pay.value;
    const order={number:'NJ-'+new Date().toISOString().slice(0,10).replace(/-/g,'')+'-'+Math.floor(1000+Math.random()*9000),name,phone,city,address:form.caddress.value.trim(),notes:form.cnotes.value.trim(),items:ST.cart.map(i=>{const p=prod(i.id);return{name:p?p.name:i.id,sku:p?p.sku:'',size:i.size,qty:i.qty,price:p?p.price:0}}),total:cartTotal(),payment:pay==='bank'?'Bank Transfer':pay==='whatsapp'?'Order via WhatsApp':'Cash on Delivery',receipt:pay==='bank'&&form.querySelector('#receipt')&&form.querySelector('#receipt').files[0]?form.querySelector('#receipt').files[0].name:'',status:'New',at:Date.now()};
    ST.orders.push(order); ST.cart=[]; save();
    if(pay==='whatsapp'){const lines=order.items.map(i=>i.name+' ('+i.sku+'), size '+i.size+', qty '+i.qty+', '+money(i.price*i.qty)).join('\n');window.open(waLink('Hello NJ Rework Jacket, my order '+order.number+'\nName: '+name+'\nCity: '+city+'\n'+lines+'\nTotal: '+money(order.total)),'_blank')}
    location.href='confirmation.html?order='+order.number;
    });
  });
}
function initConfirmation(){
  const root=$('#conroot'); if(!root)return;
  const num=new URLSearchParams(location.search).get('order');
  const o=ST.orders.find(x=>x.number===num)||ST.orders[ST.orders.length-1];
  if(!o){root.innerHTML='<h1>Thank You</h1><p class="muted">No order was found on this device yet. Browse the shop and place an order, and its number will show here.</p><a class="btn" href="shop.html">Shop Jackets</a>';return}
  root.innerHTML='<div class="kick" style="color:var(--gold);font-weight:700">Order received</div><h1>Thank You, '+o.name.split(' ')[0]+'</h1><p class="muted">Your order number is <strong style="color:var(--cream)">'+o.number+'</strong>. Payment method: '+o.payment+'. We reply to confirm the details of your order, including delivery, before anything is finalised.</p>'+
  '<div class="patch" style="margin:20px 0">'+o.items.map(i=>'<div class="sumrow"><span>'+i.name+' ('+i.size+') x '+i.qty+'</span><span>'+money(i.price*i.qty)+'</span></div>').join('')+'<div class="sumrow total"><span>Total</span><span>'+money(o.total)+'</span></div>'+(o.receipt?'<p class="muted" style="margin:8px 0 0">Receipt received: '+o.receipt+'</p>':'')+'</div>'+
  '<a class="btn" href="shop.html">Continue Shopping</a> &nbsp; <a class="tlink" href="'+waLink('Hello NJ Rework Jacket, about my order '+o.number)+'" target="_blank" rel="noopener">Ask about this order on WhatsApp</a>';
}
function initWishlist(){
  const grid=$('#wishgrid'); if(!grid)return;
  const list=ST.products.filter(p=>ST.wishlist.includes(p.id));
  if(!list.length){grid.innerHTML='<div class="emptybox"><h3>Your wishlist is empty</h3><p class="muted">Tap the heart on any jacket to save it here.</p><a class="btn" href="shop.html">Shop Jackets</a></div>';return}
  productGridInto(grid,list);
}
function initGallery(){
  const grid=$('#galgrid'); if(!grid)return;
  const f=$('#gcat');
  f.innerHTML='<option value="">All Categories</option>'+ST.categories.map(c=>'<option value="'+c.id+'">'+c.name+'</option>').join('');
  const run=()=>{const list=ST.gallery.filter(g=>!f.value||g.category===f.value);grid.innerHTML=list.map(g=>'<figure>'+(g.product?'<a href="product.html?id='+g.product+'"><img src="'+g.image+'" alt="'+g.caption+'" loading="lazy"></a>':'<img src="'+g.image+'" alt="'+g.caption+'" loading="lazy">')+'<figcaption>'+g.caption+'<br><span class="small">'+catName(g.category)+'</span></figcaption></figure>').join('')};
  f.addEventListener('change',run); run();
}
function initContact(){
  const form=$('#ctform'); if(!form)return;
  $('#ctwa').href=waLink('Hello NJ Rework Jacket, I have an enquiry.');
  $('#ctwa').textContent='WhatsApp: '+ST.settings.whatsapp;
  $('#ctemail').textContent='Email: '+(ST.settings.email?ST.settings.email:'to be confirmed');
  form.addEventListener('submit',e=>{e.preventDefault();working(form.querySelector('button'),'Sending\u2026',()=>{ST.messages.push({name:form.mname.value,email:form.memail.value,phone:form.mphone.value,message:form.mmsg.value,at:Date.now()});save();form.reset();toast('Message saved. We reply to confirm the details.')})});
}
function initWholesale(){
  const list=$('#wcatlist'); if(list)list.innerHTML=ST.categories.map(c=>'<a class="cattile" href="category.html?cat='+c.id+'"><img src="'+c.image+'" alt="'+c.name+'" loading="lazy"><span class="cname">'+c.name+'<b>&#8250;</b></span></a>').join('');
  $('#wterms').textContent=ST.settings.wholesaleTerms;
  const form=$('#wform'); if(form)form.addEventListener('submit',e=>{e.preventDefault();working(form.querySelector('button'),'Sending\u2026',()=>{ST.messages.push({name:form.wname.value,email:'',phone:form.wphone.value,message:'Wholesale enquiry from '+form.wbiz.value+', '+form.wcity.value+': '+form.wmsg.value,at:Date.now()});save();form.reset();toast('Wholesale enquiry saved. We reply to confirm the details.')})});
}
function initAdmin(){
  const root=$('#adminroot'); if(!root)return;
  const st=ST.settings;
  $('#a_wa').value=st.whatsapp; $('#a_email').value=st.email; $('#a_ann').value=st.announcement; $('#a_annshort').value=st.announcementShort||'Premium Quality Jackets - Wholesale Supplier';
  $('#a_bankname').value=st.bankName; $('#a_title').value=st.accountTitle; $('#a_acc').value=st.accountNumber; $('#a_iban').value=st.iban;
  $('#a_cod').checked=st.payments.cod.on; $('#a_bank').checked=st.payments.bank.on; $('#a_wao').checked=st.payments.whatsappOrder.on;
  $('#asettings').addEventListener('submit',e=>{e.preventDefault();working(e.target.querySelector('button[type="submit"]'),'Saving\u2026',()=>{st.whatsapp=$('#a_wa').value.trim()||st.whatsapp;st.email=$('#a_email').value.trim();st.announcement=$('#a_ann').value.trim()||st.announcement;st.announcementShort=$('#a_annshort').value.trim()||st.announcementShort||'Premium Quality Jackets - Wholesale Supplier';st.bankName=$('#a_bankname').value;st.accountTitle=$('#a_title').value;st.accountNumber=$('#a_acc').value;st.iban=$('#a_iban').value;st.payments.cod.on=$('#a_cod').checked;st.payments.bank.on=$('#a_bank').checked;st.payments.whatsappOrder.on=$('#a_wao').checked;save();renderChrome();toast('Settings saved and live on the storefront.')})});
  const tb=$('#aprod tbody');
  tb.innerHTML=ST.products.map(p=>'<tr><td data-label="SKU">'+p.sku+'</td><td data-label="Product">'+p.name+'</td><td data-label="Price (PKR)"><input type="number" min="0" value="'+p.price+'" data-price="'+p.id+'" aria-label="Price for '+p.name+'"></td><td data-label="Stock"><select data-stock="'+p.id+'" aria-label="Stock for '+p.name+'">'+['In Stock','Low Stock','Out of Stock'].map(s=>'<option'+(p.stock===s?' selected':'')+'>'+s+'</option>').join('')+'</select></td></tr>').join('');
  $('#aprod').addEventListener('submit',e=>{e.preventDefault();working(e.target.querySelector('button[type="submit"]'),'Saving\u2026',()=>{$$('[data-price]',tb).forEach(inp=>{const p=prod(inp.dataset.price);if(p)p.price=Math.max(0,+inp.value||0)});$$('[data-stock]',tb).forEach(sel=>{const p=prod(sel.dataset.stock);if(p)p.stock=sel.value});save();toast('Product prices and stock saved.')})});
  $('#aorders').innerHTML=ST.orders.length?ST.orders.slice().reverse().map(o=>'<div class="cartrow" style="grid-template-columns:1fr"><div><strong>'+o.number+'</strong> / '+o.name+' / '+o.city+' / '+o.payment+' / '+money(o.total)+(o.receipt?'<br><span class="small">Receipt: '+o.receipt+'</span>':'')+'<br><label class="small">Status <select data-ostatus="'+o.number+'">'+['New','Confirmed','Delivered','Cancelled'].map(s=>'<option'+(o.status===s?' selected':'')+'>'+s+'</option>').join('')+'</select></label></div></div>').join(''):'<p class="muted">No orders yet.</p>';
  $$('[data-ostatus]').forEach(sel=>sel.addEventListener('change',()=>{const o=ST.orders.find(x=>x.number===sel.dataset.ostatus);if(o){o.status=sel.value;save();toast('Order status updated.');const row=sel.closest('.cartrow');if(row){row.classList.remove('flash');void row.offsetWidth;row.classList.add('flash')}}}));
  $('#amsgs').innerHTML=ST.messages.length?ST.messages.slice().reverse().map(m=>'<p><strong>'+m.name+'</strong> <span class="small">'+(m.phone||m.email||'')+'</span><br><span class="muted">'+m.message+'</span></p>').join(''):'<p class="muted">No messages yet.</p>';
  $('#anews').textContent=ST.newsletter.length?ST.newsletter.map(n=>n.email).join(', '):'No signups yet.';
  $('#areset').addEventListener('click',()=>{localStorage.removeItem(LSKEY);location.reload()});
}
function initFaq(){
  $$('.faqitem').forEach(d=>{if(d.__faqbound)return;d.__faqbound=1;const s=$('summary',d);if(!s)return;
    s.addEventListener('click',e=>{if(reduced()||!d.animate||d.__animing)return;e.preventDefault();d.__animing=1;
      const opening=!d.open;const fromH=d.offsetHeight;
      d.open=opening;const toH=d.offsetHeight;
      d.open=true;
      d.style.overflow='hidden';
      const a=d.animate([{height:fromH+'px'},{height:toH+'px'}],{duration:250,easing:'ease'});
      a.onfinish=()=>{if(!opening)d.open=false;d.style.overflow='';d.__animing=0};
      a.oncancel=()=>{d.style.overflow='';d.__animing=0};
    })});
}
function initImgFade(){
  $$('main img').forEach(im=>{if(im.complete&&im.naturalWidth>0)return;im.classList.add('imgload');const done=()=>im.classList.add('in');im.addEventListener('load',done,{once:true});im.addEventListener('error',done,{once:true})});
}
/* Round 2: scroll entrances. Progressive enhancement only - the .rv state
   is added here, so no-JS and reduced-motion pages are fully visible as
   served. Grid children stagger; dynamically re-rendered grids (shop
   filters, gallery, wishlist) re-enter through the mutation watcher. */
let rvObs=null,rvSeen=null;
function rvTargets(){
  if(document.body.dataset.page==='admin')return[];
  return $$('main section, main .patch, main .detailsec, main .faqitem, .steps li, .qualityband>div, .pgrid>*, .catgrid>*, .galgrid>*').filter(el=>!el.closest('#cartside'));
}
function initReveal(){
  if(reduced()||!('IntersectionObserver' in window))return;
  if(!rvObs){rvSeen=new WeakSet();rvObs=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rvObs.unobserve(e.target)}})},{threshold:.08,rootMargin:'0px 0px -4% 0px'})}
  rvTargets().forEach(el=>{if(rvSeen.has(el))return;rvSeen.add(el);
    const p=el.parentElement;
    if(p&&(p.classList.contains('pgrid')||p.classList.contains('catgrid')||p.classList.contains('galgrid'))){const idx=Array.prototype.indexOf.call(p.children,el);el.style.transitionDelay=Math.min(idx,7)*45+'ms'}
    el.classList.add('rv');rvObs.observe(el)});
  if(!window.__rvmo){window.__rvmo=1;let pend=false;new MutationObserver(()=>{if(pend)return;pend=true;requestAnimationFrame(()=>{pend=false;initReveal()})}).observe(document.body,{childList:true,subtree:true})}
}
function initPage(){
  renderChrome();
  const pg=document.body.dataset.page;
  ({home:initHome,shop:initShop,category:initCategory,product:initProduct,cart:initCart,checkout:initCheckout,confirmation:initConfirmation,wishlist:initWishlist,gallery:initGallery,contact:initContact,wholesale:initWholesale,admin:initAdmin}[pg]||(()=>{}))();
  initFaq();
  initImgFade();
  initReveal();
}
document.addEventListener('DOMContentLoaded',initPage);
