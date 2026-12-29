import type {Metadata} from 'next';
import Link from 'next/link';
import {Header,Footer} from '@/components/site-shell';
import {placeDrafts} from '@/lib/place-drafts';
import {siteUrl} from '@/lib/discovery';
import {createSeoMetadata} from '@/lib/seo';
import styles from './guide.module.css';

const path='/blog/best-places-to-visit-2027';
const title='Best Places to Visit in 2027: 20 Unusual Places Worth the Trip';
const description='Choose a 2027 trip by the experience you want: forgotten cities, mysterious places, extraordinary stays or real adventures. Explore 20 distinctive places and plan with original sources.';
export const metadata:Metadata=createSeoMetadata({title,description,path});

const selections=[
 {category:'Ghost towns & forgotten cities',id:'ghost-towns',intro:'Places where abandoned streets and buried histories tell you more than a quick photo can.',places:[
  ['derinkuyu-underground-city','Go beneath Cappadocia','Rooms, passages and community spaces descend through an underground city. Expect stairs and narrow routes.'],
  ['houtouwan','Walk through a green fishing village','On Shengshan Island, plants have spread through an abandoned settlement. Check ferry and path arrangements before making the island your only stop.'],
  ['sunken-city-of-baia','See a Roman city beneath the sea','Baia’s archaeological landscape is partly underwater. Look into the current boat or underwater visit options around Naples.'],
  ['old-belchite','Read a town through its war ruins','Pueblo Viejo preserves the damage of the Spanish Civil War. Plan around an official guided visit and give the history your attention.'],
  ['oradour-sur-glane','Visit a place of remembrance','The preserved village commemorates the 1944 massacre. This is a memorial visit, approached with care and time to learn.'],
 ]},
 {category:'Mystery & haunted places',id:'mystery',intro:'Legends, unusual architecture and places that reward curiosity while keeping folklore distinct from documented history.',places:[
  ['hal-saflieni-hypogeum','Enter a remarkable prehistoric site','A rare underground complex in Malta, visited by timed booking. Check Heritage Malta’s ticket availability before planning around it.'],
  ['winchester-mystery-house','Follow the mansion’s strange architecture','A guided route through a historic San Jose home brings the maze of rooms and its ghost stories into view.'],
  ['hoia-baciu-forest','Walk a forest with a paranormal reputation','Hoia-Baciu is close to Cluj-Napoca. Its folklore is part of the draw, while the woodland itself is a real place to explore.'],
  ['palermo-capuchin-catacombs','Encounter Palermo’s burial history','The catacombs preserve a human story about burial and remembrance. Consider whether this kind of visit suits everyone in your group.'],
  ['rosslyn-chapel','Look closely at Rosslyn’s carvings','The chapel near Edinburgh draws visitors through its carved details and the legends layered onto them. Book through its official visitor page.'],
 ]},
 {category:'Extraordinary stays',id:'stays',intro:'Nights where the room changes the trip, from sleeping offshore to watching the landscape from somewhere unexpected.',places:[
  ['seaventures-dive-rig','Sleep on a converted dive rig','A former offshore platform near Mabul is now a dive resort. Ask the operator which packages and transfers match your plans.'],
  ['kruger-shalati','Stay aboard a train above the river','Restored train carriages form suites on the Selati Bridge in Kruger National Park. Confirm park access and what your room rate includes.'],
  ['costa-verde-727','Spend the night in a Boeing 727','Hotel Costa Verde’s aircraft suite sits above the forest canopy near Manuel Antonio. Reserve the specific fuselage accommodation.'],
  ['giraffe-manor','Wake up beside Nairobi’s forest','Giraffes may approach the manor’s windows, though wildlife encounters are never guaranteed. Room stays are booked through The Safari Collection.'],
  ['manta-underwater-room','Sleep below the Indian Ocean','The Manta Resort’s offshore room pairs a surface deck with an underwater bedroom. Check current room availability and the transfer plan with the resort.'],
 ]},
 {category:'Extreme adventures',id:'extreme',intro:'Trips where the route is part of the experience. Check current access and operator requirements before you build a holiday around one.',places:[
  ['hang-en-cave-camp','Trek to a camp inside Hang Én','A guided jungle and river journey leads to an overnight cave camp in Vietnam. Review the operator’s fitness requirements and seasonal departures.'],
  ['inside-the-volcano','Descend into a volcanic chamber','Near Reykjavík, a guided hike leads to the Þríhnúkagígur magma chamber. Confirm the current season, participant conditions and weather plan.'],
  ['devils-pool-victoria-falls','Visit the edge of Victoria Falls','Devil’s Pool is a guided, seasonal experience affected by river conditions. The operator decides whether access is available.'],
  ['cage-of-death-darwin','Meet a crocodile from a clear enclosure','Crocosaurus Cove’s supervised experience is in central Darwin. Check participant rules and consider the animal encounter carefully.'],
  ['qixing-sky-ladder','Climb the Sky Ladder on Qixing Mountain','A 168-metre ladder is part of a protected via ferrata route near Zhangjiajie. Confirm the exact operator, current opening and equipment conditions before travel.'],
 ]},
] as const;

