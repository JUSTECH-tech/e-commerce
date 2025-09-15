 // ---------- sample product data ----------
    const PRODUCTS = Array.from({length:12}).map((_,i)=>({
      id: i+1,
      name: ['Wireless Headphones','Running Shoes','Smart Lamp','Coffee Maker','Bluetooth Speaker','Sunglasses','Backpack','Smartwatch','Desk Chair','Gaming Mouse','Water Bottle','Action Camera'][i%12],
      price: (Math.random()*180+20).toFixed(2),
      rating: (Math.random()*2+3).toFixed(1),
      img: `https://picsum.photos/seed/prod${i+1}/600/400`
    }));

    // ---------- DOM refs ----------
    const grid = document.getElementById('productGrid');
    const resultCount = document.getElementById('resultCount');
    const cartCount = document.getElementById('cartCount');
    const cartBody = document.getElementById('cartBody');
    const cartTotal = document.getElementById('cartTotal');
    const miniCart = document.getElementById('miniCart');

    const state = { cart: [], products: PRODUCTS.slice() };

    // ---------- render products ----------
    function renderProducts(list){
      grid.innerHTML='';
      list.forEach((p,idx)=>{
        const el = document.createElement('article');el.className='product fade-up in';
        el.innerHTML = `
          <button class="wishlist" title="Add to wishlist" aria-label="Add ${p.name} to wishlist">♡</button>
          <div class="image-wrap"><img loading="lazy" src="${p.img}" alt="${p.name}"></div>
          <div class="p-meta">
            <div class="name">${p.name}</div>
            <div class="row"><div class="price">$${p.price}</div><div class="muted" style="margin-left:auto">⭐ ${p.rating}</div></div>
            <div class="actions">
              <button class="btn" data-id="${p.id}" onclick="quickView(${p.id})">Quick view</button>
              <button class="btn primary" data-id="${p.id}" onclick="addToCart(${p.id})">Add to cart</button>
            </div>
          </div>
        `;
        grid.appendChild(el);
        setTimeout(()=>el.classList.add('in'), idx*60);
      });
      resultCount.textContent = list.length;
    }

    // ---------- quick view ----------
    const quickModal = document.getElementById('quickModal');
    const modalImg = document.getElementById('modalImg');
    const modalName = document.getElementById('modalName');
    const modalPrice = document.getElementById('modalPrice');
    const modalDesc = document.getElementById('modalDesc');
    let currentModalProduct = null;

    function quickView(id){
      const p = PRODUCTS.find(x=>x.id===id);
      if(!p) return;
      currentModalProduct = p;
      modalImg.src = p.img;
      modalName.textContent = p.name;
      modalPrice.textContent = `$${p.price}`;
      modalDesc.textContent = `Rating ${p.rating}. A lovely product. Lorem ipsum dolor sit amet, consectetur adipiscing elit.`;
      quickModal.classList.add('show');
      quickModal.setAttribute('aria-hidden','false');
    }
    document.getElementById('closeModal').addEventListener('click',()=>{quickModal.classList.remove('show');quickModal.setAttribute('aria-hidden','true');});

    // ---------- cart logic ----------
    function addToCart(id){
      const p = PRODUCTS.find(x=>x.id===id);
      if(!p) return;
      const found = state.cart.find(x=>x.id===id);
      if(found){found.qty +=1} else state.cart.push({...p,qty:1});
      updateCartUI();
      // mini cart open hint
      miniCart.classList.add('open');
    }
    function updateCartUI(){
      cartCount.textContent = state.cart.reduce((s,i)=>s+i.qty,0);
      if(state.cart.length===0){cartBody.innerHTML='<div class="muted">No items yet. Add something nice ✨</div>'}
      else{
        cartBody.innerHTML = state.cart.map(it=>`<div style="display:flex;gap:10px;align-items:center;margin-bottom:10px"><img src="${it.img}" alt="${it.name}" style="width:56px;height:56px;object-fit:cover;border-radius:8px"><div style="flex:1"><div style="font-weight:700">${it.name}</div><div class="muted">${it.qty} × $${it.price}</div></div><div style="font-weight:700">$${(it.qty*it.price).toFixed(2)}</div></div>`).join('');
      }
      cartTotal.textContent = '$'+state.cart.reduce((s,i)=>s+i.qty*i.price,0).toFixed(2);
    }

    document.getElementById('cartBtn').addEventListener('click',()=>miniCart.classList.toggle('open'));
    document.getElementById('closeCart').addEventListener('click',()=>miniCart.classList.remove('open'));

    // ---------- simple hero slider ----------
    (function heroSlider(){
      const slides = Array.from(document.querySelectorAll('.slide'));
      let idx = 0;
      setInterval(()=>{
        slides[idx].classList.remove('active');
        idx = (idx+1)%slides.length;
        slides[idx].classList.add('active');
      },4800);
    })();

    // ---------- search & filters ----------
    document.getElementById('applyFilter').addEventListener('click',()=>{
      const min = parseFloat(document.getElementById('minPrice').value||0);
      const max = parseFloat(document.getElementById('maxPrice').value||99999);
      const filtered = PRODUCTS.filter(p=>p.price>=min && p.price<=max);
      renderProducts(filtered);
    });
    document.getElementById('sortBy').addEventListener('change',(e)=>{
      const v = e.target.value;let list = PRODUCTS.slice();
      if(v==='price-asc') list.sort((a,b)=>a.price-b.price);
      if(v==='price-desc') list.sort((a,b)=>b.price-a.price);
      if(v==='newest') list = list.reverse();
      renderProducts(list);
    });

    // ---------- quick add from modal ----------
    document.getElementById('addToCartModal').addEventListener('click',()=>{ if(currentModalProduct) addToCart(currentModalProduct.id); quickModal.classList.remove('show');});

    // ---------- simple deal timer ----------
    (function dealTimer(){
      const el = document.getElementById('dealTimer');
      let secs = 12*60+34;
      setInterval(()=>{
        secs = Math.max(0,secs-1);
        const h = Math.floor(secs/3600);const m = Math.floor((secs%3600)/60);const s = secs%60;
        el.textContent = `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
      },1000);
    })();

    // ---------- initial render ----------
    renderProducts(PRODUCTS);
    updateCartUI();

    // ---------- navbar shrink on scroll ----------
    const nav = document.querySelector('.navbar');
    window.addEventListener('scroll',()=>{
      if(window.scrollY>20) nav.classList.add('shrink'); else nav.classList.remove('shrink');
    });

    // ---------- keyboard accessibility for modal ----------
    document.addEventListener('keydown',e=>{ if(e.key==='Escape'){ quickModal.classList.remove('show'); miniCart.classList.remove('open'); } });

    // ---------- simple lazy shimmer placeholder for images (progressive enhancement) ----------
    document.querySelectorAll('img[loading="lazy"]').forEach(img=>{
      // tiny shimmer placeholder until load
      const p = document.createElement('div');p.className='shimmer';p.style.width='100%';p.style.height='100%';
      const wrap = img.closest('.image-wrap');if(wrap){wrap.appendChild(p);img.addEventListener('load',()=>p.remove());}
    });

    // ---------- quick view by id on window for inline handlers ----------
    window.quickView = quickView; window.addToCart = addToCart;