<script setup>
import { computed, ref, watch } from 'vue'
import { geographyGroups, geographyCount } from '../data/kpssGeography.js'
const key='saygiylasunar.kpss.geography.v1'
let initial=[]
try { const value=JSON.parse(localStorage.getItem(key)||'[]'); if(Array.isArray(value)) initial=value } catch {}
const validIds=new Set(geographyGroups.flatMap(g=>g.entries.map(e=>e.id)))
const done=ref([...new Set(initial.filter(id=>validIds.has(id)))])
watch(done,v=>{try{localStorage.setItem(key,JSON.stringify(v))}catch{}},{deep:true})
const query=ref('')
const group=ref('all')
const onlyUnread=ref(false)
const expanded=ref(null)
const fold=s=>s.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i')
const results=computed(()=>{
 const words=fold(query.value).trim().split(/\s+/).filter(Boolean)
 return geographyGroups.filter(g=>group.value==='all'||g.id===group.value).map(g=>({...g,entries:g.entries.filter(e=>{
  if(onlyUnread.value&&done.value.includes(e.id))return false
  const haystack=fold([g.title,e.title,e.note,e.examples,e.distinction].join(' '))
  return words.every(w=>haystack.includes(w))
 })})).filter(g=>g.entries.length)
})
const resultCount=computed(()=>results.value.reduce((n,g)=>n+g.entries.length,0))
function toggle(id){done.value=done.value.includes(id)?done.value.filter(x=>x!==id):[...done.value,id]}
function selectGroup(id){group.value=id;expanded.value=null}
</script>
<template>
 <section class="geo-index" aria-label="Coğrafya çalışma indeksi">
  <div class="geo-head"><div><h2>Türkiye Coğrafyası · Konu indeksi</h2><p>Konuyu sorudan bağımsız öğren: oluşum, dağılış, yöreler ve ayırt edici bilgiler.</p></div><strong>{{done.length}} / {{geographyCount}} konu</strong></div>
  <progress :value="done.length" :max="geographyCount" aria-label="Coğrafya çalışma ilerlemesi"/>
  <div class="geo-controls"><label for="geo-search">İndekste ara</label><input id="geo-search" v-model="query" type="search" placeholder="Örn. graben, Kızılırmak, linyit, Rize"><label class="geo-unread"><input v-model="onlyUnread" type="checkbox"> Çalışılmamış konular</label></div>
  <nav class="geo-nav" aria-label="Coğrafya ana konuları">
   <button type="button" :aria-pressed="group==='all'" @click="selectGroup('all')">Tümü · {{geographyCount}}</button>
   <button v-for="g in geographyGroups" :key="g.id" type="button" :aria-pressed="group===g.id" @click="selectGroup(g.id)">{{g.title}} · {{g.entries.length}}</button>
  </nav>
  <p class="geo-meta" aria-live="polite">{{resultCount}} konu gösteriliyor. Başlıklara dokunarak notları açabilirsin.</p>
  <p v-if="!results.length">Eşleşen konu bulunamadı. Aramayı veya filtreyi değiştir.</p>
  <section v-for="g in results" :key="g.id" class="geo-group">
   <h3>{{g.title}} <small>{{g.entries.length}}</small></h3>
   <article v-for="e in g.entries" :key="e.id" class="geo-entry">
    <button type="button" class="geo-title" :aria-expanded="expanded===e.id" :aria-controls="'geo-'+e.id" @click="expanded=expanded===e.id?null:e.id">
     <span class="geo-indicator" aria-hidden="true">{{done.includes(e.id)?'✓':'○'}}</span><span>{{e.title}}</span><span aria-hidden="true">{{expanded===e.id?'−':'+'}}</span>
    </button>
    <div v-if="expanded===e.id" :id="'geo-'+e.id" class="geo-body">
     <p>{{e.note}}</p>
     <h4>Örnekler ve yöreler</h4><p>{{e.examples}}</p>
     <h4>Karıştırma</h4><p>{{e.distinction}}</p>
     <div class="geo-foot"><a :href="e.source[1]" target="_blank" rel="noopener noreferrer">{{e.source[0]}} ↗</a><button type="button" :aria-pressed="done.includes(e.id)" @click="toggle(e.id)">{{done.includes(e.id)?'✓ Çalışıldı':'Çalışıldı olarak işaretle'}}</button></div>
    </div>
   </article>
  </section>
  <p class="geo-meta">Yöre ve tesis listeleri temsilî örneklerdir; eksiksiz envanter değildir. Üretim miktarları, nüfus sıralamaları ve tesislerin işletme durumu güncel veri gerektirir. Kaynaklar konu başına eklenmiştir.</p>
 </section>
</template>
<style scoped>
.geo-index{padding:16px 0}.geo-head,.geo-foot{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between}.geo-head h2{margin-bottom:4px}.geo-head p,.geo-meta{color:#b3cfce;font-size:.92rem}.geo-index progress{width:100%;height:9px;accent-color:#8bd6c4;margin:8px 0 20px}.geo-controls{display:grid;grid-template-columns:1fr;gap:6px}.geo-controls input[type=search]{width:100%;box-sizing:border-box;background:#10272e;border:1px solid #638480;border-radius:8px;padding:10px;color:#eaf3f3;font:inherit}.geo-unread{display:flex;gap:8px;align-items:center;margin:5px 0}.geo-nav{display:flex;flex-wrap:wrap;gap:7px;margin:14px 0}.geo-index button{font:inherit;color:inherit;background:#1d3b43;border:1px solid #638480;border-radius:8px;padding:8px 12px;cursor:pointer}.geo-index button[aria-pressed=true]{border-color:#f9cc70;background:#3e504d}.geo-index button:focus-visible,.geo-index input:focus-visible,.geo-index a:focus-visible{outline:3px solid #f9cc70;outline-offset:3px}.geo-group{margin:24px 0}.geo-group h3{font-size:1.1rem;color:#a6ebd6;margin:0 0 10px}.geo-entry{border:1px solid #44656a;border-radius:8px;margin:5px 0;overflow:hidden;background:#17343c}.geo-entry .geo-title{display:grid;grid-template-columns:1.2em 1fr 1em;align-items:center;gap:9px;width:100%;text-align:left;border:0;border-radius:0;background:transparent;min-height:44px}.geo-indicator{color:#a6ebd6}.geo-body{padding:12px 16px 16px;border-top:1px solid #44656a;line-height:1.65}.geo-body h4{font-size:.84rem;text-transform:uppercase;letter-spacing:.035em;color:#a6ebd6;margin:12px 0 3px}.geo-body p{margin:0 0 8px}.geo-body a{color:#a6ebd6;text-decoration:underline;font-size:.88rem}.geo-foot{margin-top:12px}
</style>
