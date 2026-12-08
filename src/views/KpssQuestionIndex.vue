<script setup>
import {computed,ref} from 'vue'
import {RouterLink,useRoute} from 'vue-router'
import {questionPatterns} from '../data/kpssConceptTags.js'
import {library,index,patternById} from '../data/kpssLibrary.js'
const route=useRoute()
const subject=ref(typeof route.query.subject==='string'&&library.some(s=>s.id===route.query.subject)?route.query.subject:'')
const pattern=ref(typeof route.query.pattern==='string'&&questionPatterns.some(p=>p.id===route.query.pattern)?route.query.pattern:'')
const entries=computed(()=>index.filter(t=>t.patterns.length&&(!subject.value||t.subject===subject.value)&&(!pattern.value||t.patterns.includes(pattern.value))))
</script>
<template>
<section class="qi-index">
 <nav class="kp-breadcrumb" aria-label="Konum"><RouterLink to="/kpss">Kütüphane</RouterLink><span>/</span><span>Kavram indeksi</span></nav>
 <p class="kp-kicker">BİLGİ HARİTASI</p><h1 class="kp-page-title">Kavram indeksi</h1>
 <p class="kp-lead">Konu anlatımlarını ortak düşünme biçimleri ve kavramsal ilişkiler üzerinden keşfet.</p>
 <div class="qi-controls"><label>Ders<select v-model="subject"><option value="">Tümü</option><option v-for="s in library" :key="s.id" :value="s.id">{{s.title}}</option></select></label><label>Düşünme biçimi<select v-model="pattern"><option value="">Tümü</option><option v-for="p in questionPatterns" :key="p.id" :value="p.id">{{p.title}}</option></select></label></div>
 <aside v-if="pattern" class="qi-context"><strong>{{patternById(pattern)?.title}}</strong><p>{{patternById(pattern)?.description}}</p></aside>
 <h2>İlişkili konular <small>{{entries.length}}</small></h2>
 <p class="qi-caption">Etiketler öğrenme ilişkilerini gösterir; sınav sıklığı veya soru istatistiği değildir.</p>
 <p v-if="!entries.length" class="qi-caption">Bu seçim için henüz etiketlenmiş konu yok.</p>
 <article v-for="t in entries" :key="t.topicKey" class="qi-row"><div class="qi-location"><span>{{t.subjectTitle}}</span><small>{{t.chapter}}</small></div><div><div class="qi-topics"><RouterLink :to="{path:t.path,hash:t.hash}">{{t.title}} →</RouterLink></div><div class="qi-tags"><span v-for="p in t.patterns" :key="p">{{patternById(p)?.title}}</span></div></div></article>
 <p class="qi-caption"><RouterLink to="/kpss/cikmis-sorular">Resmî çıkmış soru arşivi →</RouterLink></p>
</section>
</template>
<style scoped>
.qi-index{max-width:920px;margin:auto}.qi-controls{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:24px 0 10px}.qi-controls label{display:grid;gap:6px;font-size:13px;font-weight:650}.qi-controls select{width:100%;min-height:42px;background:var(--kp-panel);border:1px solid var(--kp-rule);border-radius:8px;padding:7px 9px}.qi-caption{font-size:13px!important;color:var(--kp-muted)!important}.qi-index h2{margin:30px 0 8px;font-size:22px}.qi-index h2 small{font-size:13px;color:var(--kp-muted)}.qi-context{padding:14px 18px;border-left:3px solid var(--kp-accent);background:var(--kp-accent-bg);border-radius:0 8px 8px 0;margin:18px 0}.qi-context p{margin:5px 0 0;font-size:15px}.qi-row{display:grid;grid-template-columns:minmax(140px,.75fr) minmax(0,1.25fr);gap:14px;padding:13px 0;border-bottom:1px solid var(--kp-rule)}.qi-location span{display:block;font-weight:650}.qi-location small{color:var(--kp-muted);font-size:12px;display:block;margin-top:3px}.qi-tags,.qi-topics{display:flex;flex-wrap:wrap;gap:6px}.qi-tags span{font-size:11px;color:var(--kp-muted);border:1px solid var(--kp-rule);border-radius:5px;padding:2px 6px}.qi-topics{margin-top:6px}.qi-topics a{font-size:14px;color:var(--kp-accent);text-decoration:underline;text-underline-offset:3px}@media(max-width:650px){.qi-row,.qi-controls{grid-template-columns:1fr}.qi-row{gap:7px}}
</style>
