import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUp, Check, ChevronRight, Heart, Menu, Minus, Moon, Plus, Search, ShoppingBag, Sparkles, Star, Sun, User, X } from 'lucide-react'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import './App.css'

type Product = { id:number; name:string; category:string; price:number; image:string; diet:'veg'|'non-veg'|'both'; allergens:string; description:string }
type Review = { productId:number; name:string; rating:number; text:string }
type Customer = { name:string; email:string }
type Order = { id:string; name:string; phone:string; address:string; items:{name:string; quantity:number; price:number}[]; total:number; status:string; date:string }
type Theme = 'light'|'dark'|'berry'

const products: Product[] = [
  {id:1,name:'Coconut Mango Mousse Cups',category:'Desserts',price:129,image:'/images/mango-cups.png',diet:'veg',allergens:'Milk, wheat',description:'Layers of coconut mousse, ripe mango and a delicate biscuit crumble.'},
  {id:2,name:'Cheese stuffed buns',category:'Buns',price:89,image:'/images/cheese-buns.png',diet:'both',allergens:'Milk, wheat',description:'Soft, golden buns filled with melted cheese and vegetables.'},
  {id:3,name:'Chocolate croissants',category:'Croissants',price:149,image:'/images/croissants.png',diet:'veg',allergens:'Milk, wheat, nuts',description:'Flaky pastry with a warm chocolate-hazelnut centre.'},
  {id:4,name:'Flaky Jalapeno Popper Puff',category:'Snacks',price:99,image:'/images/flaky-jalapeno-popper-puff.png',diet:'veg',allergens:'Wheat, milk',description:'Golden, flaky pastry filled with creamy cheese and a punch of jalapeno.'},
  {id:5,name:'Chocolate Fudge Brownie Sundae',category:'Desserts',price:179,image:'/images/brownie.png',diet:'veg',allergens:'Milk, egg, nuts',description:'Fudgy brownie dessert'},
  {id:6,name:'Mini donut box',category:'Desserts',price:199,image:'/images/donuts.png',diet:'veg',allergens:'Wheat, milk, egg',description:'An assorted box of six colourful mini donuts.'},
  {id:7,name:'Crispy Creamy Chicken Roll',category:'Snacks',price:119,image:'/images/crispy-creamy-chicken-roll.png',diet:'non-veg',allergens:'Wheat, egg, milk',description:'A crisp, golden roll filled with creamy, gently spiced chicken.'},
  {id:8,name:'Coconut cookies',category:'Biscuits',price:149,image:'/images/coconut-cookies.png',diet:'veg',allergens:'Wheat, milk',description:'Buttery cookies with coconut and a touch of jaggery.'},
  {id:9,name:'Red Velvet Cupcake',category:'Cakes',price:99,image:'/images/red-velvet-cupcake.png',diet:'veg',allergens:'Wheat, milk, egg',description:'Soft red velvet sponge topped with creamy frosting.'},
  {id:10,name:'Mini Bento Cakes',category:'Cakes',price:349,image:'/images/mini-bento-cake.png',diet:'veg',allergens:'Wheat, milk, egg',description:'A petite chocolate cake with smooth ganache and a sweet handwritten message.'},
  {id:11,name:'Egg Puff',category:'Snacks',price:99,image:'/images/egg-puff.png',diet:'non-veg',allergens:'Wheat, egg',description:'Golden, flaky pastry wrapped around a gently spiced egg filling.'},
  {id:12,name:'Curry Puff',category:'Snacks',price:99,image:'/images/curry-puff.png',diet:'veg',allergens:'Wheat, milk',description:'Flaky golden pastry filled with spiced potato, vegetables and herbs.'},
  {id:13,name:'Crispy Veg Puff',category:'Snacks',price:99,image:'/images/crispy-veg-puff.png',diet:'veg',allergens:'Wheat, milk',description:'Crispy layered pastry packed with a savory spiced vegetable filling.'},
  {id:14,name:'Air Fryer Veg Aloo Cutlets',category:'Snacks',price:99,image:'/images/air-fryer-veg-aloo-cutlets.png',diet:'veg',allergens:'Wheat',description:'Crispy air-fried potato and vegetable cutlets with a savory spice blend.'},
  {id:15,name:'Air Fryer Onion Rings',category:'Snacks',price:99,image:'/images/air-fryer-onion-rings.png',diet:'veg',allergens:'Wheat',description:'Crunchy golden onion rings with a light seasoned coating.'},
  {id:16,name:'Cheesy Corn Sandwich',category:'Snacks',price:99,image:'/images/cheesy-corn-sandwich.png',diet:'veg',allergens:'Wheat, milk',description:'Toasted sandwich filled with creamy cheese, sweet corn and herbs.'},
  {id:17,name:'Chocolate Chip Cookie',category:'Biscuits',price:99,image:'/images/chocolate-chip-cookie.png',diet:'veg',allergens:'Wheat, milk, egg',description:'A soft-baked cookie packed with rich chocolate chips.'},
  {id:18,name:'Biscoff Cheesecake Cup',category:'Desserts',price:149,image:'/images/biscoff-cheesecake-cup.png',diet:'veg',allergens:'Wheat, milk, soy',description:'Creamy cheesecake layered over a buttery Biscoff crumb base and topped with cookie crumble.'},
  {id:19,name:'Tiramisu',category:'Desserts',price:179,image:'/images/tiramisu.png',diet:'veg',allergens:'Wheat, milk, egg',description:'Classic layers of coffee-soaked sponge, mascarpone cream and cocoa.'},
  {id:20,name:'Fried Croissant Beignets',category:'Croissants',price:149,image:'/images/fried-croissant-beignets.png',diet:'veg',allergens:'Wheat, milk, egg',description:'Golden, sugar-dusted croissant beignets with crisp edges and tender layers.'},
  {id:21,name:'Nutella Cupcake',category:'Cakes',price:129,image:'/images/nutella-cupcake.png',diet:'veg',allergens:'Wheat, milk, egg, nuts',description:'Rich chocolate cupcake topped with swirls of Nutella cream and toasted hazelnuts.'},
  {id:22,name:'Mango Cupcake',category:'Cakes',price:99,image:'/images/mango-cupcake.png',diet:'veg',allergens:'Wheat, milk, egg',description:'Soft golden cupcake crowned with mango pieces and creamy frosting.'},
  {id:23,name:'Soft Cream Buns With Jam',category:'Buns',price:99,image:'/images/soft-cream-buns-with-jam.png',diet:'veg',allergens:'Wheat, milk, egg',description:'Pillowy soft buns filled with smooth cream and a sweet berry jam center.'},
  {id:24,name:'Tiramisu Cream Bun',category:'Buns',price:99,image:'/images/tiramisu-cream-bun.png',diet:'veg',allergens:'Wheat, milk, egg',description:'A soft, golden bun filled with tiramisu cream and finished with cocoa crumbs.'},
  {id:25,name:'Korean Cream Cheese Garlic',category:'Buns',price:129,image:'/images/korean-cream-cheese-garlic.png',diet:'veg',allergens:'Wheat, milk, egg',description:'A golden garlic bun filled with tangy cream cheese and brushed with savory garlic butter.'},
]

