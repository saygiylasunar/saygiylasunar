<script setup>
import { computed, ref, watch } from 'vue'
import { atlasPalettes } from '../data/kpssAtlasPalettes.js'
import { useRoute } from 'vue-router'
import { byNote } from '../data/kpssLibrary.js'
import { archive, guide, observed, subjects, mapPoints } from '../data/kpss.js'
const route=useRoute()
const current=computed(()=>route.name==='kpss-archive'?'archive':route.params.subject||'cografya')
const geoMode=computed(()=>route.name==='kpss-atlas'?'map':'practice')
const layer=ref(typeof route.query.layer==='string'&&mapPoints.some(p=>p.topic===route.query.layer)?route.query.layer:'uc')
const selected=ref(mapPoints.find(p=>p.topic===layer.value)?.id||1)
let savedPalette='atlas'
try { savedPalette=localStorage.getItem('kpss.atlas.palette')||'atlas' } catch {}
const paletteId=ref(atlasPalettes.some(p=>p.id===savedPalette)?savedPalette:'atlas')
const palette=computed(()=>atlasPalettes.find(p=>p.id===paletteId.value)||atlasPalettes[0])
watch(paletteId,id=>{try{localStorage.setItem('kpss.atlas.palette',id)}catch{}})
const mapLayers=[['uc','Uç noktalar'],['iklim','Yaz kuraklığı'],['dag','Dağlar'],['plato','Platolar'],['su','Su kaynakları'],['maden','Madenler'],['enerji','Enerji'],['tarim','Tarım'],['ulasim','Ulaşım'],['sanayi','Sanayi']]
const answers=ref({})
const subject=computed(()=>subjects.find(s=>s.id===current.value))
const topics=computed(()=>subject.value?.topics.filter(t=>t.question)||[])
const points=computed(()=>mapPoints.filter(p=>p.topic===layer.value))
const point=computed(()=>points.value.find(p=>p.id===selected.value)||points.value[0])
function changeLayer(value){layer.value=value;selected.value=mapPoints.find(p=>p.topic===value).id}
watch(()=>route.fullPath,()=>{answers.value={};if(route.name==='kpss-atlas'&&typeof route.query.layer==='string'&&mapPoints.some(p=>p.topic===route.query.layer))changeLayer(route.query.layer)})
function choose(t,i){answers.value={...answers.value,[t.id]:i}}
function sources(t){return observed.filter(o=>o.year===2024&&o.subject===current.value&&t.evidence?.includes(o.number))}
const x=lon=>35+(lon-25.5)*32
const y=lat=>25+(42.2-lat)*32
// Simplified, original schematic outline; not an official boundary dataset.
const outline=[[26.1,40.0],[26.0,40.6],[26.7,41.3],[26.5,41.7],[28.1,41.9],[29.1,41.25],[29.2,40.9],[30.1,41.15],[32.0,41.8],[33.5,42.0],[35.0,42.1],[35.9,41.7],[37.0,41.2],[38.5,40.9],[40.0,41.1],[41.5,41.5],[42.5,41.5],[43.5,41.1],[43.7,40.0],[44.8,39.65],[44.3,38.8],[44.6,37.2],[43.0,37.3],[42.4,37.0],[41.0,37.1],[40.0,36.8],[38.0,36.8],[37.0,36.7],[36.65,36.2],[36.17,35.81],[35.8,36.0],[35.9,36.8],[34.5,36.7],[33.0,36.15],[32.4,36.1],[31.0,36.9],[30.5,36.9],[29.7,36.15],[28.7,36.7],[27.3,37.0],[27.0,38.1],[26.3,38.4],[26.8,39.2],[26.1,39.5],[26.1,40.0]].map(([lon,lat])=>x(lon)+','+y(lat)).join(' ')
const coastal=[[26.8,38.7],[27.5,37.1],[29.7,36.5],[31,37.0],[33,36.6],[35.2,37.1],[36.5,37.3],[36.6,36.5],[34,36.3],[31.5,36.1],[29,36.2],[26.9,37.4]].map(([lon,lat])=>x(lon)+','+y(lat)).join(' ')
</script>
<template>
 <section class="kpss-study">
  <nav class="kp-breadcrumb" aria-label="Konum"><RouterLink to="/kpss">Kütüphane</RouterLink><span>/</span><RouterLink v-if="subject" :to="'/kpss/'+subject.id">{{subject.title}}</RouterLink><span v-if="subject">/</span><span>{{route.name==='kpss-atlas'?'Atlas':route.name==='kpss-archive'?'Çıkmış sorular':'Örnek sorular'}}</span></nav>
  <h1 class="kp-page-title">{{route.name==='kpss-atlas'?'Türkiye atlası':route.name==='kpss-archive'?'Çıkmış soru arşivi':subject?subject.title+' · Örnek sorular':'Ders bulunamadı'}}</h1>
  <p v-if="route.name==='kpss-practice'&&subject" class="kp-lead">Özgün alıştırmalar; ÖSYM soruları ayrı kaynak bağlantılarında yer alır.</p>
  <template v-if="subject">
   <article v-if="current==='cografya' && geoMode==='map'" class="kpss-card">
    <div class="atlas-heading"><h3>Türkiye • temsili harita</h3><label class="atlas-palette">Harita paleti <select v-model="paletteId" aria-label="Harita renk paleti"><option v-for="p in atlasPalettes" :key="p.id" :value="p.id">{{p.label}}</option></select></label></div><div class="kpss-tabs">
     <button v-for="[id,label] in mapLayers" :key="id" type="button" :aria-pressed="layer===id" :class="{active:layer===id}" @click="changeLayer(id)">{{label}}</button>
    </div>
    <svg viewBox="0 0 680 260" aria-label="Türkiye temsili coğrafya şeması" class="kpss-map" :style="{background:palette.water}">
     <defs><pattern id="kpss-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0V7" :stroke="palette.hatch" stroke-width="3"/></pattern><clipPath id="kpss-boundary"><polygon :points="outline"/></clipPath></defs>
     <polygon :points="outline" :fill="palette.land" :stroke="palette.border" stroke-width="1.5"/><ellipse :cx="x(25.85)" :cy="y(40.15)" rx="6" ry="3" :fill="palette.land" :stroke="palette.border"/>
     <polygon v-if="layer==='iklim'" :points="coastal" fill="url(#kpss-hatch)" clip-path="url(#kpss-boundary)"/>
     <g v-for="p in points" :key="p.id" role="button" tabindex="0" :aria-label="p.name" :aria-pressed="p.id===point?.id" @click="selected=p.id" @keydown.enter.prevent="selected=p.id" @keydown.space.prevent="selected=p.id">
      <circle :cx="x(p.lon)" :cy="y(p.lat)" r="13" :fill="p.id===point?.id?palette.active:palette.pin" :stroke="palette.ink" stroke-width="2"/><text :x="x(p.lon)" :y="y(p.lat)+4" text-anchor="middle" :fill="palette.ink" font-size="12" font-weight="700">{{points.indexOf(p)+1}}</text>
     </g>
    </svg>
    <div class="kpss-tabs"><button v-for="p in points" :key="p.id" type="button" :class="{active:p.id===point?.id}" :aria-pressed="p.id===point?.id" @click="selected=p.id">{{points.indexOf(p)+1}} · {{p.name}}</button></div>
    <p v-if="point"><strong>{{point.name}}:</strong> {{point.note}}</p><small>Konumlar, sınırlar ve tarama temsili olup ölçekli veya resmî harita değildir.</small>
   </article>
   <template v-if="geoMode==='practice'">
   <p v-if="!topics.length">Henüz özgün alıştırma eklenmedi.</p>
   <article v-for="t in topics" :key="t.id" class="kpss-card">
    <h3>{{t.title}}</h3>
    <p>{{t.note}}</p>
    <p v-if="sources(t).length" class="kpss-evidence"><span>Çıkmış soru bağlantısı: </span><a v-for="o in sources(t)" :key="o.number" :href="o.url" target="_blank" rel="noopener noreferrer">{{o.year}} · {{o.test}} {{o.number}} ↗</a></p>
    <div v-if="t.question" class="kpss-quiz"><small>ÖZGÜN ALIŞTIRMA</small><p>{{t.question}}</p><div class="kpss-options"><button v-for="(option,i) in t.options" :key="i" type="button" :class="{correct:answers[t.id]!==undefined&&i===t.answer,wrong:answers[t.id]===i&&i!==t.answer}" :aria-pressed="answers[t.id]===i" @click="choose(t,i)">{{'ABCDE'[i]}} · {{option}}</button></div><p v-if="answers[t.id]!==undefined" aria-live="polite"><strong>{{answers[t.id]===t.answer?'Doğru.':'Doğru cevap: '+ 'ABCDE'[t.answer]+'.'}}</strong> {{t.reason}}</p></div>
   </article>
   </template>
  </template>
  <template v-else-if="route.name==='kpss-archive'">
   <h2>Resmî kaynak arşivi</h2><p>10 sınav yılı. Kaynak bulunması, bütün soruların incelendiği anlamına gelmez. 2021–2025 kitapçıklarından indekslenen konu referansları ayrı listelenmiştir. ÖSYM’nin kamuya açık kitapçıkları kısmi yayımlardır.</p>
   <p><a :href="guide" target="_blank" rel="noopener noreferrer">2026 ÖSYM başvuru kılavuzu ↗</a></p>
   <div class="kpss-archive"><article v-for="a in archive" :key="a.year" class="kpss-card"><h3>{{a.year}} <small>%{{a.percent}} yayın</small></h3><p>{{a.status}}<br>{{a.note}}</p><a :href="a.url" target="_blank" rel="noopener noreferrer">ÖSYM kaynağı ↗</a></article></div>
   <h2>İncelenen soru referansları</h2><article v-for="o in observed" :key="o.year+o.test+o.number" class="kpss-card kpss-ref"><div><span>{{o.year}} · {{o.test}} {{o.number}} — {{o.topic}}</span><div v-if="byNote(o.subject,o.studyId)" style="font-size:.85em"><RouterLink :to="{path:byNote(o.subject,o.studyId).path,hash:byNote(o.subject,o.studyId).hash}">İlgili ders notu →</RouterLink></div></div><a :href="o.url" target="_blank" rel="noopener noreferrer">Kitapçığa git ↗</a></article>
  </template>
  <p v-else>Bu ders mevcut değil. <RouterLink to="/kpss">Kütüphaneye dön.</RouterLink></p>
 </section>
