<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import KpssGeographyIndex from '../components/KpssGeographyIndex.vue'
import { archive, guide, observed, subjects, mapPoints } from '../data/kpss.js'
const route=useRoute()
const current=ref(subjects.some(s=>s.id===route.query.subject)?route.query.subject:'turkce')
const geoMode=ref('index')
const search=ref('')
const selected=ref(1)
const layer=ref('uc')
const answers=ref({})
const storageKey='saygiylasunar.kpss.v1'
let saved=[]
try { const value=JSON.parse(localStorage.getItem(storageKey)||'[]'); if(Array.isArray(value)) saved=value.filter(x=>typeof x==='string') } catch {}
const completed=ref(saved)
watch(completed,v=>{try{localStorage.setItem(storageKey,JSON.stringify(v))}catch{}},{deep:true})
const count=subjects.reduce((sum,s)=>sum+s.topics.length,0)
const subject=computed(()=>subjects.find(s=>s.id===current.value))
const normalize=s=>s.toLocaleLowerCase('tr-TR')
const topics=computed(()=>subject.value?.topics.filter(t=>normalize(t.title+' '+t.note).includes(normalize(search.value)))||[])
const points=computed(()=>mapPoints.filter(p=>p.topic===layer.value))
const point=computed(()=>points.value.find(p=>p.id===selected.value)||points.value[0])
function changeLayer(value){layer.value=value;selected.value=mapPoints.find(p=>p.topic===value).id}
function toggle(id){completed.value=completed.value.includes(id)?completed.value.filter(x=>x!==id):[...completed.value,id]}
function choose(t,i){answers.value={...answers.value,[t.id]:i}}
function sources(t){return observed.filter(o=>o.test===(subject.value.group==='Genel Yetenek'?'GY':'GK')&&t.evidence?.includes(o.number))}
const x=lon=>35+(lon-25.5)*32
const y=lat=>25+(42.2-lat)*32
// Simplified, original schematic outline; not an official boundary dataset.
const outline=[[26.1,40.0],[26.0,40.6],[26.7,41.3],[26.5,41.7],[28.1,41.9],[29.1,41.25],[29.2,40.9],[30.1,41.15],[32.0,41.8],[33.5,42.0],[35.0,42.1],[35.9,41.7],[37.0,41.2],[38.5,40.9],[40.0,41.1],[41.5,41.5],[42.5,41.5],[43.5,41.1],[43.7,40.0],[44.8,39.65],[44.3,38.8],[44.6,37.2],[43.0,37.3],[42.4,37.0],[41.0,37.1],[40.0,36.8],[38.0,36.8],[37.0,36.7],[36.65,36.2],[36.17,35.81],[35.8,36.0],[35.9,36.8],[34.5,36.7],[33.0,36.15],[32.4,36.1],[31.0,36.9],[30.5,36.9],[29.7,36.15],[28.7,36.7],[27.3,37.0],[27.0,38.1],[26.3,38.4],[26.8,39.2],[26.1,39.5],[26.1,40.0]].map(([lon,lat])=>x(lon)+','+y(lat)).join(' ')
const coastal=[[26.8,38.7],[27.5,37.1],[29.7,36.5],[31,37.0],[33,36.6],[35.2,37.1],[36.5,37.3],[36.6,36.5],[34,36.3],[31.5,36.1],[29,36.2],[26.9,37.4]].map(([lon,lat])=>x(lon)+','+y(lat)).join(' ')
</script>
<template>
 <section class="kpss-study">
  <header class="kpss-heading"><span class="eyebrow">SAYGIYLA SUNAR / ÇALIŞMA ALANI</span><h1>KPSS Lisans</h1><p>60 Genel Yetenek + 60 Genel Kültür • 2017–2026 kaynak arşivi</p><div class="kpss-progress"><progress :value="completed.length" :max="count"></progress><span>{{ completed.length }} / {{ count }} konu</span></div></header>
  <nav class="kpss-tabs" aria-label="Dersler">
   <button v-for="s in subjects" :key="s.id" type="button" :class="{active:current===s.id}" :aria-pressed="current===s.id" @click="current=s.id;search=''">{{s.title}} <small>{{s.target}}</small></button>
   <button type="button" :class="{active:current==='archive'}" :aria-pressed="current==='archive'" @click="current='archive'">Çıkmış sorular</button>
  </nav>
  <p class="kpss-caption">Soru sayıları dersler için yaklaşık çalışma hedefidir. ÖSYM soruları kaynak bağlantılarında; buradaki alıştırmalar özgündür.</p>
  <template v-if="subject">
   <div class="kpss-subhead"><h2>{{subject.title}}</h2><label v-if="current!=='cografya' || geoMode==='practice'">Konu ara <input v-model="search" placeholder="Konu adı"></label></div>
   <nav v-if="current==='cografya'" class="kpss-tabs" aria-label="Coğrafya çalışma biçimi">
    <button v-for="m in [['index','Konu indeksi'],['map','Harita'],['practice','Örnek sorular']]" :key="m[0]" type="button" :aria-pressed="geoMode===m[0]" :class="{active:geoMode===m[0]}" @click="geoMode=m[0];search=''">{{m[1]}}</button>
   </nav>
   <KpssGeographyIndex v-if="current==='cografya' && geoMode==='index'" />
   <article v-if="current==='cografya' && geoMode==='map'" class="kpss-card">
    <h3>Türkiye • temsili harita</h3><div class="kpss-tabs">
     <button type="button" :aria-pressed="layer==='uc'" :class="{active:layer==='uc'}" @click="changeLayer('uc')">Uç noktalar</button>
     <button type="button" :aria-pressed="layer==='iklim'" :class="{active:layer==='iklim'}" @click="changeLayer('iklim')">Yaz kuraklığı</button>
    </div>
    <svg viewBox="0 0 680 260" aria-label="Türkiye temsili coğrafya şeması" class="kpss-map">
     <defs><pattern id="kpss-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0V7" stroke="#ef9d57" stroke-width="3"/></pattern><clipPath id="kpss-boundary"><polygon :points="outline"/></clipPath></defs>
     <polygon :points="outline" fill="#294d53" stroke="#a8d1ce" stroke-width="1.5"/><ellipse :cx="x(25.85)" :cy="y(40.15)" rx="6" ry="3" fill="#294d53" stroke="#a8d1ce"/>
     <polygon v-if="layer==='iklim'" :points="coastal" fill="url(#kpss-hatch)" clip-path="url(#kpss-boundary)"/>
     <g v-for="p in points" :key="p.id" role="button" tabindex="0" :aria-label="p.name" :aria-pressed="p.id===point?.id" @click="selected=p.id" @keydown.enter.prevent="selected=p.id" @keydown.space.prevent="selected=p.id">
      <circle :cx="x(p.lon)" :cy="y(p.lat)" r="13" :fill="p.id===point?.id?'#f9cc70':'#e7f0ed'" stroke="#163238" stroke-width="2"/><text :x="x(p.lon)" :y="y(p.lat)+4" text-anchor="middle" fill="#163238" font-size="12" font-weight="700">{{p.id}}</text>
     </g>
    </svg>
    <div class="kpss-tabs"><button v-for="p in points" :key="p.id" type="button" :class="{active:p.id===point?.id}" :aria-pressed="p.id===point?.id" @click="selected=p.id">{{p.id}} · {{p.name}}</button></div>
    <p v-if="point"><strong>{{point.name}}:</strong> {{point.note}}</p><small>Konumlar, sınırlar ve tarama temsili olup ölçekli veya resmî harita değildir.</small>
   </article>
   <template v-if="current!=='cografya' || geoMode==='practice'">
   <p v-if="!topics.length">Aramanla eşleşen konu yok.</p>
   <article v-for="t in topics" :key="t.id" class="kpss-card">
    <div class="kpss-subhead"><h3>{{t.title}}</h3><button type="button" :aria-pressed="completed.includes(t.id)" @click="toggle(t.id)">{{completed.includes(t.id)?'✓ Çalışıldı':'Çalışıldı olarak işaretle'}}</button></div>
    <p>{{t.note}}</p>
    <p v-if="sources(t).length" class="kpss-evidence"><span>Doğrulanmış çıkmış soru referansı: </span><a v-for="o in sources(t)" :key="o.number" :href="o.url" target="_blank" rel="noopener noreferrer">{{o.year}} · {{o.test}} {{o.number}} ↗</a></p>
    <div v-if="t.question" class="kpss-quiz"><small>ÖZGÜN ALIŞTIRMA</small><p>{{t.question}}</p><div class="kpss-options"><button v-for="(option,i) in t.options" :key="i" type="button" :class="{correct:answers[t.id]!==undefined&&i===t.answer,wrong:answers[t.id]===i&&i!==t.answer}" :aria-pressed="answers[t.id]===i" @click="choose(t,i)">{{'ABCDE'[i]}} · {{option}}</button></div><p v-if="answers[t.id]!==undefined" aria-live="polite"><strong>{{answers[t.id]===t.answer?'Doğru.':'Doğru cevap: '+ 'ABCDE'[t.answer]+'.'}}</strong> {{t.reason}}</p></div>
   </article>
   </template>
  </template>
  <template v-else>
   <h2>Resmî kaynak arşivi</h2><p>10 sınav yılı. Kaynak bulunması, bütün soruların incelendiği anlamına gelmez. 2024 kitapçığında 7 soru referansı doğrulandı. ÖSYM’nin kamuya açık kitapçıkları kısmi yayımlardır.</p>
   <p><a :href="guide" target="_blank" rel="noopener noreferrer">2026 ÖSYM başvuru kılavuzu ↗</a></p>
   <div class="kpss-archive"><article v-for="a in archive" :key="a.year" class="kpss-card"><h3>{{a.year}} <small>%{{a.percent}} yayın</small></h3><p>{{a.status}}<br>{{a.note}}</p><a :href="a.url" target="_blank" rel="noopener noreferrer">ÖSYM kaynağı ↗</a></article></div>
   <h2>İncelenen soru referansları</h2><article v-for="o in observed" :key="o.test+o.number" class="kpss-card kpss-ref"><span>{{o.year}} · {{o.test}} {{o.number}} — {{o.topic}}</span><a :href="o.url" target="_blank" rel="noopener noreferrer">Kitapçığa git ↗</a></article>
  </template>
 </section>