function readStorage<T>(key:string, fallback:T):T {
  try { return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback } catch { return fallback }
}

function BrandMark() {
  return <span className="brand-mark logo-mark"><img src="/mimi-bakery-logo.png" alt="Mimi Bakery"/></span>
}

function Header({cartCount,wishlistCount,theme,onThemeToggle}:{cartCount:number;wishlistCount:number;theme:Theme;onThemeToggle:()=>void}) {
  const [open,setOpen] = useState(false)
  const customer = readStorage<Customer|null>('mimi-customer',null)
  return <header className="header"><div className="header-inner">
    <Link className="brand" to="/" aria-label="Mimi Bakery home"><BrandMark/></Link>
    <nav className={open?'nav nav-open':'nav'} aria-label="Main navigation" onClick={()=>setOpen(false)}><NavLink to="/menu" end>Menu</NavLink><NavLink to="/menu?category=Cakes">Cakes</NavLink><NavLink to="/offers">Offers</NavLink><NavLink to="/track">Track</NavLink><Link className="mobile-admin" to="/admin">Admin</Link></nav>
    <div className="header-actions">
      <button className="icon-button theme-toggle" onClick={onThemeToggle} aria-label={`Switch theme (current: ${theme})`} title={`Switch theme · ${theme}`}><span className="theme-icon">{theme==='dark'?<Moon size={18}/>:theme==='berry'?<Sparkles size={18}/>:<Sun size={18}/>}</span></button>
      <Link className="icon-button" to="/wishlist" aria-label="Wishlist"><Heart size={20}/>{wishlistCount>0&&<b className="header-count">{wishlistCount}</b>}</Link>
      <Link className="icon-button" to="/account" aria-label={customer?'My account':'Sign in'}>{customer?<b className="avatar">{customer.name[0]}</b>:<User size={20}/>}</Link>
      <Link className="cart-button" to="/cart"><ShoppingBag size={19}/><span>Cart</span>{cartCount>0&&<b>{cartCount}</b>}</Link>
      <button className="menu-button" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button>
    </div>
  </div></header>
}

function BatchJourney({compact=false}:{compact?:boolean}) {
  const steps=['Ingredients','Baking','Packing','On the way','Delivered']
  return <div className={compact?'journey compact':'journey'} aria-label="Batch journey">{steps.map((step,i)=><div className={i===1?'journey-step active':'journey-step'} key={step}><span className="journey-dot">{i===4?<Check size={13}/>:i+1}</span><span>{step}</span></div>)}</div>
}

function ProductCard({product,onAdd,onWishlist,wishlist}:{product:Product;onAdd:(p:Product)=>void;onWishlist:(id:number)=>void;wishlist:number[]}) {
  const saved=wishlist.includes(product.id)
  return <article className="product-card"><Link className="product-image" to={`/product/${product.id}`}><img src={product.image} alt={product.name}/><span className={`diet ${product.diet}`}>{product.diet==='both'?'Veg & Non-veg':product.diet==='veg'?'Veg':'Non-veg'}</span></Link><button className={saved?'wishlist-button saved':'wishlist-button'} onClick={()=>onWishlist(product.id)} aria-label={saved?'Remove from wishlist':'Add to wishlist'}><Heart size={18} fill={saved?'currentColor':'none'}/></button><div className="product-info"><div><p className="product-category">{product.category}</p><h3><Link to={`/product/${product.id}`}>{product.name}</Link></h3></div><div className="product-bottom"><strong>₹{product.price}</strong><button className="add-button" onClick={()=>onAdd(product)}><Plus size={18}/> Add</button></div></div></article>
}