</template>
<style scoped>
.kpss-study{max-width:100%;margin:auto;color:var(--kp-text);font:400 var(--kp-reading-size)/1.65 system-ui,'Segoe UI',sans-serif}
.kpss-study h1,.kpss-study h2,.kpss-study h3,.kpss-study p{color:inherit;margin:0 0 12px}.kpss-study h1{font-size:clamp(2rem,5vw,3.4rem);line-height:1.1}.kpss-study h2{font-size:1.6rem}.kpss-study h3{font-size:1.15rem}.eyebrow,.kpss-study small,.kpss-caption{color:var(--kp-muted);font-size:.85rem}.kpss-study a{color:var(--kp-accent);text-decoration:underline}.kpss-progress,.kpss-subhead,.kpss-ref{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap}.kpss-progress progress{flex:1;min-width:100px;accent-color:#8bd6c4}.kpss-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:12px 0}.kpss-tabs button{font-weight:550;border-color:transparent;background:transparent;border-radius:5px}.kpss-heading h1{font-weight:750;letter-spacing:-.035em}.kpss-caption{font-size:.82rem}.kpss-study button,.kpss-study input{font:inherit;padding:8px 12px;border:1px solid var(--kp-rule);background:var(--kp-panel);color:var(--kp-text);border-radius:8px;max-width:100%}.kpss-study button{cursor:pointer}.kpss-study button.active,.kpss-study button[aria-pressed=true]{border-color:var(--kp-accent);background:var(--kp-accent-bg)}.kpss-study button:focus-visible,.kpss-study a:focus-visible,.kpss-study input:focus-visible,.kpss-map g:focus-visible{outline:3px solid #f9cc70;outline-offset:3px}.kpss-card{border:1px solid var(--kp-rule);background:var(--kp-bg);border-radius:12px;padding:16px;margin:12px 0}.kpss-quiz{border-top:1px solid var(--kp-rule);padding-top:12px}.kpss-options{display:grid;gap:7px;margin-bottom:10px}.kpss-options button{text-align:left}.kpss-options button.correct{border-color:#72dfab;background:#225c46;color:#fff}.kpss-options button.wrong{border-color:#ff9f99;background:#603d40;color:#fff}.kpss-archive{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px}.kpss-archive .kpss-card{margin:0}.kpss-map{width:100%;display:block;background:#122b34;border-radius:10px}.kpss-map g{cursor:pointer}.kpss-evidence{font-size:.9rem}.kpss-subhead label{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.atlas-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}.atlas-heading h3{margin:0}.atlas-palette{display:flex;align-items:center;gap:8px;color:var(--kp-muted);font-size:.84rem}.atlas-palette select{font:inherit;color:var(--kp-text);background:var(--kp-panel);border:1px solid var(--kp-rule);border-radius:5px;padding:6px 9px}.atlas-palette select:focus-visible{outline:2px solid #f9cc70;outline-offset:3px}
</style>
