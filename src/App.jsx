import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Sparkles from './Sparkles.jsx'
import * as D from './data.js'

const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-')
const ENDPOINT=import.meta.env.VITE_FORMSPREE_ENDPOINT||''
const reveal={initial:{opacity:0,y:24},whileInView:{opacity:1,y:0},viewport:{once:true,margin:'-60px'},transition:{duration:.8}}

// Replaceable image: drop /public/images/<slug>.jpg; a gold-on-wine fallback shows until then.
function Img({name,className=''}){
  const [bad,setBad]=useState(false)
  return bad
    ? <div className={`${className} flex items-center justify-center bg-gradient-to-br from-wine to-ink text-gold/60 font-serif text-3xl`}>✦</div>
    : <img src={`/images/${slug(name)}.jpg`} alt={name} loading="lazy" onError={()=>setBad(true)} className={`${className} object-cover`}/>
}
const Head=({title,sub,id})=>(
  <motion.div {...reveal} className="text-center mb-12" id={id}>
    <h2 className="glow-h text-4xl md:text-6xl text-ivory">{title}</h2><div className="divider">◆</div>
    {sub&&<p className="font-serif italic text-xl text-gold/90 max-w-xl mx-auto">{sub}</p>}
  </motion.div>)
// Official logo, taken unaltered from the catalogue.
const Logo=({size='w-64 md:w-96'})=><img src="/images/logo.png" alt="Glowra SFX – Wedding & Event Special Effects" className={`${size} mx-auto h-auto drop-shadow-[0_0_30px_rgba(201,162,77,.25)]`}/>

function Loader(){
  return <motion.div exit={{opacity:0}} transition={{duration:.8}} className="fixed inset-0 z-[100] bg-ink flex items-center justify-center">
    <motion.div initial={{opacity:0,scale:.9}} animate={{opacity:1,scale:1}} transition={{duration:1.2}} className="rounded-full shadow-[0_0_70px_rgba(201,162,77,.35)]"><Logo size="w-44 md:w-56"/></motion.div></motion.div>
}

const links=[['About','about'],['Effects','effects'],['Pricing','pricing'],['Packages','packages'],['Add-ons','addons'],['Events','events'],['Contact','contact']]
function Nav({open}){
  const [m,setM]=useState(false)
  return <header className="fixed top-0 inset-x-0 z-40 bg-ink/80 backdrop-blur border-b border-gold/20">
    <nav className="mx-auto max-w-7xl flex items-center justify-between px-5 h-16">
      <a href="#top" aria-label="Glowra SFX home" className="flex items-center gap-3"><img src="/images/logo.png" alt="" className="h-11 w-11"/><span className="font-serif tracking-[.3em] text-xl hidden sm:block">GLOWRA <span className="text-gold text-xs">SFX</span></span></a>
      <ul className="hidden lg:flex gap-7 text-sm tracking-wider">{links.map(([l,i])=><li key={i}><a className="hover:text-gold transition" href={`#${i}`}>{l}</a></li>)}</ul>
      <button onClick={open} className="btn hidden lg:block !py-2">Book your date</button>
      <button aria-label="Menu" aria-expanded={m} onClick={()=>setM(!m)} className="lg:hidden text-gold text-2xl">{m?'✕':'☰'}</button>
    </nav>
    {m&&<ul className="lg:hidden bg-ink border-t border-gold/20 px-5 py-4 space-y-3">{links.map(([l,i])=><li key={i}><a onClick={()=>setM(false)} href={`#${i}`} className="block py-1">{l}</a></li>)}
      <li><button onClick={()=>{setM(false);open()}} className="btn w-full">Book your date</button></li></ul>}
  </header>
}

