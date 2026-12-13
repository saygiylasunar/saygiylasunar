<template>
  <div class="cw">
    <header class="cw-mast">
      <RouterLink to="/cuvuk" class="cw-brand">
        <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M5 32h38M8 25h32M12 18h24M17 11h14M4 39c7-5 13 5 20 0s13-5 20 0" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>
        <span><small>KEMİRKENT · WIKI</small><strong>{{ L(cuvukIndex.title) }}</strong></span>
      </RouterLink>
      <span class="cw-edition">{{ tr ? 'Evren ansiklopedisi' : 'Universe encyclopedia' }}</span>
    </header>
    <div class="cw-layout">
      <aside class="cw-side">
        <label for="cw-search">{{ tr ? 'Arşivde ara' : 'Search the archive' }}</label>
        <input id="cw-search" v-model="query" type="search" :placeholder="tr ? 'Çuvuk, Dam, KÖK…' : 'Çuvuk, Dam, KÖK…'" />
        <nav :aria-label="tr ? 'Wiki maddeleri' : 'Wiki articles'">
          <RouterLink to="/cuvuk" exact-active-class="cw-active">{{ tr ? 'Ana sayfa' : 'Overview' }}</RouterLink>
          <template v-for="group in cuvukGroups" :key="group.id">
            <div v-if="filtered.some(a => a.group === group.id)" class="cw-group">
              <h2>{{ L(group.label) }}</h2>
              <RouterLink v-for="a in filtered.filter(a => a.group === group.id)" :key="a.slug" :to="'/cuvuk/' + a.slug" exact-active-class="cw-active">{{ L(a.title) }}</RouterLink>
            </div>
          </template>
          <p v-if="query.trim() && !filtered.length" class="cw-muted" role="status">{{ tr ? 'Sonuç bulunamadı.' : 'No results found.' }}</p>
        </nav>
      </aside>
      <article class="cw-article">
        <div class="cw-breadcrumb"><RouterLink to="/cuvuk">Wiki</RouterLink><span v-if="article"> / {{ L(article.title) }}</span></div>
        <template v-if="article">
          <div class="cw-heading"><p>{{ L(cuvukGroups.find(g => g.id === article.group).label) }}</p><h1>{{ L(article.title) }}</h1><p class="cw-lead">{{ L(article.summary) }}</p></div>
          <dl v-if="article.facts" class="cw-facts"><div v-for="fact in article.facts" :key="fact.label.tr"><dt>{{ L(fact.label) }}</dt><dd>{{ L(fact.value) }}</dd></div></dl>
          <nav class="cw-toc" :aria-label="tr ? 'İçindekiler' : 'Contents'">
            <strong>{{ tr ? 'İçindekiler' : 'Contents' }}</strong>
            <ol><li v-for="(s,i) in article.sections" :key="i"><RouterLink :to="{ path: route.path, hash: '#bolum-' + (i+1) }">{{ L(s.title) }}</RouterLink></li></ol>
          </nav>
          <section v-for="(s,i) in article.sections" :id="'bolum-' + (i+1)" :key="i" class="cw-section"><h2>{{ L(s.title) }}</h2><p>{{ L(s.body) }}</p></section>
          <section v-if="article.events" class="cw-section"><h2>{{ tr ? 'Olay dizisi' : 'Event sequence' }}</h2><ol class="cw-timeline"><li v-for="(event,i) in article.events" :key="i" :class="{ 'cw-bridge': event.bridge }"><span class="cw-node">{{ event.code }}</span><span>{{ L(event.title) }}<small v-if="event.bridge">{{ tr ? 'Birleşik anlatı · devam evresi' : 'Unified narrative · continuation' }}</small></span></li></ol></section>
          <section class="cw-section"><h2>{{ tr ? 'İlgili maddeler' : 'Related articles' }}</h2><div class="cw-related"><RouterLink v-for="a in related" :key="a.slug" :to="'/cuvuk/' + a.slug">{{ L(a.title) }} <span aria-hidden="true">↗</span></RouterLink></div></section>
        </template>
        <template v-else>
          <div class="cw-heading"><p>{{ tr ? 'Ana sayfa' : 'Overview' }}</p><h1>{{ L(cuvukIndex.title) }}</h1><p class="cw-lead">{{ L(cuvukIndex.summary) }}</p></div>
          <p class="cw-intro">{{ tr ? 'Dam’ın bakım tünellerinde başlayan hikâye; kayıt krizi, Segmentasyon ve yeni ittifak üzerinden Kemirkent’in yeniden kuruluşuna, ardından KÖK dönemine uzanır. Bu ansiklopedi, eski baraj medeniyeti ile bugünkü kurgusal kentin ortak tarihini bir araya getirir.' : 'The story begins in Dam’s maintenance tunnels and leads through the records crisis, Segmentation and the new alliance to Kemirkent’s reconstruction and the KÖK era. This encyclopedia brings together the shared history of the old dam civilisation and the present fictional city.' }}</p>
          <RouterLink class="cw-story-link" to="/cuvuk/kronoloji">{{ tr ? 'Ana hikâyeyi ve kronolojiyi oku' : 'Read the main story and chronology' }} <span aria-hidden="true">→</span></RouterLink>
          <section v-for="group in cuvukGroups" :key="group.id" class="cw-section"><h2>{{ L(group.label) }}</h2><div class="cw-cards">
            <RouterLink v-for="a in cuvukArticles.filter(a => a.group === group.id)" :key="a.slug" :to="'/cuvuk/' + a.slug"><strong>{{ L(a.title) }} <span aria-hidden="true">↗</span></strong><p>{{ L(a.summary) }}</p></RouterLink>
          </div></section>
          <p class="cw-note">{{ tr ? 'Arşiv yaşayan bir kaynaktır. Kesinleşmiş bilgiler ile yorumlar ve geliştirme taslakları ayrı tutulur.' : 'The archive is a living resource. Established information is kept distinct from interpretations and development concepts.' }}</p>
        </template>
        <footer class="cw-credit">{{ tr ? 'Yaratıcı evren · Ersen Filiz / Saygıyla Sunar' : 'Creative universe · Ersen Filiz / Saygıyla Sunar' }}</footer>
      </article>
    </div>
  </div>
