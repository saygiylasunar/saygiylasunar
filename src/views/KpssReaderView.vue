<script setup>
import { computed,ref,watch } from 'vue'
import { RouterLink,useRoute } from 'vue-router'
import { library,index,bySubject,byChapter,byNote,subjectPath,chapterPath,noteHash,relatedNotes,patternsForTopic,referencesForTopic,sectionsForTopic,sourceById,knowledgeForTopic } from '../data/kpssLibrary.js'
import { observed } from '../data/kpss.js'
import { learningVisuals } from '../data/kpssLearningVisuals.js'
import KpssLearningVisual from '../components/KpssLearningVisual.vue'
import { layersForTopic } from '../data/kpssVectorAtlas.js'
const route=useRoute()
const mobileOutline=ref(null)
watch(()=>route.fullPath,()=>{if(mobileOutline.value)mobileOutline.value.open=false})
const subject=computed(()=>bySubject(route.params.subject))
const chapter=computed(()=>byChapter(subject.value,route.params.chapter))
const missing=computed(()=>!!route.params.subject&&(!subject.value||(!!route.params.chapter&&!chapter.value)))
const count=s=>s.chapters.reduce((n,g)=>n+g.entries.length,0)
const siblings=computed(()=>subject.value?.chapters||[])
const position=computed(()=>siblings.value.findIndex(g=>g.id===chapter.value?.id))
const previous=computed(()=>siblings.value[position.value-1])
const next=computed(()=>siblings.value[position.value+1])
const sources=computed(()=>[...new Map((chapter.value?.entries||[]).filter(e=>e.source?.[1]).map(e=>[e.source[1],e.source])).values()])
function questionRefs(e){return observed.filter(o=>o.subject===subject.value?.id&&o.studyId===e.id)}
function paragraphs(note){
 // Do not split abbreviations or decimal expressions heuristically; authored blank lines are the only paragraph boundary.
 return note.split(/\n\s*\n/).filter(Boolean)
}
const geometryModels={'ucgen-merkez':'triangle','ucgen-kenar':'triangle','kati-cisim':'solids',aci:'triangle','ucgen-alan':'triangle','ozel-ucgen':'triangle',daire:'circle',analitik:'vectors',fonksiyon:'parabola',alan:'solids'}
const atlasTopics={konum:'uc',jeoloji:'dag',su:'su',iklim:'iklim',tarim:'tarim',maden:'maden',ekonomi:'sanayi'}
</script>
<template>
 <section v-if="missing"><p class="kp-kicker">KÜTÜPHANE</p><h1 class="kp-page-title">Bölüm bulunamadı</h1><p class="kp-lead">Bu adres mevcut bir konuya karşılık gelmiyor.</p><RouterLink to="/kpss">Kütüphaneye dön →</RouterLink></section>
 <section v-else-if="!subject">
  <p class="kp-kicker">SAYGIYLA SUNAR · KPSS LİSANS</p><h1 class="kp-page-title">Çalışma kütüphanesi</h1><p class="kp-lead">Konuları kendi hızında öğren, kavramlar arasında bağlantı kur ve çıkmış sorularla bilgini pekiştir.</p>
  <p>{{index.length}} konu · {{library.length}} ders · {{observed.length}} soru referansı</p>
  <div v-for="group in ['Genel Yetenek','Genel Kültür']" :key="group"><h2 style="font-size:20px;margin-top:32px">{{group}}</h2><div class="kp-subject-grid"><RouterLink v-for="s in library.filter(x=>x.group===group)" :key="s.id" class="kp-subject-card" :to="subjectPath(s)"><h2>{{s.title}}</h2><p>{{s.chapters.length}} bölüm · {{count(s)}} konu</p></RouterLink></div></div>
  <div class="kp-inline-links"><RouterLink to="/kpss/atlas">Türkiye ve dünya atlası →</RouterLink><RouterLink to="/kpss/matematik/geometri-laboratuvari">Geometri laboratuvarı →</RouterLink><RouterLink to="/kpss/kaynak-indeksi">Kaynak ve kavram indeksi →</RouterLink><RouterLink to="/kpss/cikmis-sorular">Çıkmış soru arşivi →</RouterLink></div>
 </section>
 <section v-else-if="!chapter">
  <nav class="kp-breadcrumb" aria-label="Konum"><RouterLink to="/kpss">Kütüphane</RouterLink><span>/</span><span>{{subject.title}}</span></nav>
  <p class="kp-kicker">{{subject.group}}</p><h1 class="kp-page-title">{{subject.title}}</h1><p class="kp-lead">{{subject.chapters.length}} bölüm, {{count(subject)}} bağımsız çalışma konusu. Dilediğin bölümden başlayabilirsin.</p>
  <ol class="kp-chapter-list"><li v-for="(g,i) in subject.chapters" :key="g.id"><RouterLink :to="chapterPath(subject,g)"><span>{{String(i+1).padStart(2,'0')}} · {{g.title}}</span><small>{{g.entries.length}} konu →</small></RouterLink></li></ol>
  <div class="kp-inline-links"><RouterLink v-if="subject.id==='cografya'" to="/kpss/atlas?layer=volkan">Türkiye atlası →</RouterLink><RouterLink v-if="subject.id==='tarih'" to="/kpss/atlas?layer=antlasmalar">Tarih atlası →</RouterLink><RouterLink v-if="subject.id==='matematik'" to="/kpss/matematik/geometri-laboratuvari">Geometri laboratuvarı →</RouterLink><RouterLink :to="subjectPath(subject)+'/ornek-sorular'">Örnek sorular →</RouterLink></div>
 </section>
 <section v-else :key="subject.id+chapter.id">
  <nav class="kp-breadcrumb" aria-label="Konum"><RouterLink to="/kpss">Kütüphane</RouterLink><span>/</span><RouterLink :to="subjectPath(subject)">{{subject.title}}</RouterLink><span>/</span><span>{{chapter.title}}</span></nav>
  <p class="kp-kicker">BÖLÜM {{String(position+1).padStart(2,'0')}} · {{chapter.entries.length}} KONU</p><h1 class="kp-page-title">{{chapter.title}}</h1>
  <div v-if="subject.id==='cografya'&&atlasTopics[chapter.id]" class="kp-inline-links"><RouterLink :to="{path:'/kpss/atlas',query:{layer:atlasTopics[chapter.id]}}">Haritada incele →</RouterLink></div>
  <details ref="mobileOutline" class="kp-mobile-outline"><summary>Bu bölümde</summary><RouterLink v-for="e in chapter.entries" :key="e.id" :to="{path:chapterPath(subject,chapter),hash:noteHash(subject,e)}">{{e.title}}</RouterLink></details>
  <div class="kp-reader">
   <article v-for="e in chapter.entries" :key="e.id" :id="noteHash(subject,e).slice(1)" class="kp-note">
    <h2><RouterLink :to="{path:chapterPath(subject,chapter),hash:noteHash(subject,e)}">{{e.title}}<span class="kp-anchor-mark" aria-hidden="true">#</span></RouterLink></h2><p v-for="(paragraph,i) in paragraphs(e.note)" :key="i">{{paragraph}}</p>
    <p v-if="e.examples" class="kp-example">{{e.examples}}</p>
    <div v-if="subject.id==='matematik'&&geometryModels[e.id]" class="kp-inline-links"><RouterLink :to="{path:'/kpss/matematik/geometri-laboratuvari',query:{model:geometryModels[e.id]}}">Dinamik modelde incele →</RouterLink></div>
    <div v-if="layersForTopic(subject.id,e.id).length" class="kp-inline-links kp-map-links"><RouterLink v-for="l in layersForTopic(subject.id,e.id)" :key="l.id" :to="{path:'/kpss/atlas',query:{layer:l.id,point:l.points.find(p=>p.topics.includes(subject.id+'/'+e.id))?.id}}">Haritada: {{l.title}} →</RouterLink></div>
    <KpssLearningVisual v-for="(block,i) in learningVisuals[subject.id]?.[e.id] || []" :key="e.id+'-'+i" :block="block" />
    <div v-if="e.table?.length" class="kp-table-wrap" tabindex="0" role="region" :aria-label="e.title+' karşılaştırma tablosu'"><table class="kp-table"><thead><tr><th v-for="(h,i) in e.table[0]" :key="i" scope="col">{{h}}</th></tr></thead><tbody><tr v-for="(row,j) in e.table.slice(1)" :key="j"><td v-for="(cell,k) in row" :key="k">{{cell}}</td></tr></tbody></table></div>
    <div v-if="knowledgeForTopic(subject.id,e.id).length" class="kp-knowledge">
     <h3>Bilgi ağı</h3>
     <div v-for="r in knowledgeForTopic(subject.id,e.id)" :key="r.from+'-'+r.to+'-'+r.type" class="kp-knowledge-edge">
      <span class="kp-knowledge-kind">{{r.type}}</span>
      <div><RouterLink :to="{path:r.topic.path,hash:r.topic.hash}">{{r.topic.title}} <span aria-hidden="true">↗</span></RouterLink><p>{{r.description}}</p></div>
     </div>
    </div>
    <div v-if="relatedNotes(subject.id,e.id).length" class="kp-note-links"><span>İlişkili konular</span> <RouterLink v-for="r in relatedNotes(subject.id,e.id)" :key="r.id" :to="{path:r.path,hash:r.hash}">{{r.title}}</RouterLink></div>
    <div v-if="knowledgeForTopic(subject.id,e.id).length && e.source?.[1]" class="kp-note-links"><span>Başvuru kaynağı</span><a :href="e.source[1]" target="_blank" rel="noopener noreferrer">{{e.source[0]}} ↗</a></div>
    <details v-if="patternsForTopic(subject.id,e.id).length" class="kp-topic-evidence"><summary>Bilgi ilişkileri ve kaynak referansları</summary><div class="kp-pattern-tags"><span v-for="p in patternsForTopic(subject.id,e.id)" :key="p.id" :title="p.description">{{p.title}}</span></div><p v-if="referencesForTopic(subject.id,e.id).length" class="kp-note-links"><span>İncelenen örnekler</span><span v-for="r in referencesForTopic(subject.id,e.id)" :key="r.id" class="kp-source-locator">{{sourceById(r.source)?.title}} · s. {{r.page}}, soru {{r.number}}</span></p><p class="kp-note-links"><span>Kitap kapsamı</span><span v-for="r in sectionsForTopic(subject.id,e.id)" :key="r.source+r.start" class="kp-source-locator">{{r.title}} · s. {{r.start}}{{r.end?'–'+r.end:''}}</span></p><RouterLink to="/kpss/kaynak-indeksi">Kaynak indeksini aç →</RouterLink></details>
    <div v-if="questionRefs(e).length" class="kp-note-links"><span>ÖSYM referansları</span> <a v-for="q in questionRefs(e)" :key="q.year+q.test+q.number" :href="q.url" target="_blank" rel="noopener noreferrer">{{q.year}} {{q.test}} {{q.number}} ↗</a></div>
   </article>
  </div>
  <details class="kp-sources"><summary>Başvuru kaynakları ({{sources.length}})</summary><p>Özgün çalışma notlarıdır. Kaynaklar başvuru niteliğindedir; soru sıklığı iddiası taşımaz.</p><ul><li v-for="s in sources" :key="s[1]"><a :href="s[1]" target="_blank" rel="noopener noreferrer">{{s[0]}} ↗</a></li></ul></details>
  <nav class="kp-pager" aria-label="Bölümler arası geçiş"><RouterLink v-if="previous" :to="chapterPath(subject,previous)">← {{previous.title}}</RouterLink><RouterLink v-else :to="subjectPath(subject)">← Ders indeksi</RouterLink><RouterLink v-if="next" :to="chapterPath(subject,next)">{{next.title}} →</RouterLink><RouterLink v-else :to="subjectPath(subject)+'/ornek-sorular'">Örnek sorular →</RouterLink></nav>
 </section>
