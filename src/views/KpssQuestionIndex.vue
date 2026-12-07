<script setup>
import {computed,ref} from 'vue'
import {RouterLink} from 'vue-router'
import {questionSources,questionPatterns,sourceSections,questionReferences} from '../data/kpssQuestionIndex.js'
import {topicsForReference,patternById,sourceById} from '../data/kpssLibrary.js'
const source=ref('yi-history-2026'),pattern=ref('')
const selected=computed(()=>sourceById(source.value))
const sections=computed(()=>sourceSections.filter(r=>r.source===source.value&&(!pattern.value||r.patterns.includes(pattern.value))))
const references=computed(()=>questionReferences.filter(r=>r.source===source.value&&(!pattern.value||r.patterns.includes(pattern.value))))
</script>
<template>
<section class="qi-index">
 <nav class="kp-breadcrumb" aria-label="Konum"><RouterLink to="/kpss">Kütüphane</RouterLink><span>/</span><span>Kaynak ve kavram indeksi</span></nav>
 <p class="kp-kicker">BİLGİ HARİTASI</p><h1 class="kp-page-title">Kaynak ve kavram indeksi</h1>
 <p class="kp-lead">Soru metinlerini değil, dayandıkları konuları ve düşünme biçimlerini ilişkilendirir. Kitabındaki sayfa ve soru numarasıyla doğrudan ders notuna ulaşabilirsin.</p>
 <div class="qi-controls"><label>Kaynak<select v-model="source"><option v-for="s in questionSources" :key="s.id" :value="s.id">{{s.title}}</option></select></label><label>Düşünme biçimi<select v-model="pattern"><option value="">Tümü</option><option v-for="p in questionPatterns" :key="p.id" :value="p.id">{{p.title}}</option></select></label></div>
 <p class="qi-caption">{{selected.author}} · {{selected.pdfPages}} PDF sayfası. {{selected.coverage}} Sayfa numaraları basılı kitaba aittir. Dosyalar sitede yayımlanmaz.</p>
 <aside v-if="pattern" class="qi-context"><strong>{{patternById(pattern)?.title}}</strong><p>{{patternById(pattern)?.description}}</p></aside>
 <h2>Tekil soru referansları <small>{{references.length}}</small></h2>
 <p class="qi-caption">Görülen soru örneklerine ait konum kayıtları; tüm kitap taraması veya sınav sıklığı istatistiği değildir.</p>
 <div v-if="!references.length" class="qi-caption">Bu düşünme biçiminde henüz tekil referans yok.</div>
 <article v-for="r in references" :key="r.id" class="qi-row"><div class="qi-location"><span>Sayfa {{r.page}} · Soru {{r.number}}</span><small>PDF {{r.pdfPage}} · {{r.test}}</small></div><div><div class="qi-tags"><span v-for="p in r.patterns" :key="p">{{patternById(p)?.title}}</span></div><div class="qi-topics"><RouterLink v-for="t in topicsForReference(r)" :key="t.topicKey" :to="{path:t.path,hash:t.hash}">{{t.title}} →</RouterLink></div></div></article>
 <h2>Kitap kapsamı <small>{{sections.length}}</small></h2>
 <p class="qi-caption">İçindekilerden çıkarılan bölüm eşleşmeleri. Kalıp etiketleri aday öğrenme ilişkileridir, tekil soru doğrulaması değildir.</p>
 <article v-for="r in sections" :key="r.source+'-'+r.start" class="qi-row"><div class="qi-location"><span>{{r.title}}</span><small>Basılı s. {{r.start}}{{r.end?'–'+r.end:' ve sonrası'}}</small></div><div><div class="qi-tags"><span v-for="p in r.patterns" :key="p">{{patternById(p)?.title}}</span></div><div class="qi-topics"><RouterLink v-for="t in topicsForReference(r)" :key="t.topicKey" :to="{path:t.path,hash:t.hash}">{{t.title}} →</RouterLink></div></div></article>
</section>
</template>
<style scoped>
.qi-index{max-width:920px;margin:auto}.qi-controls{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:24px 0 10px}.qi-controls label{display:grid;gap:6px;font-size:13px;font-weight:650}.qi-controls select{width:100%;min-height:42px;background:var(--kp-panel);border:1px solid var(--kp-rule);border-radius:8px;padding:7px 9px}.qi-caption{font-size:13px!important;color:var(--kp-muted)!important}.qi-index h2{margin:30px 0 8px;font-size:22px}.qi-index h2 small{font-size:13px;color:var(--kp-muted)}.qi-context{padding:14px 18px;border-left:3px solid var(--kp-accent);background:var(--kp-accent-bg);border-radius:0 8px 8px 0;margin:18px 0}.qi-context p{margin:5px 0 0;font-size:15px}.qi-row{display:grid;grid-template-columns:minmax(140px,.75fr) minmax(0,1.25fr);gap:14px;padding:13px 0;border-bottom:1px solid var(--kp-rule)}.qi-location span{display:block;font-weight:650}.qi-location small{color:var(--kp-muted);font-size:12px;display:block;margin-top:3px}.qi-tags,.qi-topics{display:flex;flex-wrap:wrap;gap:6px}.qi-tags span{font-size:11px;color:var(--kp-muted);border:1px solid var(--kp-rule);border-radius:5px;padding:2px 6px}.qi-topics{margin-top:6px}.qi-topics a{font-size:14px;color:var(--kp-accent);text-decoration:underline;text-underline-offset:3px}@media(max-width:650px){.qi-row,.qi-controls{grid-template-columns:1fr}.qi-row{gap:7px}}
</style>
