"use client";
import {useEffect,useRef} from 'react';
import gsap from 'gsap';
import {ArrowUpRight,ArrowDown,Phone,Camera,Mail} from 'lucide-react';
const instagram='https://www.instagram.com/lasapienclothing/';
const drops=[
 {image:'/drop-03-shirt.jpg',name:'The winged graphic',label:'DROP 03',url:'https://www.instagram.com/p/DdELAUpGYHm/',alt:'La Sapien black T-shirt with a white winged figure and every fall is a chance to rise artwork'},
 {image:'/drop-02.jpg',name:'Type with attitude',label:'GRAPHIC EXPRESSION',url:'https://www.instagram.com/p/DdDQtyToPcZ/',alt:'La Sapien graphic artwork with oversized cream lettering and red script'},
 {image:'/drop-01.jpg',name:'The signature tee',label:'LA SAPIEN',url:'https://www.instagram.com/p/DdCQn1rGUgD/',alt:'La Sapien white T-shirt with the brand emblem on a red background'}
];
export const Component=()=>{
 const root=useRef<HTMLDivElement>(null);
 useEffect(()=>{const ctx=gsap.context(()=>{const mm=gsap.matchMedia();mm.add('(prefers-reduced-motion: no-preference)',()=>{gsap.fromTo('.hero-copy',{opacity:0,y:28,filter:'blur(12px)'},{opacity:1,y:0,filter:'blur(0px)',duration:1.5,ease:'power3.out',clearProps:'all'});gsap.from('.command-cell',{opacity:0,y:25,stagger:.15,delay:.3,duration:1,clearProps:'all'});});return()=>mm.revert();},root);return()=>ctx.revert();},[]);
 return <div ref={root}>
 <section className="experience" id="home">
 <div className="hero-art" aria-hidden="true"><img src="/drop-03.jpg" alt=""/></div>
 <div className="experience-content">
 <header className="masthead"><a href="#home" className="brand" aria-label="La Sapien home"><img src="/la-sapien-logo.jpg" alt=""/><span>LA SAPIEN<span className="brand-sub">CLOTHING</span></span></a><nav aria-label="Main navigation"><a href="#drops">The drops</a><a href="#connect">Connect <ArrowUpRight size={15}/></a></nav></header>
 <div className="hero-grid"><div className="hero-copy"><div className="eyebrow"><span/>YOUR IDEAS. YOUR IDENTITY.</div><h1>WEAR YOUR<br/><span className="text-outline">OWN STORY.</span></h1><p className="intro">Customised T-shirts for the unapologetically you. Bold graphics. Personal expression. This is La Sapien.</p><a href="#drops" className="project-cta"><span className="arrow-circle"><ArrowDown size={22}/></span><span>Explore the drops</span></a></div>
 <aside className="command-deck" id="connect" aria-label="Connect with La Sapien">
 <div className="command-cell glass-panel"><span className="cell-label">001 // THE LATEST</span><div className="availability"><h2>Drops are live.</h2><span className="live-dot"/></div><p className="panel-note">Your move.</p></div>
 <div className="command-cell glass-panel contact-panel"><span className="cell-label">002 // LET’S CONNECT</span><h2>Make it yours.</h2><p>Have a design in mind? Talk to us about your next custom tee.</p><a className="contact-link" href="tel:+918979664243"><Phone size={17}/><span>89796 64243</span><ArrowUpRight size={17}/></a><a className="contact-link insta-link" href={instagram} target="_blank" rel="noopener noreferrer"><Camera size={17}/><span>@lasapienclothing</span><ArrowUpRight size={17}/></a></div>
 <a className="command-cell glass-panel small-panel" href="mailto:rawatarpit100@gmail.com?subject=La%20Sapien%20custom%20T-shirt%20inquiry"><span className="cell-label">003 // GOT AN IDEA?</span><span className="email-label">Start a conversation <Mail size={18}/></span></a>
 </aside></div>
 <footer className="hero-footer"><span>INDIVIDUALITY, IN EVERY THREAD.</span><span>LA SAPIEN — CUSTOMISED T-SHIRTS</span></footer>
 </div></section>
 <section id="drops" className="drops-section" aria-labelledby="drops-heading"><div className="section-heading"><div><span className="eyebrow">FROM OUR INSTAGRAM</span><h2 id="drops-heading">NEW DROPS.<br/><span>NEW STORIES.</span></h2></div><a href={instagram} target="_blank" rel="noopener noreferrer">See it on Instagram <ArrowUpRight size={18}/></a></div>
 <div className="drops-grid">{drops.map(drop=><a key={drop.image} className="drop-card" href={drop.url} target="_blank" rel="noopener noreferrer"><div className="drop-image"><img src={drop.image} alt={drop.alt} loading="lazy" width={1080} height={1440}/><span className="drop-action"><ArrowUpRight size={21}/></span></div><div className="drop-caption"><div><span>{drop.label}</span><h3>{drop.name}</h3></div><span>VIEW POST</span></div></a>)}</div>
 <div className="closing-line"><p>Your next tee starts with an idea.</p><a href="tel:+918979664243">Let’s talk <ArrowUpRight size={20}/></a></div>
 </section><footer className="site-footer"><span>© {new Date().getFullYear()} La Sapien</span><a href={instagram} target="_blank" rel="noopener noreferrer">@lasapienclothing</a><span>WEAR YOUR OWN STORY.</span></footer>
 </div>;
};