</template>
<script setup>
import { computed, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { locale } from '../lib/locale.js'
import { cuvukArticles, cuvukGroups, cuvukIndex, getCuvukArticle } from '../content/cuvukWiki.js'
const route = useRoute()
const query = ref('')
const tr = computed(() => locale.value === 'tr')
const L = value => value?.[locale.value] ?? value?.tr ?? ''
const article = computed(() => getCuvukArticle(route.params.slug))
const related = computed(() => (article.value?.related ?? []).map(getCuvukArticle).filter(Boolean))
const normalize = value => value.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i')
const filtered = computed(() => {
  const term = normalize(query.value.trim())
  if (!term) return cuvukArticles
  return cuvukArticles.filter(a => normalize([a.slug, L(a.title), L(a.summary), ...a.sections.flatMap(s => [L(s.title), L(s.body)])].join(' ')).includes(term))
})
</script>
<style scoped>
.cw{max-width:1250px;margin:0 auto;padding:clamp(18px,4vw,48px);color:var(--text)}
.cw-mast{display:flex;align-items:center;justify-content:space-between;gap:16px;border-bottom:1px solid var(--line-strong);padding-bottom:20px;margin-bottom:24px}
.cw-brand{display:flex;align-items:center;gap:14px;min-width:0}.cw-brand svg{width:48px;flex:none;color:#64958a}.cw-brand small,.cw-heading>p:first-child{font-size:.72rem;letter-spacing:.13em;color:var(--muted);font-weight:700;text-transform:uppercase}.cw-brand strong{display:block;font-size:clamp(1rem,2.5vw,1.65rem);line-height:1.3}.cw-edition{font-size:.8rem;color:var(--muted)}
.cw-layout{display:grid;grid-template-columns:minmax(180px,235px) minmax(0,1fr);gap:clamp(18px,4vw,48px);align-items:start}
.cw-side{border:1px solid var(--line);border-radius:12px;padding:16px;background:var(--surface-solid);position:sticky;top:90px;max-height:calc(100vh - 110px);overflow:auto}.cw-side label{font-size:.8rem;font-weight:700;display:block;margin-bottom:6px}.cw-side input{width:100%;border:1px solid var(--line-strong);border-radius:7px;background:var(--bg);color:var(--text);padding:9px 10px;margin-bottom:14px;font-size:.9rem}.cw-side nav a{display:block;border-radius:5px;padding:7px 9px;font-size:.9rem;line-height:1.4;overflow-wrap:anywhere}.cw-side nav a:hover,.cw-side nav a.cw-active{background:var(--bg-soft);font-weight:650}.cw-group h2{font-size:.72rem;color:var(--muted);margin:18px 8px 5px;text-transform:uppercase;letter-spacing:.07em}.cw-muted{color:var(--muted);font-size:.85rem}
.cw-article{min-width:0;background:var(--surface-solid);border:1px solid var(--line);border-radius:12px;padding:clamp(20px,4vw,50px);overflow-wrap:anywhere}.cw-breadcrumb{font-size:.8rem;color:var(--muted);margin-bottom:20px}.cw-breadcrumb a{text-decoration:underline;text-underline-offset:3px}.cw-heading h1{font-size:clamp(2rem,5vw,3.35rem);letter-spacing:-.04em;line-height:1.12;margin:8px 0 12px}.cw-heading .cw-lead{font-size:1.12rem;line-height:1.55;color:var(--muted);margin:0 0 24px}.cw-intro,.cw-section p{font-size:1rem;line-height:1.8;max-width:75ch}.cw-section{margin-top:30px;scroll-margin-top:100px}.cw-section h2{font-size:1.28rem;border-bottom:1px solid var(--line);padding-bottom:8px;margin-bottom:12px;letter-spacing:-.015em}.cw-section p{margin:0}.cw-toc,.cw-facts{background:var(--bg-soft);border:1px solid var(--line);border-radius:8px;padding:15px 18px;margin:20px 0}.cw-toc{max-width:380px}.cw-toc ol{margin:6px 0 0;padding-left:23px}.cw-toc a,.cw-related a{text-decoration:underline;text-underline-offset:3px}.cw-facts{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}.cw-facts dt{font-size:.75rem;color:var(--muted)}.cw-facts dd{margin:2px 0 0;font-weight:650}.cw-related{display:flex;gap:8px 20px;flex-wrap:wrap;font-size:.95rem}.cw-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:12px}.cw-cards a{border:1px solid var(--line);border-radius:8px;padding:15px;background:var(--bg);transition:border-color .15s}.cw-cards a:hover{border-color:var(--line-strong)}.cw-cards strong{display:flex;justify-content:space-between;gap:8px;font-size:1rem}.cw-cards p{font-size:.88rem;color:var(--muted);line-height:1.5;margin-top:6px}.cw-note{margin-top:30px;padding:14px 18px;border-left:3px solid #64958a;background:var(--bg-soft);font-size:.9rem;line-height:1.6}.cw-credit{margin-top:30px;border-top:1px solid var(--line);padding-top:15px;color:var(--muted);font-size:.78rem}.cw a:focus-visible,.cw input:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
@media(max-width:760px){.cw-layout{grid-template-columns:1fr;gap:16px}.cw-side{position:static;max-height:none}.cw-side nav{display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:7px;align-items:start}.cw-group h2{margin-top:7px}.cw-edition{display:none}.cw-mast{margin-bottom:16px}.cw-article{padding:20px}.cw-section{scroll-margin-top:65px}}
.cw-story-link{display:inline-flex;align-items:center;gap:12px;border:1px solid var(--line-strong);border-radius:8px;padding:10px 14px;background:var(--bg-soft);font-weight:650;font-size:.95rem}.cw-story-link:hover{text-decoration:underline}.cw-timeline{list-style:none;padding:0;margin:16px 0;display:grid;gap:0}.cw-timeline li{display:grid;grid-template-columns:48px minmax(0,1fr);gap:12px;align-items:start;padding:12px 10px;border-bottom:1px solid var(--line);line-height:1.45}.cw-node{font-variant-numeric:tabular-nums;font-size:.85rem;font-weight:700;color:var(--muted)}.cw-timeline small{display:block;font-size:.78rem;color:var(--muted);margin-top:4px}.cw-bridge{background:var(--bg-soft);border-left:3px solid #64958a}
</style>