function Footer() {
  return <footer className="footer"><div className="footer-grid"><div><div className="brand footer-brand"><BrandMark/></div><p>Freshly baked, carefully tracked.</p><p className="footer-note">Made with a little extra love in Mumbai.</p></div><div><h4>Visit us</h4><p>12 Mango Lane<br/>Bandra, Mumbai<br/>Mon–Sun, 8 am–10 pm</p></div><div><h4>Quick links</h4><Link to="/menu">Full menu</Link><Link to="/custom-cakes">Custom cakes</Link><Link to="/track">Track order</Link></div><div><h4>Say hello</h4><p>+91 98765 43210</p><a href="https://wa.me/919876543210?text=Hello%20Mimi%20Bakery" target="_blank" rel="noreferrer">Chat on WhatsApp ↗</a><button className="back-to-top" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}>Back to top <ArrowUp size={15}/></button></div></div><div className="footer-bottom"><span>© 2026 Mimi Bakery</span><span>Fresh bakes. Good days.</span></div></footer>
}

function MotionEffects() {
  const location=useLocation()
  useEffect(()=>{
    window.scrollTo({top:0,behavior:'smooth'})
    const targets=document.querySelectorAll<HTMLElement>('main > section, main > .section, main > .inner-page > *')
    if(!('IntersectionObserver' in window)) return
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    },{threshold:.12,rootMargin:'0px 0px -36px 0px'})
    targets.forEach((target,index)=>{
      target.classList.add('reveal-on-scroll')
      target.style.setProperty('--reveal-delay',`${Math.min(index*65,260)}ms`)
      observer.observe(target)
    })
    return ()=>observer.disconnect()
  },[location.pathname])
  return null
}

function CustomCursor() {
  const ring=useRef<HTMLDivElement>(null)
  const dot=useRef<HTMLDivElement>(null)
  useEffect(()=>{
    if(!window.matchMedia('(pointer: fine)').matches) return
    document.body.classList.add('has-custom-cursor')
    const move=(event:PointerEvent)=>{
      const position=`translate3d(${event.clientX}px,${event.clientY}px,0)`
      if(ring.current) ring.current.style.transform=position
      if(dot.current) dot.current.style.transform=position
      const target=event.target
      document.body.classList.toggle('cursor-hover',target instanceof Element&&!!target.closest('a,button,[role="button"],input,select,textarea'))
    }
    const leave=()=>document.body.classList.remove('cursor-hover')
    window.addEventListener('pointermove',move,{passive:true})
    document.documentElement.addEventListener('pointerleave',leave)
    return ()=>{
      window.removeEventListener('pointermove',move)
      document.documentElement.removeEventListener('pointerleave',leave)
      document.body.classList.remove('has-custom-cursor','cursor-hover')
    }
  },[])
  return <><div className="cursor-ring" ref={ring} aria-hidden="true"/><div className="cursor-dot" ref={dot} aria-hidden="true"/></>
}

function ScrollProgress() {
  useEffect(()=>{
    const update=()=>{
      const scrollable=document.documentElement.scrollHeight-window.innerHeight
      const progress=scrollable>0?window.scrollY/scrollable:0
      document.documentElement.style.setProperty('--scroll-progress',String(progress))
    }
    update()
    window.addEventListener('scroll',update,{passive:true})
    window.addEventListener('resize',update)
    return ()=>{
      window.removeEventListener('scroll',update)
      window.removeEventListener('resize',update)
    }
  },[])
  return <div className="scroll-progress" aria-hidden="true"/>
}

function Home({onAdd,onWishlist,wishlist}:{onAdd:(p:Product)=>void;onWishlist:(id:number)=>void;wishlist:number[]}) {
  return <main><section className="hero-section"><div className="hero-copy"><p className="eyebrow">Baked fresh in small batches</p><h1>Freshly baked,<br/><em>carefully tracked.</em></h1><p className="hero-lead">From oven to doorstep, every batch is made with care and delivered while it is still wonderfully fresh.</p><div className="hero-actions"><Link className="button primary" to="/menu">Order now <ArrowRight size={18}/></Link><Link className="button secondary" to="/custom-cakes">Custom cake</Link></div></div><div className="hero-visual"><div className="hero-badge"><span>Fresh<br/>today</span></div><img src="/images/dessert-cups.png" alt="Raspberry cream dessert cups"/></div></section><div className="journey-wrap"><BatchJourney/></div>
  <section className="section"><div className="section-heading"><div><p className="eyebrow">Fresh from the oven</p><h2>Today’s fresh batch</h2></div><Link className="text-link" to="/menu">View full menu <ArrowRight size={16}/></Link></div><div className="product-grid">{products.slice(0,4).map(p=><ProductCard key={p.id} product={p} onAdd={onAdd} onWishlist={onWishlist} wishlist={wishlist}/>)}</div></section>
  <section className="section feature-section"><div className="feature-image"><img src="/images/love-cake.png" alt="Chocolate love cake in a bakery box"/></div><div className="feature-copy"><p className="eyebrow">Weekend special</p><h2>A little more to celebrate</h2><p>Chocolate, cookies and hand-piped love — a weekend cake made for sharing.</p><Link className="button primary" to="/custom-cakes">Create a cake <ArrowRight size={18}/></Link></div></section>
  <section className="section offers-section"><div className="section-heading"><div><p className="eyebrow">Good things, sweeter</p><h2>Offers for every day</h2></div></div><div className="offer-grid"><article className="offer-card berry"><span>Save ₹80</span><h3>Tea & a bun</h3><p>A cosy break for ₹149.</p><Link to="/menu">Order combo <ChevronRight size={16}/></Link></article><article className="offer-card yellow"><span>Student favourite</span><h3>Puff + juice</h3><p>A tasty lunch from ₹139.</p><Link to="/menu">Grab a snack <ChevronRight size={16}/></Link></article><article className="offer-card mint"><span>Made for you</span><h3>Birthday package</h3><p>Cake, candles and decoration.</p><Link to="/custom-cakes">Start planning <ChevronRight size={16}/></Link></article></div></section></main>
}