</template>
<style scoped>
.kp-mobile-outline{display:none}
@media(max-width:1150px){.kp-mobile-outline{display:block;border:1px solid var(--kp-rule);border-radius:6px;padding:10px 14px;margin:18px 0 28px;font-size:14px}.kp-mobile-outline summary{cursor:pointer;font-weight:650}.kp-mobile-outline a{display:block;padding:5px;color:var(--kp-accent)}}
.kp-anchor-mark{font-size:.76em;margin-left:8px;font-weight:500;opacity:0;color:var(--kp-muted)}.kp-note h2 a:hover .kp-anchor-mark,.kp-note h2 a:focus-visible .kp-anchor-mark,.kp-note:target .kp-anchor-mark{opacity:1}.kp-note-links>span{font-weight:600;display:inline-block;margin-right:9px}.kp-table-wrap:focus-visible{outline:2px solid var(--kp-accent);outline-offset:3px}
.kp-topic-evidence{margin:14px 0;color:var(--kp-muted);font-size:.82em}.kp-topic-evidence summary{cursor:pointer;color:var(--kp-accent)}.kp-topic-evidence[open]{padding:12px 14px;background:var(--kp-panel);border-radius:8px}.kp-pattern-tags{display:flex;gap:6px;flex-wrap:wrap;margin:9px 0}.kp-pattern-tags span{padding:3px 7px;border:1px solid var(--kp-rule);border-radius:5px}.kp-source-locator{display:block!important;font-weight:400!important}.kp-topic-evidence a{color:var(--kp-accent)!important;text-decoration:underline!important}
.kp-knowledge{margin:22px 0;padding:16px 18px;border:1px solid var(--kp-rule);border-radius:10px;background:var(--kp-subtle)}.kp-knowledge h3{font-size:.95em!important;font-weight:700;margin:0 0 8px!important}.kp-knowledge-edge{display:grid;grid-template-columns:minmax(90px,125px) minmax(0,1fr);gap:12px;align-items:start;padding:11px 0;border-top:1px solid var(--kp-rule)}.kp-knowledge-kind{font-size:.72em;font-weight:650;color:var(--kp-muted);line-height:1.45;padding-top:3px}.kp-knowledge-edge a{font-size:.9em;font-weight:650;color:var(--kp-accent);text-decoration:underline;text-underline-offset:3px}.kp-reader .kp-knowledge-edge p{font-size:.84em;line-height:1.55!important;margin:4px 0 0!important;color:var(--kp-muted)!important}@media(max-width:600px){.kp-knowledge{padding:12px}.kp-knowledge-edge{grid-template-columns:1fr;gap:4px}}
</style>