function Hero({open}){
  return <section id="top" className="relative min-h-screen flex items-center justify-center text-center px-5 overflow-hidden">
    <div className="absolute inset-0 bg-[url('/images/hero.jpg')] bg-cover bg-center opacity-40"/>
    <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-wine/40 to-ink"/>
    <div className="relative z-10 pt-16">
      <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:2.2,duration:1.2}}><Logo/>
                <h1 className="glow-h italic text-3xl md:text-5xl mt-4 text-ivory">Make Every Moment Glow.</h1>
        <div className="mt-10 flex flex-wrap gap-4 justify-center">
          <a href="#effects" className="btn btn-fill">Explore Our Effects</a><button onClick={open} className="btn">Book Your Date</button></div></motion.div></div></section>
}

const Section=({id,children,dark,sparkle})=>(
  <section id={id} data-sparkle={sparkle?'':undefined} className={`relative py-24 px-5 ${dark?'bg-wine/70':''}`}><div className="mx-auto max-w-6xl relative z-10">{children}</div></section>)

function About(){return <Section id="about">
  <Head title="Where Light Meets Love"/>
  <motion.p {...reveal} className="font-serif text-xl md:text-2xl text-center max-w-3xl mx-auto leading-relaxed mb-14">Glowra SFX creates the moments your guests will remember long after the music fades. We bring a refined, cinematic touch to weddings and celebrations: sparks that frame the entry, clouds that carry the first dance, and confetti that turns a happy second into a lasting memory.</motion.p>
  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{D.features.map(([t,d])=><motion.div key={t} {...reveal} className="gold-card p-6 bg-wine2/40"><h3 className="text-2xl text-gold mb-2">{t}</h3><p className="text-sm text-ivory/80">{d}</p></motion.div>)}</div>
  <h3 className="text-center text-gold mt-20 mb-8 tracking-widest text-sm font-sans">FROM FIRST CALL TO FINAL SPARK</h3>
  <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">{D.steps.map(([t,d],i)=><li key={t} className="text-center"><div className="font-serif text-5xl text-gold/70">0{i+1}</div><h4 className="text-2xl">{t}</h4><p className="text-sm text-ivory/75">{d}</p></li>)}</ol>
</Section>}

const ImgCard=({name,desc,h='h-60'})=>(
  <motion.article {...reveal} className="gold-card overflow-hidden group bg-wine2/50">
    <div className={`${h} overflow-hidden`}><Img name={name} className="w-full h-full transition duration-700 group-hover:scale-110"/></div>
    <div className="p-5"><h3 className="text-2xl">{name}</h3>{desc&&<p className="text-sm text-ivory/75 mt-2">{desc}</p>}</div></motion.article>)

function Effects(){return <Section id="effects" dark sparkle>
  <Head title="Our effects, your moment"/>
  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{D.effects.map(([n,d])=><ImgCard key={n} name={n} desc={d}/>)}</div></Section>}