</template>
<style scoped>
.kpss-study{max-width:1080px;margin:auto;padding:clamp(16px,4vw,48px);color:#eaf3f3;background:#10272e;border-radius:20px;font:400 1rem/1.65 'Exo 2 Variable',system-ui,sans-serif}
.kpss-study h1,.kpss-study h2,.kpss-study h3,.kpss-study p{color:inherit;margin:0 0 12px}.kpss-study h1{font-size:clamp(2rem,5vw,3.4rem);line-height:1.1}.kpss-study h2{font-size:1.6rem}.kpss-study h3{font-size:1.15rem}.eyebrow,.kpss-study small,.kpss-caption{color:#b3cfce;font-size:.85rem}.kpss-study a{color:#a6ebd6;text-decoration:underline}.kpss-progress,.kpss-subhead,.kpss-ref{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap}.kpss-progress progress{flex:1;min-width:100px;accent-color:#8bd6c4}.kpss-tabs{display:flex;gap:8px;flex-wrap:wrap;margin:16px 0}.kpss-study button,.kpss-study input{font:inherit;padding:8px 12px;border:1px solid #638480;background:#1d3b43;color:#f0f7f6;border-radius:8px;max-width:100%}.kpss-study button{cursor:pointer}.kpss-study button.active,.kpss-study button[aria-pressed=true]{border-color:#f9cc70;background:#3e504d}.kpss-study button:focus-visible,.kpss-study a:focus-visible,.kpss-study input:focus-visible,.kpss-map g:focus-visible{outline:3px solid #f9cc70;outline-offset:3px}.kpss-card{border:1px solid #44656a;background:#17343c;border-radius:12px;padding:16px;margin:12px 0}.kpss-quiz{border-top:1px solid #44656a;padding-top:12px}.kpss-options{display:grid;gap:7px;margin-bottom:10px}.kpss-options button{text-align:left}.kpss-options button.correct{border-color:#72dfab;background:#225c46}.kpss-options button.wrong{border-color:#ff9f99;background:#603d40}.kpss-archive{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px}.kpss-archive .kpss-card{margin:0}.kpss-map{width:100%;display:block;background:#122b34;border-radius:10px}.kpss-map g{cursor:pointer}.kpss-evidence{font-size:.9rem}.kpss-subhead label{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
</style>