function MenuPage({onAdd,onWishlist,wishlist}:{onAdd:(p:Product)=>void;onWishlist:(id:number)=>void;wishlist:number[]}) {
  const [category,setCategory]=useState('All')
  const [query,setQuery]=useState('')
  const [diet,setDiet]=useState('All')
  const [sort,setSort]=useState('Featured')
  const [maxPrice,setMaxPrice]=useState(250)
  let filtered=products.filter(p=>(category==='All'||p.category===category)&&p.name.toLowerCase().includes(query.toLowerCase())&&(diet==='All'||(diet==='Veg'?p.diet!=='non-veg':p.diet!=='veg'))&&p.price<=maxPrice)
  if(sort==='Price: low') filtered=[...filtered].sort((a,b)=>a.price-b.price)
  if(sort==='Price: high') filtered=[...filtered].sort((a,b)=>b.price-a.price)
  const categories=['All','Buns','Cakes','Croissants','Biscuits','Snacks','Desserts']
  return <main className="inner-page"><div className="page-heading"><p className="eyebrow">The complete menu</p><h1>Choose your fresh bake</h1></div><div className="menu-tools"><div className="categories">{categories.map(c=><button className={category===c?'active':''} onClick={()=>setCategory(c)} key={c}>{c}</button>)}</div><label className="search-field"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search the menu"/></label></div><div className="filter-bar"><div><button className={diet==='All'?'active':''} onClick={()=>setDiet('All')}>All</button><button className={diet==='Veg'?'active':''} onClick={()=>setDiet('Veg')}>Vegetarian</button><button className={diet==='Non-veg'?'active':''} onClick={()=>setDiet('Non-veg')}>Non-vegetarian</button></div><label>Up to ₹{maxPrice}<input type="range" min="80" max="250" step="10" value={maxPrice} onChange={e=>setMaxPrice(Number(e.target.value))}/></label><select aria-label="Sort products" value={sort} onChange={e=>setSort(e.target.value)}><option>Featured</option><option>Price: low</option><option>Price: high</option></select></div>{filtered.length?<div className="product-grid menu-grid">{filtered.map(p=><ProductCard key={p.id} product={p} onAdd={onAdd} onWishlist={onWishlist} wishlist={wishlist}/>)}</div>:<div className="empty-state"><h2>No bakes found</h2><p>Try another category or set of filters.</p></div>}</main>
}

function ProductPage({onAdd,onWishlist,wishlist}:{onAdd:(p:Product)=>void;onWishlist:(id:number)=>void;wishlist:number[]}) {
  const id=Number(window.location.pathname.split('/').pop())
  const product=products.find(p=>p.id===id)||products[0]
  const [reviews,setReviews]=useState<Review[]>(()=>readStorage<Review[]>('mimi-reviews',[]))
  const [rating,setRating]=useState(5)
  const [text,setText]=useState('')
  const productReviews=reviews.filter(r=>r.productId===product.id)
  const submit=(e:React.FormEvent)=>{e.preventDefault();const customer=readStorage<Customer|null>('mimi-customer',null);const next=[...reviews,{productId:product.id,name:customer?.name||'Guest baker',rating,text}];setReviews(next);localStorage.setItem('mimi-reviews',JSON.stringify(next));setText('')}
  return <main className="inner-page product-page"><Link className="back-link" to="/menu">← Back to menu</Link><div className="product-detail"><div className="detail-image"><img src={product.image} alt={product.name}/><span className={`diet ${product.diet}`}>{product.diet==='both'?'Vegetarian & non-vegetarian':product.diet==='veg'?'Vegetarian':'Non-vegetarian'}</span></div><div className="detail-copy"><p className="eyebrow">{product.category}</p><h1>{product.name}</h1><p className="detail-price">₹{product.price}</p><p>{product.description}</p><p className="allergen"><b>Allergens:</b> {product.allergens}</p><div className="detail-actions"><button className="button primary" onClick={()=>onAdd(product)}><ShoppingBag size={18}/> Add to cart</button><button className={wishlist.includes(product.id)?'detail-wishlist saved':'detail-wishlist'} onClick={()=>onWishlist(product.id)}><Heart size={18} fill={wishlist.includes(product.id)?'currentColor':'none'}/> Save</button></div></div></div>
  <section className="reviews"><h2>Customer reviews</h2>{productReviews.length?productReviews.map((r,i)=><article className="review" key={i}><b>{r.name}</b><div>{[1,2,3,4,5].map(n=><Star key={n} size={15} fill={n<=r.rating?'currentColor':'none'}/>)}</div><p>{r.text}</p></article>):<p className="muted">No reviews yet. Be the first to leave one.</p>}<form className="review-form" onSubmit={submit}><h3>Write a review</h3><label>Rating<select value={rating} onChange={e=>setRating(Number(e.target.value))}><option value="5">5 — Excellent</option><option value="4">4 — Good</option><option value="3">3 — Okay</option><option value="2">2 — Poor</option><option value="1">1 — Needs improvement</option></select></label><label>Your review<textarea required value={text} onChange={e=>setText(e.target.value)} placeholder="Share your experience"/></label><button className="button primary" type="submit">Submit review</button></form></section></main>
}

