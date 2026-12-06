<script setup>
import { computed } from 'vue'
import { observed } from '../data/kpss.js'
import { geographyGroups } from '../data/kpssGeography.js'
const props=defineProps({groups:{type:Array,default:()=>geographyGroups},title:{type:String,default:'Türkiye Coğrafyası'},subject:{type:String,default:'cografya'}})
const total=computed(()=>props.groups.reduce((n,g)=>n+g.entries.length,0))
const sources=computed(()=>[...new Map(props.groups.flatMap(g=>g.entries).filter(e=>e.source).map(e=>[e.source[1],e.source])).values()])
function questionRefs(id){return observed.filter(o=>o.subject===props.subject&&o.studyId===id)}
function go(id){document.getElementById('study-'+props.subject+'-'+id)?.scrollIntoView({block:'start',behavior:'auto'})}
</script>
<template>
 <section class="study-book" :aria-label="title+' ders notları'">
  <header class="book-head"><span>ÇALIŞMA KÜTÜPHANESİ · {{total}} KONU</span><h2>{{title}}</h2><p>Kavramlar, örnekler, neden-sonuç ilişkileri ve ayırt edici bilgiler.</p></header>
  <nav class="book-contents" aria-label="İçindekiler">
   <h3>İçindekiler</h3><ol><li v-for="g in groups" :key="g.id"><button type="button" @click="go(g.id)">{{g.title}}</button><span>{{g.entries.length}}</span></li></ol>
   <p>Metinde aramak için Ctrl+F kullanabilirsin.</p>
  </nav>
  <section v-for="(g,i) in groups" :id="'study-'+subject+'-'+g.id" :key="g.id" class="book-chapter">
   <h3 class="chapter-title"><span>{{String(i+1).padStart(2,'0')}}</span>{{g.title}}</h3>
   <article v-for="e in g.entries" :key="e.id" :id="'note-'+subject+'-'+e.id" class="book-entry">
    <h4>{{e.title}}</h4><p>{{e.note}}</p>
    <p v-if="e.examples" class="book-examples"><strong>{{subject==='cografya'?'Örnekler ve yöreler':'Örnek / uygulama'}}</strong> {{e.examples}}</p>
    <p v-if="e.distinction" class="book-distinction"><strong>Ayırt edici bilgi</strong> {{e.distinction}}</p>
    <table v-if="e.table?.length" class="book-table"><thead><tr><th v-for="h in e.table[0]" :key="h">{{h}}</th></tr></thead><tbody><tr v-for="(row,j) in e.table.slice(1)" :key="j"><td v-for="(cell,k) in row" :key="k">{{cell}}</td></tr></tbody></table>
    <p v-if="questionRefs(e.id).length" class="book-question-refs"><span>Çıkmış soru bağlantısı:</span> <a v-for="q in questionRefs(e.id)" :key="q.year+q.test+q.number" :href="q.url" target="_blank" rel="noopener noreferrer">{{q.year}} {{q.test}} {{q.number}} ↗</a></p>
   </article>
  </section>
  <footer class="book-sources"><h3>Başvuru kaynakları</h3><p>Özgün ders notlarıdır; gerçek soru metni veya soru sıklığı iddiası değildir. Kaynaklar araştırmaya başlangıç niteliğindedir; değişken istatistikleri güncel resmî kaynaklardan kontrol et.</p><ul><li v-for="s in sources" :key="s[1]"><a :href="s[1]" target="_blank" rel="noopener noreferrer">{{s[0]}} ↗</a></li></ul></footer>
 </section>
</template>
<style scoped>
.study-book{--paper:#f9f7f2;--ink:#202b30;--muted:#526169;--accent:#14665c;--warm:#865020;--rule:#d9ded8;box-sizing:border-box;background:var(--paper);color:var(--ink);padding:clamp(16px,4vw,44px);border-radius:12px;font:400 clamp(16px,1.5vw,18px)/1.75 system-ui,-apple-system,'Segoe UI',sans-serif;overflow-wrap:anywhere}
.book-head{border-bottom:2px solid var(--accent);padding-bottom:18px}.book-head span{font-size:.75rem;font-weight:650;letter-spacing:.08em;color:var(--accent)}.book-head h2{font-size:clamp(1.8rem,4vw,2.8rem);font-weight:750;line-height:1.17;letter-spacing:-.035em;margin:10px 0}.book-head p{color:var(--muted);margin:0}
.book-contents{margin:24px 0 34px;padding:16px 0;border-bottom:1px solid var(--rule)}.book-contents h3{font-size:1.15rem;margin:0 0 8px}.book-contents ol{padding-left:1.5em;columns:2;column-gap:30px;margin:0}.book-contents li{break-inside:avoid;padding:3px 0;color:var(--muted)}.book-contents button{background:none!important;border:0!important;color:var(--accent)!important;padding:0!important;text-align:left;font:inherit;font-weight:600;cursor:pointer}.book-contents li span{font-size:.78em;margin-left:8px}.book-contents p{font-size:.8em;color:var(--muted);margin:10px 0 0}
.book-chapter{scroll-margin-top:100px;margin:38px 0}.chapter-title{display:flex;gap:12px;align-items:baseline;font-size:clamp(1.3rem,3vw,1.85rem);line-height:1.25;color:var(--accent);font-weight:750;border-bottom:2px solid var(--rule);padding-bottom:12px;margin:0 0 22px}.chapter-title span{font-size:.78em;color:var(--muted);font-variant-numeric:tabular-nums}
.book-entry{margin:0 0 28px;max-width:82ch;break-inside:avoid}.book-entry h4{color:var(--ink);font-size:1.17em;font-weight:700;line-height:1.35;margin:0 0 7px}.book-entry p{margin:0 0 9px}.book-examples strong{display:block;color:var(--accent);font-size:.8em;font-weight:700}.book-distinction{border-left:3px solid #c58d55;padding:3px 0 3px 12px;color:#56391f;font-size:.92em}.book-distinction strong{font-weight:700;margin-right:5px;color:var(--warm)}.book-table{width:100%;border-collapse:collapse;font-size:.9em;margin:12px 0}.book-table th,.book-table td{text-align:left;border-bottom:1px solid var(--rule);padding:8px;vertical-align:top}.book-table th{color:var(--accent);font-weight:700}
.book-question-refs{font-size:.78em;color:var(--muted)}.book-question-refs a{color:var(--accent);margin-left:8px;text-decoration:underline}.book-entry{scroll-margin-top:100px}.book-sources{border-top:1px solid var(--rule);padding-top:16px;font-size:.85em;color:var(--muted)}.book-sources h3{font-size:1.1em}.book-sources a{color:var(--accent);text-decoration:underline}.book-sources ul{columns:2;padding-left:1.3em}.study-book button:focus-visible,.study-book a:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
@media(max-width:640px){.book-contents ol,.book-sources ul{columns:1}.study-book{border-radius:6px}.chapter-title{gap:8px}}
@media print{.study-book{color:#000;background:#fff;padding:0}.book-contents{display:none}}
</style>