const entries=selections.flatMap(section=>section.places.map(([slug])=>placeDrafts.find(place=>place.slug===slug)).filter((place):place is (typeof placeDrafts)[number]=>Boolean(place)));
const sources=entries.map(place=>({name:place.sourceLabel,url:place.source})).filter((source,index,list)=>list.findIndex(item=>item.url===source.url)===index);

export default function BestPlaces2027(){
 const structured={'@context':'https://schema.org','@type':'BlogPosting',headline:title,description,datePublished:'2026-12-15',dateModified:'2026-12-15',mainEntityOfPage:`${siteUrl}${path}`,author:{'@type':'Organization',name:'Odd Atlas',url:siteUrl},publisher:{'@type':'Organization',name:'Odd Atlas',url:siteUrl},citation:sources.map(source=>source.url),about:selections.map(section=>({'@type':'Thing',name:section.category}))};
 return <><Header/><main id="main" className={styles.page}>
  <header className={`wrap ${styles.opening}`}><div className="breadcrumb"><Link href="/">Home</Link> / <Link href="/blog">Blog</Link> / 2027 travel ideas</div><p className="eyebrow">The field journal / 2027 travel ideas</p><h1>{title}</h1><p className={styles.dek}>Want an empty village, a night under the sea or a route that makes your knees reconsider? Start with the kind of story you want to come home with.</p><p className={styles.byline}>By Odd Atlas · 20 places across four kinds of experience</p></header>
  <section className={`${styles.answer} wrap`} aria-labelledby="choose"><p className="eyebrow">The short answer</p><h2 id="choose">Which trip sounds like yours?</h2><p>Choose a category first: historic ruins, mystery and folklore, an unusual night away, or a physically demanding adventure. Then open the individual place guide for access, visitor requirements and the original sources. Opening dates, prices and conditions can change, so confirm them before booking.</p><nav className={styles.jump} aria-label="Choose a kind of trip">{selections.map(section=><a key={section.id} href={`#${section.id}`}>{section.category} ↓</a>)}</nav></section>
  <div className={styles.body}><article>
   <p className={styles.lead}>“Best” depends on what you want from the year. One traveller may want a quiet walk through a place with a difficult past; another may want to sleep in a railway carriage over a river. These are Odd Atlas’s 20 picks for 2027 because each has a clear sense of place and a story worth understanding before you go.</p>
   {selections.map(section=><section className={styles.category} id={section.id} key={section.id}><p className="eyebrow">{section.places.length} places / Choose your kind of journey</p><h2>{section.category}</h2><p>{section.intro}</p><div className={styles.grid}>{section.places.map(([slug,teaser])=>{const place=placeDrafts.find(item=>item.slug===slug)!;return <article className={styles.card} key={slug}><Link className={styles.cardLink} href={`/places/${place.slug}`}>{place.image?<img src={place.image} alt={place.imageAlt??`${place.name}, ${place.region}`} width="960" height="640" loading="lazy"/>:<div className={styles.noImage} aria-hidden="true"><span>{place.name}</span></div>}<p className="eyebrow">{place.region} · {place.country}</p><h3>{place.name}</h3></Link><p>{teaser}</p><p><a className={styles.source} href={place.source}>{place.sourceLabel} ↗</a></p></article>;})}</div></section>)}
   <section className={styles.plan}><p className="eyebrow">Before you choose</p><h2>How to plan the trip you actually want</h2><ol><li>Open the place guide and check whether the experience runs on your dates.</li><li>Confirm the full price, transport, meeting point and cancellation terms with the official site or operator.</li><li>For remote or weather-dependent trips, leave room for a changed plan.</li><li>For memorials and burial sites, read the context and follow the visitor rules.</li></ol><p>Use the <Link href="/tools/travel-budget-calculator">Odd Atlas travel budget calculator</Link> to organise trip costs. It does not replace a current quote from the operator.</p></section>
   <section className={styles.sources}><p className="eyebrow">Read the originals</p><h2>Sources and current details</h2><p>Each place guide links its research and visitor information. These official and local sources are a starting point; check the current visit details for your dates.</p><ul>{sources.map(source=><li key={source.url}><a href={source.url}>{source.name} ↗</a></li>)}</ul></section>
   <p className={styles.ending}>A year can hold more than one kind of journey. Start with the place whose story makes you want to know what happened there, then plan the practical details around it.</p><p><Link className="text-link" href="/browse">Browse all Odd Atlas places ↗</Link></p>
  </article></div><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structured).replace(/</g,'\\u003c')}}/>
 </main><Footer/></>;
}
