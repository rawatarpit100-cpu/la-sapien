"use client";
import {useEffect} from 'react';
import {Component} from '../components/ui/experience-hero';
import Lenis from 'lenis';
export default function DemoOne(){
 useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const lenis=new Lenis({duration:1.2,easing:t=>Math.min(1,1.001-Math.pow(2,-10*t)),smoothWheel:true});let frame=0;function raf(time:number){lenis.raf(time);frame=requestAnimationFrame(raf);}frame=requestAnimationFrame(raf);return()=>{cancelAnimationFrame(frame);lenis.destroy();};},[]);
 return <main className="dark"><Component/><div className="bento-mask" aria-hidden="true"/></main>;
}