function WishlistPage({wishlist,onWishlist,onAdd}:{wishlist:number[];onWishlist:(id:number)=>void;onAdd:(p:Product)=>void}) {
  const items=products.filter(p=>wishlist.includes(p.id))
  return <main className="inner-page"><div className="page-heading"><p className="eyebrow">Saved for later</p><h1>Your wishlist</h1></div>{items.length?<div className="product-grid menu-grid">{items.map(p=><ProductCard key={p.id} product={p} onAdd={onAdd} onWishlist={onWishlist} wishlist={wishlist}/>)}</div>:<div className="empty-state"><Heart size={36}/><h2>Your wishlist is empty</h2><p>Save the bakes you love while browsing the menu.</p><Link className="button primary" to="/menu">Browse menu</Link></div>}</main>
}

function AccountPage() {
  const [customer,setCustomer]=useState<Customer|null>(()=>readStorage<Customer|null>('mimi-customer',null))
  const [mode,setMode]=useState<'signin'|'signup'>('signin')
  const submit=(e:React.FormEvent<HTMLFormElement>)=>{e.preventDefault();const data=new FormData(e.currentTarget);const next={name:String(data.get('name')||'Mimi Customer'),email:String(data.get('email'))};setCustomer(next);localStorage.setItem('mimi-customer',JSON.stringify(next))}
  const signOut=()=>{setCustomer(null);localStorage.removeItem('mimi-customer')}
  if(customer) return <main className="inner-page account-page"><div className="account-card"><span className="avatar large">{customer.name[0]}</span><p className="eyebrow">My account</p><h1>{customer.name}</h1><p>{customer.email}</p><div className="account-links"><Link to="/track">Track latest order <ChevronRight size={16}/></Link><Link to="/wishlist">View wishlist <ChevronRight size={16}/></Link><Link to="/orders">My orders <ChevronRight size={16}/></Link></div><button className="button secondary" onClick={signOut}>Sign out</button></div></main>
  return <main className="inner-page auth-page"><div className="auth-card"><p className="eyebrow">Welcome to Mimi</p><h1>{mode==='signin'?'Sign in':'Create account'}</h1><div className="auth-tabs"><button className={mode==='signin'?'active':''} onClick={()=>setMode('signin')}>Sign in</button><button className={mode==='signup'?'active':''} onClick={()=>setMode('signup')}>Create account</button></div><form onSubmit={submit}>{mode==='signup'&&<label>Full name<input name="name" required placeholder="Your name"/></label>}<label>Email address<input name="email" type="email" required placeholder="you@example.com"/></label><label>Password<input type="password" required minLength={6} placeholder="At least 6 characters"/></label><button className="button primary" type="submit">{mode==='signin'?'Sign in':'Create account'}</button></form><p className="auth-note">Demo account — details are saved only in this browser.</p></div></main>
}

function CartPage({cart,setCart}:{cart:Record<number,number>;setCart:(c:Record<number,number>)=>void}) {
  const items=products.filter(p=>cart[p.id]).map(p=>({...p,quantity:cart[p.id]}))
  const total=items.reduce((sum,p)=>sum+p.price*p.quantity,0)
  const change=(id:number,delta:number)=>{const next={...cart};next[id]=(next[id]||0)+delta;if(next[id]<=0)delete next[id];setCart(next)}
  if(!items.length)return <main className="inner-page empty-cart"><div className="empty-state"><ShoppingBag size={36}/><h1>Your cart is empty</h1><p>Browse the menu and find something freshly baked.</p><Link className="button primary" to="/menu">Browse menu</Link></div></main>
  return <main className="inner-page cart-page"><div className="page-heading"><p className="eyebrow">Your order</p><h1>Shopping cart</h1></div><div className="cart-layout"><div className="cart-items">{items.map(p=><article className="cart-item" key={p.id}><img src={p.image} alt={p.name}/><div><p className="product-category">{p.category}</p><h3>{p.name}</h3><b>₹{p.price}</b></div><div className="quantity"><button onClick={()=>change(p.id,-1)}><Minus size={16}/></button><span>{p.quantity}</span><button onClick={()=>change(p.id,1)}><Plus size={16}/></button></div></article>)}</div><aside className="summary"><h2>Order summary</h2><div><span>Subtotal</span><b>₹{total}</b></div><div><span>Delivery</span><b>{total>=500?'Free':'₹40'}</b></div><div className="summary-total"><span>Total</span><b>₹{total>=500?total:total+40}</b></div><Link className="button primary" to="/checkout">Proceed to checkout <ArrowRight size={18}/></Link><p className="payment-note">Cash or UPI on delivery</p></aside></div></main>
}