const CIMG={'Sparkular Machine Unlimited':'Cold Spark Fountains','Low Fog':'Dancing Low Fog','Bubble Machine (Bubble + Smoke)':'Bubble Magic','CO2 Hand Gun Confetti':'CO2 Confetti Blast','Laser':'Couple Laser + Smoker'}
function Pricing({open}){return <Section id="pricing" sparkle>
  <Head title="Find your perfect fit" sub="Five wedding collections, from an elegant essential to a full cinematic experience."/>
  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{D.collections.map(([n,t,u,p,hot])=>
    <motion.div key={t} {...reveal} className="gold-card p-7 relative bg-ink/60 text-center">
      {hot&&<span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold text-ink text-[11px] tracking-widest px-4 py-1 rounded-full whitespace-nowrap">MOST LOVED</span>}
      <div className="h-44 -mx-7 -mt-7 mb-5 overflow-hidden rounded-t-2xl"><Img name={CIMG[t]} className="w-full h-full"/></div><div className="text-gold font-serif text-xl">{n}</div><h3 className="text-2xl mt-1">{t}</h3><p className="text-sm text-ivory/70 mt-1">{u}</p>
      <p className="text-xs tracking-widest text-gold mt-5">INVESTMENT</p><p className="font-serif text-4xl text-gold">{p}</p></motion.div>)}</div>
  <p className="text-center text-xs tracking-widest text-ivory/60 mt-8">ALL PRICES IN INR</p></Section>}

const PIMG={Spark:'Cold Spark Fountains',Aura:'Bubble Magic',Radiance:'Couple Laser + Smoker'}
function Packages({open}){return <Section id="packages" dark>
  <Head title="Exclusive Wedding Combo Packages"/>
  <div className="grid lg:grid-cols-3 gap-6">{D.packages.map(([n,t,p,items],i)=>
    <motion.div key={t} {...reveal} className={`gold-card p-8 bg-ink/70 flex flex-col ${i===2?'border-gold shadow-[0_0_40px_rgba(201,162,77,.2)]':''}`}>
      <div className="h-44 -mx-8 -mt-8 mb-6 overflow-hidden rounded-t-2xl"><Img name={PIMG[t]} className="w-full h-full"/></div><div className="text-gold text-sm tracking-widest">PACKAGE {n}</div><h3 className="glow-h text-4xl tracking-[.2em]">{t.toUpperCase()}</h3>
      <p className="text-xs tracking-widest text-gold mt-4">INVESTMENT</p><p className="font-serif text-4xl text-gold mb-5">{p}</p>
      <ul className="space-y-2 text-sm flex-1">{items.map(x=><li key={x} className="flex gap-3"><span className="text-gold">◆</span>{x}</li>)}</ul>
      <button onClick={()=>open(t)} className="btn mt-8">Book This Package</button></motion.div>)}</div></Section>}

function Addons({open}){return <Section id="addons">
  <Head title="Make it truly yours" sub="Layer extra magic onto any collection."/>
  <motion.div {...reveal} className="gold-card relative p-6 bg-wine flex flex-col md:flex-row items-center gap-6">
    <span className="absolute -top-3 right-8 bg-gold text-ink text-[11px] tracking-widest px-4 py-1 rounded-full">FEATURED ADD-ON</span>
    <Img name="Digital Photo Booth" className="h-40 w-40 rounded-full border-2 border-gold shrink-0"/>
    <div className="flex-1 text-center md:text-left"><h3 className="text-4xl">Digital Photo Booth</h3><p className="font-serif italic text-gold text-xl">Instant photos, ready in seconds</p><p className="text-sm text-ivory/80 mt-2">Guests step in, strike a pose and walk away with a memory.</p></div>
    <div className="text-center"><p className="text-xs tracking-widest text-gold">PRICE</p><p className="font-serif text-3xl">On request</p></div></motion.div>
  <div className="grid sm:grid-cols-3 gap-5 mt-6">{D.addons.map(([n,p,u])=><motion.div key={n} {...reveal} className="gold-card p-6 text-center bg-ink/60"><h3 className="text-2xl">{n}</h3><p className="font-serif text-3xl text-gold">{p}</p><p className="text-xs tracking-widest text-ivory/60 uppercase">{u}</p></motion.div>)}</div>
  <motion.div {...reveal} className="gold-card mt-6 p-8 md:p-12 text-center bg-wine relative overflow-hidden"><div className="absolute inset-0 bg-[url('/images/sangeet.jpg')] bg-cover bg-center opacity-20"/><div className="relative"><p className="text-xs tracking-widest text-gold mb-2">BESPOKE DESIGN</p>
    <h3 className="italic text-3xl">Have a theme in mind? We'll build around it.</h3>
    <p className="text-sm mt-3 max-w-xl mx-auto text-ivory/80">Sangeet, mehendi, reception, engagement, birthday or corporate launch. Tell us the moment, we will design the effects.</p></div></motion.div></Section>}

function Events(){return <Section id="events" dark sparkle>
  <Head title="Moments we light up"/>
  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{D.events.map(e=><ImgCard key={e} name={e} h="h-52"/>)}</div></Section>}

function Good(){return <Section id="good">
  <Head title="Good to know"/>
  <ul className="max-w-2xl mx-auto space-y-4">{D.good.map(g=><li key={g} className="flex gap-3"><span className="text-gold">◆</span>{g}</li>)}</ul></Section>}

function Contact({open}){return <Section id="contact" dark>
  <div className="text-center"><p className="text-xs tracking-[.4em] text-gold">LET'S CREATE SOMETHING</p>
    <Head title="Book your date with us"/>
    <p className="max-w-xl mx-auto -mt-6 mb-10">Dates fill up quickly in wedding season. Reach out early and we will reserve your moment.</p>
    <button onClick={()=>open()} className="btn btn-fill mb-10">Contact Us / Book Your Date</button>
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <a href={D.WA} target="_blank" rel="noreferrer" className="gold-card px-10 py-4 bg-wine2"><span className="block text-xs tracking-widest text-gold">CALL / WHATSAPP</span><span className="font-serif text-2xl">{D.PHONE_TXT}</span></a>
      <a href={`https://instagram.com/${D.IG}`} target="_blank" rel="noreferrer" className="gold-card px-10 py-4 bg-wine2"><span className="block text-xs tracking-widest text-gold">INSTAGRAM</span><span className="font-serif text-2xl">@{D.IG}</span></a></div></div></Section>}

function Footer({open}){return <footer className="relative z-10 border-t border-gold/40 py-12 text-center px-5">
  <div className="font-serif tracking-[.3em] text-2xl">GLOWRA SFX</div><p className="text-xs tracking-widest mt-1">WEDDING & EVENT SPECIAL EFFECTS</p><p className="italic font-serif text-gold mt-2">Make Every Moment Glow.</p>
  <div className="divider">◆</div>
  <div className="flex flex-wrap gap-5 justify-center text-sm">{links.slice(0,6).map(([l,i])=><a key={i} href={`#${i}`} className="hover:text-gold">{l}</a>)}
    <a href={`https://instagram.com/${D.IG}`} target="_blank" rel="noreferrer" className="hover:text-gold">Instagram</a>
    <a href={D.WA} target="_blank" rel="noreferrer" className="hover:text-gold">WhatsApp</a>
    <button onClick={()=>open()} className="hover:text-gold">Contact Us</button></div>
  <p className="text-xs text-ivory/50 mt-8">© 2026 Glowra SFX</p></footer>}

function EnquiryModal({pkg,close}){
  const [state,setState]=useState('idle'),[err,setErr]=useState('')
  useEffect(()=>{const k=e=>e.key==='Escape'&&close();addEventListener('keydown',k);document.body.style.overflow='hidden';return()=>{removeEventListener('keydown',k);document.body.style.overflow=''}},[close])
  async function submit(e){
    e.preventDefault();if(state==='sending')return
    if(!ENDPOINT||ENDPOINT.includes('YOUR_FORM_ID')){setErr('The enquiry form is not connected yet. Please WhatsApp us instead.');setState('error');return}
    const fd=new FormData(e.target)
    if(fd.get('_gotcha'))return
    const data={};for(const k of new Set(fd.keys())){data[k]=k==='Services Interested In'?fd.getAll(k).join(', '):fd.get(k)}
    setState('sending');setErr('')
    try{const r=await fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)})
      if(!r.ok)throw new Error();setState('done')}
    catch{setErr('We could not send your enquiry. Please try again or WhatsApp us.');setState('error')}
  }
  const L=({t,children})=><label className="block text-xs tracking-wider text-gold mb-1">{t}{children}</label>
  return <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-[90] bg-black/80 overflow-y-auto p-4" onMouseDown={e=>e.target===e.currentTarget&&close()}>
    <motion.div role="dialog" aria-modal="true" aria-label="Enquiry form" initial={{y:40,opacity:0}} animate={{y:0,opacity:1}} exit={{y:40,opacity:0}} className="relative z-10 mx-auto my-8 max-w-2xl rounded-2xl border border-gold bg-wine2 p-6 md:p-10">
      <button onClick={close} aria-label="Close" className="absolute right-5 top-4 text-gold text-xl">✕</button>
      {state==='done'?<div className="text-center py-12"><div className="text-gold text-5xl">✦</div><h3 className="text-4xl mt-4">Thank you!</h3><p className="mt-3">Your enquiry has been sent. We will reach out shortly to reserve your moment.</p><button onClick={close} className="btn mt-8">Close</button></div>
      :<form onSubmit={submit} className="space-y-4"><h3 className="text-4xl text-center">Book your date</h3>
        <input type="text" name="_gotcha" tabIndex="-1" autoComplete="off" className="hidden"/>
        <input type="hidden" name="_subject" value="New Glowra SFX enquiry"/>
        <div className="grid sm:grid-cols-2 gap-4">
          <L t="Full Name *"><input required name="Full Name" className="field mt-1" autoComplete="name"/></L>
          <L t="Phone Number *"><input required type="tel" pattern="[0-9+\s\-]{8,15}" name="Phone Number" className="field mt-1" autoComplete="tel"/></L>
          <L t="Email Address *"><input required type="email" name="email" className="field mt-1" autoComplete="email"/></L>
          <L t="Event Type *"><select required name="Event Type" className="field mt-1" defaultValue="">{<option value="" disabled>Select</option>}{D.eventTypes.map(x=><option key={x}>{x}</option>)}</select></L>
          <L t="Event Date *"><input required type="date" name="Event Date" className="field mt-1" min={new Date().toISOString().slice(0,10)}/></L>
          <L t="Event Location / Venue *"><input required name="Venue" className="field mt-1"/></L>
          <L t="Number of Guests"><input type="number" min="1" name="Guests" className="field mt-1"/></L>
          <L t="Package Interested In"><select name="Package" className="field mt-1" defaultValue={pkg||'Custom Package'}>{['Spark','Aura','Radiance','Custom Package'].map(x=><option key={x}>{x}</option>)}</select></L></div>
        <fieldset><legend className="text-xs tracking-wider text-gold mb-2">Services Interested In</legend>
          <div className="grid sm:grid-cols-2 gap-2 text-sm">{D.serviceList.map(s=><label key={s} className="flex items-center gap-2"><input type="checkbox" name="Services Interested In" value={s} className="accent-[#c9a24d]"/>{s}</label>)}</div></fieldset>
        <L t="Estimated Budget"><input name="Estimated Budget" placeholder="e.g. ₹10,000" className="field mt-1"/></L>
        <L t="Additional Requirements / Message"><textarea name="message" rows="4" className="field mt-1"/></L>
        {state==='error'&&<p role="alert" className="text-red-300 text-sm">{err}</p>}
        <button disabled={state==='sending'} className="btn btn-fill w-full disabled:opacity-60 disabled:cursor-wait">{state==='sending'?'Sending…':'Submit Enquiry'}</button></form>}
    </motion.div></motion.div>
}

