import { subjects } from './kpss.js'
import { geographyGroups } from './kpssGeography.js'
import { studyGroups } from './kpssStudy.js'
import { knowledgeRelations } from './kpssKnowledgeRelations.js'
import { questionPatterns, questionSources, sourceSections, questionReferences } from './kpssQuestionIndex.js'

export const library=subjects.map(s=>({...s,chapters:(s.id==='cografya'?geographyGroups:studyGroups[s.id]||[]).map(g=>({...g,slug:({
 turkce:{anlam:'anlam-ve-paragraf',dil:'dil-bilgisi'},
 matematik:{sayilar:'sayilar-ve-cebir',problem:'problemler',geometri:'geometri'},
 tarih:{ilk:'ilk-turk-devletleri',osmanli:'osmanli',milli:'inkilap-tarihi',cagdas:'cagdas-tarih'},
 cografya:{konum:'konum',jeoloji:'yer-sekilleri',su:'akarsular-ve-goller',iklim:'iklim-ve-bitki-ortusu',tarim:'tarim-ve-hayvancilik',maden:'madenler-ve-enerji',beseri:'nufus-ve-yerlesme',ekonomi:'ekonomik-cografya'},
 vatandaslik:{hukuk:'temel-hukuk',anayasa:'anayasa',idare:'idare-hukuku'},
 guncel:{kurum:'genel-bilgiler'}
}[s.id]?.[g.id]||g.id)}))}))
export const subjectPath=s=>'/kpss/'+s.id
export const chapterPath=(s,g)=>subjectPath(s)+'/'+g.slug
export const noteHash=(s,e)=>'#note-'+s.id+'-'+e.id
const keyOf=(subject,id)=>subject+'/'+id
const topicLinks=new Map()
for(const row of [...sourceSections,...questionReferences])for(const key of row.topics){if(!topicLinks.has(key))topicLinks.set(key,new Set());row.patterns.forEach(p=>topicLinks.get(key).add(p))}
export const index=library.flatMap(s=>s.chapters.flatMap(g=>g.entries.map(e=>({subject:s.id,subjectTitle:s.title,chapter:g.title,id:e.id,topicKey:keyOf(s.id,e.id),patterns:[...(topicLinks.get(keyOf(s.id,e.id))||[])],title:e.title,text:[e.title,e.note,e.examples,e.distinction,...(e.table||[]).flat()].filter(Boolean).join(' '),path:chapterPath(s,g),hash:noteHash(s,e)}))))
export const bySubject=id=>library.find(s=>s.id===id)
export const byChapter=(s,slug)=>s?.chapters.find(g=>g.slug===slug)
export const byNote=(subject,id)=>index.find(e=>e.subject===subject&&e.id===id)
const fold=s=>String(s||'').toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i')
export function searchIndex(q){const words=fold(q).trim().split(/\s+/).filter(Boolean);if(!words.length)return [];return index.map(e=>{const title=fold(e.title),context=fold(e.subjectTitle+' '+e.chapter),text=fold(e.text+' '+e.patterns.map(id=>questionPatterns.find(p=>p.id===id)?.title||'').join(' '));return {e,score:words.every(w=>title.includes(w)||context.includes(w)||text.includes(w))?words.reduce((n,w)=>n+(title.includes(w)?8:context.includes(w)?3:1),0):0}}).filter(x=>x.score).sort((a,b)=>b.score-a.score).map(x=>x.e)}
// Curated conceptual links, not inferred exam frequency.
const links=[
 ['cografya','kirik',['jes','ovalar','kiyi','bolge-ege']],['cografya','volkan',['volkan-tipleri','gol-volkanik','dag-zirve']],['cografya','karst',['karst-ayrinti','gol-karstik','plato']],['cografya','delta',['akarsu-sekil','ovalar','kiyi-sekil']],['cografya','jeolojik-zaman',['komur','tektonik','volkan']],['cografya','vejetasyon',['iklim-etken','mikroklima','bitki']],['cografya','tekstil',['sanayi','sanayi-yersecim','sanayi-bitki']],['cografya','baraj',['hes','sulama','havza']],
 ['tarih','antlasma',['klasik','yenilik','tanzimat','zitvatorok','karlofca','prut','pasarofca','kucuk-kaynarca']],['tarih','cephe',['gumru','moskova','kars']],['tarih','gumru',['moskova','kars']],['tarih','moskova',['kars']],['matematik','faktoriyel',['asal-bolen','sayma-yontemleri','bolunme']],['matematik','ucgen-merkez',['ucgen-kenar','ucgen-alan','ozel-ucgen']],['matematik','deger-optimizasyonu',['tek-cift','basamak','basit-esit']],['matematik','kumeler',['sayma-yontemleri','olasilik','fonksiyon']],['tarih','toprak',['yonetim','ordu','selcuklu-kurum']],['tarih','cephe',['hazirlik','misak','lozan']],['tarih','inkilap',['ilkeler','kadin','ekonomi']],
 ['turkce','fiilimsi',['fiil','oge','cumletur']],['turkce','tamlama',['tur','zamir','oge']],['turkce','ana',['yapi','cikarim','baslik']],
 ['matematik','oran',['kesir','yuzde','karisim']],['matematik','is',['oran','havuz-ileri','hareket']],['matematik','aci',['ozel-ucgen','ucgen-alan','alan']],['vatandaslik','merkez',['mahalli','vesayet','islem']],['vatandaslik','cbk',['kaynak','yasama','yurutme']]
]
export function relatedNotes(subject,id){const ids=new Set();for(const [s,a,bs] of links){if(s!==subject)continue;if(a===id)bs.forEach(b=>ids.add(b));else if(bs.includes(id))ids.add(a)}return [...ids].map(x=>byNote(subject,x)).filter(Boolean)}

export const patternById=id=>questionPatterns.find(p=>p.id===id)
export const sourceById=id=>questionSources.find(s=>s.id===id)
export const resolveTopic=key=>index.find(e=>e.topicKey===key)
export const topicsForReference=row=>row.topics.map(resolveTopic).filter(Boolean)
export const referencesForTopic=(subject,id)=>questionReferences.filter(r=>r.topics.includes(keyOf(subject,id)))
export const sectionsForTopic=(subject,id)=>sourceSections.filter(r=>r.topics.includes(keyOf(subject,id)))
export const patternsForTopic=(subject,id)=>(byNote(subject,id)?.patterns||[]).map(patternById).filter(Boolean)
export const officialQuestionTopics=o=>[byNote(o.subject,o.studyId)].filter(Boolean)

// Preserve direction when traversing incoming and outgoing knowledge links.
export function knowledgeForTopic(subject,id){
 const key=keyOf(subject,id)
 return knowledgeRelations.filter(r=>r.from===key||r.to===key).map(r=>{
  const outgoing=r.from===key
  const topic=resolveTopic(outgoing?r.to:r.from)
  return topic?{...r,topic,outgoing}:null
 }).filter(Boolean)
}