function Checkout({cart,setCart}:{cart:Record<number,number>;setCart:(c:Record<number,number>)=>void}) {
  const [placed,setPlaced]=useState(false)
  const [orderId,setOrderId]=useState('')
  const submit=(e:React.FormEvent<HTMLFormElement>)=>{e.preventDefault();const data=new FormData(e.currentTarget);const items=products.filter(p=>cart[p.id]).map(p=>({name:p.name,quantity:cart[p.id],price:p.price}));const subtotal=items.reduce((s,i)=>s+i.quantity*i.price,0);const id=`MB-${Math.floor(1000+Math.random()*9000)}`;const order:Order={id,name:String(data.get('name')),phone:String(data.get('phone')),address:String(data.get('address')),items,total:subtotal+(subtotal>=500?0:40),status:'received',date:new Date().toLocaleDateString()};const orders=readStorage<Order[]>('mimi-orders',[]);localStorage.setItem('mimi-orders',JSON.stringify([order,...orders]));setOrderId(id);setPlaced(true);setCart({})}
  if(placed)return <main className="inner-page success-page"><div className="success-icon"><Check/></div><p className="eyebrow">Order received</p><h1>Thank you! We’re baking it.</h1><p>Your order <b>#{orderId}</b> is received and can be tracked in real time.</p><Link className="button primary" to={`/track?order=${orderId}`}>Track my order</Link></main>
  return <main className="inner-page checkout-page"><div className="page-heading"><p className="eyebrow">Almost there</p><h1>Checkout</h1></div><form className="checkout-form" onSubmit={submit}><fieldset><legend>Contact & delivery</legend><label>Full name<input name="name" required placeholder="Your name"/></label><label>Phone number<input name="phone" required type="tel" placeholder="+91 98765 43210"/></label><label className="full">Delivery address<textarea name="address" required placeholder="Flat, building, street and landmark"/></label><label>Preferred slot<select><option>10:00–12:00</option><option>12:00–14:00</option><option>16:00–18:00</option><option>18:00–20:00</option></select></label><label>Payment method<select><option>Cash on delivery</option><option>UPI on delivery</option></select></label></fieldset><button className="button primary" type="submit">Place order <ArrowRight size={18}/></button></form></main>
}

function Offers() {
  return <main className="inner-page"><div className="page-heading"><p className="eyebrow">Make the everyday sweeter</p><h1>Fresh offers</h1></div><div className="offer-grid large"><article className="offer-card berry"><span>Weekend deal</span><h3>Tea + Mangalore bun</h3><p>Two warm bakes and two cups of tea for ₹249.</p><Link to="/menu">Get the combo <ChevronRight size={16}/></Link></article><article className="offer-card yellow"><span>Student offer</span><h3>Puff + juice</h3><p>Show your student card for the lunch special.</p><Link to="/menu">Order now <ChevronRight size={16}/></Link></article><article className="offer-card mint"><span>Birthday package</span><h3>Cake & celebration</h3><p>Personalised cake, candles and decorations.</p><Link to="/custom-cakes">Plan it <ChevronRight size={16}/></Link></article></div></main>
}

function CustomCakes() {
  const [sent,setSent]=useState(false)
  if(sent)return <main className="inner-page success-page"><div className="success-icon"><Check/></div><h1>Your cake idea is with us</h1><p>We’ll call you shortly to confirm the design and delivery details.</p><Link className="button primary" to="/menu">Back to menu</Link></main>
  return <main className="inner-page custom-page"><div className="custom-copy"><p className="eyebrow">Made especially for you</p><h1>Design your celebration cake</h1><p>Choose the size, flavour and a little of the story. We’ll take care of the rest.</p><img src="/images/love-cake.png" alt="Custom chocolate celebration cake"/></div><form className="checkout-form" onSubmit={e=>{e.preventDefault();setSent(true)}}><fieldset><legend>Cake details</legend><label>Occasion<select><option>Birthday</option><option>Anniversary</option><option>Congratulations</option></select></label><label>Size<select><option>Mini 500 g</option><option>Small 1 kg</option><option>Medium 1.5 kg</option><option>Large 2 kg</option></select></label><label>Flavour<select><option>Chocolate</option><option>Vanilla</option><option>Red velvet</option><option>Mango</option></select></label><label className="full">Message on cake<input placeholder="Happy birthday, Maya!"/></label><label className="full">Delivery date<input required type="date"/></label><label className="full">Your notes<textarea placeholder="Colours, theme or photo details"/></label></fieldset><button className="button primary" type="submit">Request this cake <ArrowRight size={18}/></button></form></main>
}