export default function App(){
  const [ready,setReady]=useState(false),[modal,setModal]=useState(false),[pkg,setPkg]=useState(''),[top,setTop]=useState(false)
  useEffect(()=>{const t=setTimeout(()=>setReady(true),2000),s=()=>setTop(scrollY>600);addEventListener('scroll',s);return()=>{clearTimeout(t);removeEventListener('scroll',s)}},[])
  const open=p=>{setPkg(typeof p==='string'?p:'');setModal(true)}
  return <>
    <AnimatePresence>{!ready&&<Loader/>}</AnimatePresence>
    <Sparkles/><Nav open={open}/>
    <main><Hero open={open}/><About/><Effects/><Pricing/><Packages open={open}/><Addons/><Events/><Good/><Contact open={open}/></main>
    <Footer open={open}/>
    <a href={D.WA_FLOAT} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-30 h-14 w-14 rounded-full bg-[#25D366] text-white flex items-center justify-center text-2xl shadow-lg hover:scale-110 transition">✆</a>
    {top&&<a href="#top" aria-label="Back to top" className="fixed bottom-24 right-6 z-30 h-11 w-11 rounded-full border border-gold bg-ink/80 text-gold flex items-center justify-center">↑</a>}
    <AnimatePresence>{modal&&<EnquiryModal pkg={pkg} close={()=>setModal(false)}/>}</AnimatePresence>
  </>
}
