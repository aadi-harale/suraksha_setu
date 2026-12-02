'use client';
import { useState } from 'react';
import { TraceEngine } from '@/lib/trace-engine';
import Link from 'next/link';
import { DEMO_CASES } from '@/lib/demo-cases';
import { ShieldCheck, ArrowRight, PhoneCall, SearchCheck, FolderOpen, ShieldAlert, LockKeyhole, ListChecks, FlaskConical, Mic, Radio } from 'lucide-react';
const actions=[
 {href:'/help',icon:PhoneCall,kicker:'NEED HELP NOW',title:'I may be in danger',copy:'Get immediate steps for a suspicious call or a payment you have already made.',tone:'border-rose-400/35 bg-rose-500/10',iconColor:'text-rose-300',cta:'See urgent steps'},
 {href:'/check',icon:SearchCheck,kicker:'NOT SURE?',title:'Check a call or message',copy:'Paste a suspicious message or transcript. We highlight warning signs and explain what they may mean.',tone:'border-teal-400/30 bg-teal-400/10',iconColor:'text-teal-300',cta:'Start a check'},
 {href:'/reports',icon:FolderOpen,kicker:'GET ORGANISED',title:'Case workspace',copy:'Explore fictional cases, or track a personal report draft from check through preparation.',tone:'border-sky-400/25 bg-sky-400/10',iconColor:'text-sky-300',cta:'Open my reports'}
];
function ExecutiveDemo(){
 const [mode,setMode]=useState<'scam'|'normal'>('scam');
 const [step,setStep]=useState(0);
 const lines=mode==='scam'?['This is a CBI police officer.','An arrest warrant has been issued against you. You are under digital arrest.','Do not tell your family or lawyer. Stay on video call.','Transfer ₹48,000 as a security deposit immediately.']:['Hello, your card bill is due soon.','Please check your statement in your usual banking app.','You can contact the number printed on your card.','Thank you. Have a good day.'];
 const transcript=lines.slice(0,step).join(' ');
 const assessment=(()=>{if(!step)return null;const engine=new TraceEngine();engine.addEvidence({id:'executive-input',caseId:'executive-demo',text:transcript,sourceLabel:'Fictional call',recordedAt:'2026-01-01T00:00:00Z'});return engine.assess('executive-demo');})();
 const labels:Record<string,string>={authority:'Claimed authority',threat:'Threat or intimidation',isolation:'Isolation',control:'Pressure to stay connected',payment:'Payment demand'};
 return <section id="executive-demo" className="mx-auto max-w-7xl px-5 py-10 md:px-8"><div className="rounded-3xl border border-teal-400/35 bg-slate-950 p-5 md:p-8">
 <p className="product-kicker">90-second executive demo · fictional call</p><h2 className="mt-2 text-3xl font-extrabold text-white">Stop fraud before money moves.</h2><p className="mt-3 text-slate-300">Watch the actual TRACE rule engine reassess a conversation as new evidence arrives.</p>
 <div className="mt-5 flex flex-wrap gap-2">{(['scam','normal'] as const).map(m=><button key={m} type="button" aria-pressed={mode===m} onClick={()=>{setMode(m);setStep(0)}} className={'rounded-xl border px-4 py-3 font-semibold '+(mode===m?'border-teal-300 bg-teal-500/20 text-white':'border-slate-700 text-slate-300')}>{m==='scam'?'Digital arrest scam':'Routine bank reminder'}</button>)}</div>
 <div className="mt-6 grid gap-5 md:grid-cols-2"><div className="rounded-2xl border border-slate-700 bg-slate-900 p-5"><p className="text-xs font-bold uppercase tracking-widest text-slate-400">Conversation · {step}/4</p><div className="mt-4 min-h-36 space-y-3">{step===0?<p className="text-slate-300">Incoming fictional call. Reveal the first statement to begin.</p>:lines.slice(0,step).map((line,i)=><p key={i} className="rounded-xl bg-slate-800 p-3 text-white">{line}</p>)}</div><div className="mt-5 flex flex-wrap gap-2"><button type="button" onClick={()=>setStep(v=>Math.min(4,v+1))} disabled={step===4} className="product-btn product-btn-primary disabled:opacity-50">{step===0?'Start call':step===4?'Call complete':'Next statement'}<ArrowRight size={17}/></button><button type="button" onClick={()=>setStep(0)} className="product-btn product-btn-secondary">Reset</button></div></div>
 <div aria-live="polite" className="rounded-2xl border border-slate-700 bg-slate-900 p-5"><p className="text-xs font-bold uppercase tracking-widest text-slate-400">Live rule evaluation</p>{assessment?<><p className="mt-3 text-4xl font-black text-white">{assessment.score}<span className="text-base text-slate-400"> /100</span></p><p className="text-xs text-slate-400">Heuristic score, not fraud probability</p><div className="mt-3 h-2 rounded-full bg-slate-700"><div className={'h-2 rounded-full transition-all '+(assessment.score>=65?'bg-rose-400':'bg-teal-400')} style={{width:Math.max(0,Math.min(100,assessment.score))+'%'}}/></div><div className="mt-4 space-y-2">{assessment.signals.length?assessment.signals.map(sig=><div key={sig.id} className="rounded-lg border border-amber-400/30 p-3"><strong className="text-amber-200">{labels[sig.kind]||sig.kind}</strong><p className="text-sm text-slate-300">{sig.excerpt}</p></div>):<p className="text-sm text-slate-300">No configured cues matched. Caller identity is not verified.</p>}</div><div className="mt-4 rounded-xl bg-teal-500/10 p-4"><strong className="text-teal-200">Recommended intervention</strong><p className="mt-2 text-sm text-white">{assessment.recommendation}</p></div></>:<p className="mt-5 text-slate-300">Waiting for conversation evidence.</p>}</div></div>
 <p className="mt-5 text-xs leading-5 text-slate-400">Synthetic transcript, actual browser rule evaluation. No telephone interception, payment blocking, audio model inference or official action in this demo.</p><Link href="/listen" className="mt-4 inline-block font-semibold text-teal-200 hover:underline">Try opt-in microphone warnings →</Link>
 </div></section>;
}
export default function HomePage(){return <div className="overflow-hidden">
 <section className="border-b border-slate-800 bg-[radial-gradient(ellipse_at_76%_0%,rgba(15,118,110,.21),transparent_55%)]">
  <div className="mx-auto max-w-7xl px-5 pb-14 pt-14 md:px-8 md:pb-20 md:pt-20">
   <div className="max-w-4xl"><p className="product-kicker mb-5 flex items-center gap-2"><ShieldCheck size={17}/>Cyber-fraud safety assistant · India</p>
    <h1 className="text-4xl font-extrabold leading-[1.13] tracking-tight text-white sm:text-5xl md:text-6xl">Something feels wrong?<br/><span className="text-teal-300">Know what to do next.</span></h1>
    <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">Scammers rely on confusion and pressure. Suraksha Setu helps you understand suspicious conversations, choose safer next steps and prepare information for reporting. No complicated dashboard required.</p>
    <div className="mt-8 flex flex-wrap gap-3"><a href="#executive-demo" className="product-btn product-btn-primary">90-second demo<ArrowRight size={18}/></a><Link href="/check" className="product-btn product-btn-primary"><SearchCheck size={19}/>Check a suspicious message<ArrowRight size={18}/></Link><Link href="/help" className="product-btn product-btn-secondary"><ShieldAlert size={19}/>I need urgent help</Link></div>
   </div>
   <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-slate-400"><span className="inline-flex items-center gap-2"><LockKeyhole size={17} className="text-teal-300"/>Risk-rule checks run in your browser</span><span className="inline-flex items-center gap-2"><ListChecks size={17} className="text-teal-300"/>Plain-language guidance</span><span className="inline-flex items-center gap-2"><ShieldCheck size={17} className="text-teal-300"/>No official action claimed</span></div>
  </div>
 </section>
 <ExecutiveDemo/>
 <section className="mx-auto max-w-7xl px-5 pt-10 md:px-8">
  <div className="flex flex-col gap-5 rounded-2xl border border-teal-400/35 bg-teal-500/10 p-6 md:flex-row md:items-center md:justify-between md:p-7">
   <div className="max-w-2xl"><p className="product-kicker flex items-center gap-2"><Radio size={17}/>Live warning assistant · beta</p><h2 className="mt-2 text-xl font-bold md:text-2xl">Want warning messages while speech is being heard?</h2>
    <p className="mt-2 text-sm leading-6 text-slate-300">Start an opt-in microphone listening session and see evidence-linked safety alerts. Works with speech near the microphone; browsers cannot secretly tap your phone calls. Browser speech recognition may use a third-party service.</p></div>
   <Link href="/listen" className="product-btn product-btn-primary shrink-0"><Mic size={18}/>Open live warnings<ArrowRight size={17}/></Link>
  </div>
 </section>
 <section className="mx-auto max-w-7xl px-5 py-14 md:px-8">
  <div className="mb-7"><p className="product-kicker">Choose your starting point</p><h2 className="mt-2 text-2xl font-bold text-white md:text-3xl">What would you like to do?</h2></div>
  <div className="grid gap-5 md:grid-cols-3">{actions.map(a=><Link key={a.href} href={a.href} className={`group flex min-h-[265px] flex-col rounded-2xl border p-6 transition-colors hover:border-teal-400/65 ${a.tone}`}>
   <a.icon size={28} className={a.iconColor}/><p className="mt-6 text-xs font-bold tracking-[.16em] text-slate-400">{a.kicker}</p>
   <h3 className="mt-2 text-xl font-bold text-white">{a.title}</h3><p className="mt-3 flex-1 text-sm leading-6 text-slate-300">{a.copy}</p><span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-200">{a.cta}<ArrowRight size={17} className="transition-transform group-hover:translate-x-1"/></span>
  </Link>)}</div>
 </section>
 <section className="border-y border-slate-800 bg-slate-900/60"><div className="mx-auto max-w-7xl px-5 py-14 md:px-8">
  <p className="product-kicker">Simple, from start to finish</p><h2 className="mt-2 text-2xl font-bold">Three steps. One clear outcome.</h2>
  <div className="mt-8 grid gap-6 md:grid-cols-3">{[{n:'01',title:'Understand',copy:'Read an explanation of suspicious requests and pressure tactics.'},{n:'02',title:'Decide',copy:'Choose practical safety actions without a misleading “safe” guarantee.'},{n:'03',title:'Prepare',copy:'Optionally save a local draft and export details for an official complaint.'}].map(s=><div key={s.n} className="border-t border-slate-600 pt-5"><span className="text-3xl font-black text-teal-400/80">{s.n}</span><h3 className="mt-3 text-lg font-bold">{s.title}</h3><p className="mt-2 text-sm leading-6 text-slate-300">{s.copy}</p></div>)}</div>
 </div></section>
 <section className="mx-auto max-w-7xl px-5 py-12 md:px-8">
  <div className="mb-6 flex flex-wrap items-end justify-between gap-3"><div><p className="product-kicker">Start with an example</p><h2 className="mt-2 text-2xl font-bold">See how a case moves through the app</h2><p className="mt-2 text-sm text-slate-400">Fictional examples only. You can inspect and analyse them without saving personal information.</p></div><Link href="/reports" className="text-sm font-bold text-teal-200 hover:underline">Explore all 8 examples →</Link></div>
  <div className="grid gap-4 md:grid-cols-3">{DEMO_CASES.slice(0,3).map(demo=><Link href={'/check?example='+encodeURIComponent(demo.id)} key={demo.id} className="group rounded-2xl border border-slate-700 bg-slate-900/50 p-5 transition-colors hover:border-teal-400/60">
    <span className="text-[11px] font-bold uppercase tracking-widest text-teal-300">Fictional {demo.category}</span><h3 className="mt-3 font-bold text-white">{demo.title}</h3><p className="mt-2 min-h-16 text-sm leading-6 text-slate-400">{demo.summary}</p><span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-teal-200">Walk through example <ArrowRight size={16} className="group-hover:translate-x-1"/></span>
   </Link>)}</div>
 </section>
 <section className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-14 md:flex-row md:items-center md:justify-between md:px-8"><div className="max-w-2xl">
  <p className="product-kicker">Behind the scenes</p><h2 className="mt-2 text-2xl font-bold">Built on evidence, not a mystery score.</h2><p className="mt-3 text-sm leading-6 text-slate-300">The experimental TRACE engine highlights matching phrases and supports correction of case relationships. Its scores are rule-based indicators, not a validated probability of fraud.</p></div>
  <Link href="/lab" className="product-btn product-btn-secondary shrink-0"><FlaskConical size={18}/>Explore technical demo<ArrowRight size={17}/></Link>
 </section>
 </div>}