function Track() {
  const params=new URLSearchParams(window.location.search)
  const orders=readStorage<Order[]>('mimi-orders',[])
  const order=orders.find(o=>o.id===params.get('order'))||orders[0]
  const statuses=['received','baking','packed','out_for_delivery','delivered']
  const statusIndex=order?Math.max(0,statuses.indexOf(order.status)):3
  const labels=['Ingredients','Baking','Packing','On the way','Delivered']
  const texts=['Checked and weighed','Fresh batch in progress','Packed with care','Rider is on the route','At your doorstep']
  return <main className="inner-page track-page"><div className="page-heading"><p className="eyebrow">{order?`Order #${order.id}`:'Order #MB-2048'}</p><h1>Follow your fresh bake</h1></div><div className="track-card"><div className="track-status"><div><span>Estimated arrival</span><h2>{order?.status==='delivered'?'Delivered':'Today, 6:30 pm'}</h2></div><span className="status-pill">{order?labels[Math.max(statusIndex,0)]:'On the way'}</span></div><div className="track-journey">{labels.map((title,i)=><div className={i<statusIndex?'track-step done':i===statusIndex?'track-step current':'track-step'} key={title}><span className="track-dot">{i<statusIndex?<Check size={15}/>:i+1}</span><div><h3>{title}</h3><p>{texts[i]}</p></div></div>)}</div>{order&&<div className="track-items"><h3>Items</h3>{order.items.map(i=><div key={i.name}><span>{i.quantity} × {i.name}</span><b>₹{i.quantity*i.price}</b></div>)}</div>}</div></main>
}

function OrdersPage() {
  const orders=readStorage<Order[]>('mimi-orders',[])
  return <main className="inner-page"><div className="page-heading"><p className="eyebrow">My orders</p><h1>Order history</h1></div>{orders.length?<div className="order-history">{orders.map(o=><article key={o.id}><div><p className="eyebrow">#{o.id} · {o.date}</p><h3>{o.items.map(i=>i.name).join(', ')}</h3></div><b>₹{o.total}</b><span className="status-pill">{o.status.replaceAll('_',' ')}</span><Link className="button secondary" to={`/track?order=${o.id}`}>Track</Link></article>)}</div>:<div className="empty-state"><ShoppingBag size={36}/><h2>No orders yet</h2><p>Place an order and it will appear here.</p><Link className="button primary" to="/menu">Browse menu</Link></div>}</main>
}

function Admin() {
  const [section,setSection]=useState('Dashboard')
  const [orders,setOrders]=useState<Order[]>(()=>readStorage<Order[]>('mimi-orders',[]))
  const sampleOrders:Order[]=orders.length?orders:[{id:'MB-2048',name:'Asha Rao',phone:'9876543210',address:'Bandra',items:[{name:'Coconut Mango Mousse Cups',quantity:2,price:129}],total:258,status:'out_for_delivery',date:'22 Dec 2026'}]
  const updateStatus=(id:string,status:string)=>{const next=orders.map(o=>o.id===id?{...o,status}:o);setOrders(next);localStorage.setItem('mimi-orders',JSON.stringify(next))}
  const modules=['Dashboard','Inventory','Suppliers','Purchasing','Production','Orders','Delivery','Finance','Staff']
  const data:Record<string,string[][]>={
    Inventory:[['Maida','Low · 18 kg','Reorder at 25 kg'],['Butter','42 kg','Healthy'],['Dark chocolate','8 kg','Reorder at 12 kg']],
    Suppliers:[['Fresh Mart','Flour, butter','2 days','4.8'],['Cocoa House','Chocolate, cocoa','3 days','4.6'],['Daily Dairy','Milk, cream','1 day','4.9']],
    Purchasing:[['PO-104','Fresh Mart','Ordered','₹4,800'],['PO-103','Cocoa House','Received','₹3,200'],['PO-102','Daily Dairy','Received','₹2,150']],
    Production:[['Mangalore bun bites','48 units','Baking'],['Crispy Creamy Chicken Roll','36 units','Received'],['Coconut cookies','60 units','Packing']],
    Delivery:[['MB-2048','Arjun','Bandra','On the way'],['MB-2041','Meera','Khar','Packed'],['MB-2038','Arjun','Andheri','Delivered']],
    Finance:[['Cash sales','₹18,420','Income'],['Ingredients','₹6,200','Expense'],['Packaging','₹1,480','Expense']],
    Staff:[['Mimi','Owner','Morning'],['Arjun','Delivery rider','Evening'],['Nisha','Baker','Morning'],['Ravi','Packing','Afternoon']]
  }
  const tableHeadings=section==='Inventory'?['Item','Stock','Action']:section==='Suppliers'?['Supplier','Items','Lead time','Rating']:section==='Purchasing'?['Purchase order','Supplier','Status','Amount']:section==='Production'?['Batch','Plan','Status']:section==='Delivery'?['Order','Rider','Zone','Status']:section==='Finance'?['Category','Amount','Type']:['Name','Role','Shift']

  return (
    <main className="admin-page">
      <aside className="admin-nav">
        <Link className="brand" to="/"><BrandMark/></Link>
        <nav>{modules.map(module=><button className={section===module?'active':''} onClick={()=>setSection(module)} key={module}>{module}</button>)}</nav>
      </aside>
      <section className="admin-content">
        <div className="admin-heading">
          <div><p className="eyebrow">Tuesday, 22 December</p><h1>{section==='Dashboard'?'Good morning, Mimi':section}</h1></div>
          <Link className="status-pill" to="/">View customer site</Link>
        </div>
        {section==='Dashboard'?(
          <>
            <div className="metric-grid">
              <article><span>Orders today</span><b>{24+orders.length}</b><small>Includes demo orders</small></article>
              <article><span>Low-stock items</span><b>3</b><small>Needs attention</small></article>
              <article><span>Expiring in 3 days</span><b>5</b><small>Use FEFO first</small></article>
              <article><span>Profit today</span><b>₹8,420</b><small>After expenses</small></article>
            </div>
            <div className="admin-grid">
              <article className="admin-panel">
                <h2>Today’s production</h2>
                {['Mangalore bun bites','Crispy Creamy Chicken Roll','Coconut cookies','Chocolate Fudge Brownie Sundae'].map((item,index)=><div className="production-row" key={item}><span>{item}</span><b>{[48,36,60,18][index]} units</b></div>)}
              </article>
              <article className="admin-panel"><h2>Low stock</h2>{['Maida','Butter','Dark chocolate'].map(item=><div className="production-row" key={item}><span>{item}</span><b className="low">Reorder</b></div>)}</article>
            </div>
          </>
        ):section==='Orders'?(
          <article className="admin-panel">
            <h2>Customer orders</h2>
            <div className="admin-table">
              <div className="admin-table-head"><b>Order</b><b>Customer</b><b>Total</b><b>Status</b></div>
              {sampleOrders.map(order=>(
                <div className="admin-table-row" key={order.id}>
                  <span>{order.id}</span><span>{order.name}</span><b>₹{order.total}</b>
                  <select value={order.status} onChange={event=>updateStatus(order.id,event.target.value)} disabled={!orders.find(item=>item.id===order.id)}>
                    <option value="received">Received</option><option value="baking">Baking</option><option value="packed">Packed</option><option value="out_for_delivery">Out for delivery</option><option value="delivered">Delivered</option>
                  </select>
                </div>
              ))}
            </div>
          </article>
        ):(
          <article className="admin-panel">
            <h2>{section} overview</h2>
            <div className="admin-table">
              <div className="admin-table-head">{tableHeadings.map(heading=><b key={heading}>{heading}</b>)}</div>
              {data[section].map((row,index)=>(
                <div className="admin-table-row" key={index}>
                  {row.map((value,column)=><span className={column===1&&section==='Inventory'?'low':''} key={column}>{value}</span>)}
                </div>
              ))}
            </div>
          </article>
        )}
      </section>
    </main>
  )
}

function App() {
  const [cart,setCart]=useState<Record<number,number>>(()=>readStorage<Record<number,number>>('mimi-cart',{}))
  const [wishlist,setWishlist]=useState<number[]>(()=>readStorage<number[]>('mimi-wishlist',[]))
  const [theme,setTheme]=useState<Theme>(()=>readStorage<Theme>('mimi-theme','light'))
  const [notice,setNotice]=useState('')
  useEffect(()=>localStorage.setItem('mimi-cart',JSON.stringify(cart)),[cart])
  useEffect(()=>localStorage.setItem('mimi-wishlist',JSON.stringify(wishlist)),[wishlist])
  useEffect(()=>{
    localStorage.setItem('mimi-theme',JSON.stringify(theme))
    document.documentElement.dataset.theme=theme
  },[theme])
  useEffect(()=>{
    if(!notice) return
    const timeout=window.setTimeout(()=>setNotice(''),2400)
    return ()=>window.clearTimeout(timeout)
  },[notice])
  const cartCount=Object.values(cart).reduce((sum,qty)=>sum+qty,0)
  const addToCart=(product:Product)=>{
    setCart(current=>({...current,[product.id]:(current[product.id]||0)+1}))
    setNotice(`${product.name} added to your bag`)
  }
  const toggleWishlist=(id:number)=>{
    const saved=wishlist.includes(id)
    setWishlist(current=>current.includes(id)?current.filter(i=>i!==id):[...current,id])
    setNotice(saved?'Removed from your wishlist':'Saved to your wishlist')
  }
  const cycleTheme=()=>setTheme(current=>current==='light'?'dark':current==='dark'?'berry':'light')
  return <BrowserRouter><div className={`app-shell theme-${theme}`}><MotionEffects/><ScrollProgress/><CustomCursor/><Routes><Route path="/admin" element={<Admin/>}/><Route path="*" element={<><Header cartCount={cartCount} wishlistCount={wishlist.length} theme={theme} onThemeToggle={cycleTheme}/><Routes><Route path="/" element={<Home onAdd={addToCart} onWishlist={toggleWishlist} wishlist={wishlist}/>}/><Route path="/menu" element={<MenuPage onAdd={addToCart} onWishlist={toggleWishlist} wishlist={wishlist}/>}/><Route path="/product/:id" element={<ProductPage onAdd={addToCart} onWishlist={toggleWishlist} wishlist={wishlist}/>}/><Route path="/wishlist" element={<WishlistPage wishlist={wishlist} onWishlist={toggleWishlist} onAdd={addToCart}/>}/><Route path="/account" element={<AccountPage/>}/><Route path="/orders" element={<OrdersPage/>}/><Route path="/offers" element={<Offers/>}/><Route path="/custom-cakes" element={<CustomCakes/>}/><Route path="/cart" element={<CartPage cart={cart} setCart={setCart}/>}/><Route path="/checkout" element={<Checkout cart={cart} setCart={setCart}/>}/><Route path="/track" element={<Track/>}/></Routes><Footer/></>} /></Routes><div className={`toast ${notice?'toast-visible':''}`} role="status" aria-live="polite"><Check size={17}/>{notice}</div></div></BrowserRouter>
}

export default App
