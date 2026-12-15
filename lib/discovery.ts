import { places, allPlaces, searchDetails, type Place } from './places';

export const siteUrl = 'https://www.oddatlas.world';
export const directoryCategories = [
  {slug:'ghost-towns', category:'ghost', title:'Ghost towns & forgotten cities', description:'Explore abandoned settlements through the people, industries and events behind their ruins. Compare places across countries, read their sourced histories, and check how visitor access works today.'},
  {slug:'haunted-places', category:'mystery', title:'Haunted & mysterious places', description:'Discover places known for unsettling stories, local legends and unusual histories. Each entry distinguishes documented events from folklore, with original sources and practical visiting context.'},
  {slug:'extraordinary-stays', category:'stays', title:'Extraordinary stays', description:'Find unusual places to spend a night: a mirrored treehouse, a cliffside capsule, an underground camp and more. Explore the setting and the journey involved before checking arrangements with the operator.'},
  {slug:'extreme-adventures', category:'extreme', title:'Extreme adventures', description:'Explore carefully operated experiences that take you somewhere extraordinary, from inside a volcanic chamber to the edge of Victoria Falls. Check the operator’s conditions before planning a trip.'},
] as const;

export const findCategory = (slug:string) => directoryCategories.find(c=>c.slug===slug);
export const categoryFor = (place:Place) => directoryCategories.find(c=>c.category===place.category)!;
export const entriesFor = (slug:string) => places.filter(p=>p.category===findCategory(slug)?.category);
export const placeImage = (place:Place) => `/images/${place.slug}-${place.country.toLowerCase().replace(/[^a-z0-9]+/g,'-')}-${place.imageKind==='illustration'?'concept-illustration':'location-photo'}.webp`;
const searchCopy:Record<string,{title?:string;description:string}>={
 dhanushkodi:{title:'Dhanushkodi Ghost Town History: The 1964 Cyclone & Lost Railway',description:'Discover why Dhanushkodi became a ghost town after the 1964 cyclone. Explore its lost railway, surviving church and location near Rameswaram.'},
 hashima:{title:'Why Was Hashima Island Abandoned? History of Gunkanjima',description:'Hashima’s mine closed in January 1974 as Japan shifted from coal to oil. Read why residents left by April, explore the full story and compare visiting options.'},
 'island-of-the-dolls':{title:'Island of the Dolls, Mexico: Xochimilco’s Story & Legends',description:'Why do dolls hang from trees in Xochimilco? Explore the Island of the Dolls’ story, local legends and what to know before visiting from Mexico City.'},
 'deep-sleep':{title:'Deep Sleep Wales: Price, Rooms & What’s Included',description:'Plan Deep Sleep in Wales: compare the £399 cabin and £599 Grotto for up to two guests, see what each includes, and learn how the guided underground night works.'},
 skylodge:{title:'Skylodge Adventure Suites, Peru: A Cliffside Stay',description:'Sleep in a transparent capsule on a Sacred Valley cliff. Explore Skylodge Adventure Suites, the journey involved and where to check operator arrangements.'},
 mirrorcube:{title:'Mirrorcube at Treehotel, Sweden: The Mirrored Treehouse',description:'Explore the Mirrorcube at Treehotel in Harads, Sweden: its reflective forest setting, unusual design and official information for planning a stay.'},
 kayakoy:{description:'Explore Kayaköy ghost village near Fethiye, Türkiye: its hillside homes, history of displacement and practical information for visiting.'},
 kuldhara:{title:'Kuldhara Ghost Village, Jaisalmer: History & Visiting Guide',description:'Explore Kuldhara, an abandoned village near Jaisalmer, Rajasthan. Discover its history, curse legend, location and tips for visiting from Jaisalmer.'},
 kolmanskop:{description:'Explore Kolmanskop ghost town near Lüderitz, Namibia: its diamond history, sand-filled houses and tour and photography permits.'},
 'paris-catacombs':{description:'Why are there bones beneath Paris? Explore the Catacombs’ history, the official visitor route and the access conditions to check before going.'},
 'port-arthur':{description:'Explore Port Arthur in Tasmania: the former penal settlement’s history, its ghost-story tradition and official information about lantern-lit tours.'},
 'stanley-hotel':{description:'Explore the Stanley Hotel in Estes Park, Colorado: its connection to The Shining, ghost-story tradition and official tour and stay information.'},
 whichaway:{description:'Explore Whichaway Camp in Antarctica: heated sleeping pods in the Schirmacher Oasis, the expedition setting and official operator information.'},
 'palacio-de-sal':{description:'Explore Palacio de Sal near Uyuni, Bolivia: a hotel built from salt beside the salt flats, with its story and official information for planning a stay.'},
};
// Search titles and visible headings can differ where an editorial heading is set.
export const placeTitle = (place:Place) => searchCopy[place.slug]?.title ?? searchDetails[place.slug]?.title ?? place.discovery?.title ?? `${place.name}: Its Story in ${place.country}`;
export const placeHeading = (place:Place) => place.slug==='kuldhara' ? 'Kuldhara Ghost Village, Jaisalmer: History & Legend' : place.slug==='dhanushkodi' ? 'Dhanushkodi Ghost Town: History of the 1964 Cyclone' : placeTitle(place);
export const placeDescription = (place:Place) => searchCopy[place.slug]?.description ?? searchDetails[place.slug]?.description ?? place.hook;
export const reviewedDate = (place:Place) => searchDetails[place.slug]?.reviewed;
export const allPlaceRoutes = () => allPlaces;

// Visible, sourced history answers; visiting logistics belong in the linked guides.
export const historyAnswers:Record<string,{
 question:string;answer:string;sources:{label:string;url:string}[];
 guide:{href:string;label:string};
}>={
 hashima:{
  question:'Why was Hashima Island abandoned?',
  answer:'Hashima Island, also called Gunkanjima or Battleship Island, was abandoned after its coal mine closed in January 1974. Japan was shifting from coal to oil, while flooding and the difficulty of accessing coal safely had made mining more challenging. The mine supported the island’s community; by 20 April 1974 its residents had left, leaving their homes to the sea and weather.',
  sources:[{label:'Japan’s Meiji industrial heritage: mine closure',url:'https://www.japansmeijiindustrialrevolution.com/en/site/nagasaki/component04.html'},{label:'Nippon.com: mining challenges and island life',url:'https://www.nippon.com/en/guide-to-japan/gu900294/must-see-haikyo-a-cruise-to-the-world-heritage-island-of-gunkanjima.html'},{label:'Gunkanjima Digital Museum: closure and departure dates (Japanese)',url:'https://www.gunkanjima-museum.jp/data/286/detail/'}],
  guide:{href:'/blog/how-to-visit-hashima-island',label:'Compare Hashima tours, costs and booking'},
 },
 kuldhara:{
  question:'Why was Kuldhara abandoned?',
  answer:'The cause of Kuldhara’s abandonment remains disputed in the sources reviewed here. Rajasthan Tourism tells a legend of villagers leaving to resist minister Salim Singh. Researchers have also debated earthquake damage and historical accounts of oppression and migration. The curse is folklore; the surviving ruins do not, by themselves, prove why the community left or that everyone departed overnight.',
  sources:[{label:'Rajasthan Tourism: the local legend',url:'https://www.tourism.rajasthan.gov.in/kuldhara.html'},{label:'Roy et al. (2017): earthquake interpretation',url:'https://www.researchgate.net/publication/312385113_Deserted_Nineteenth_Century_Paliwal_Villages_around_Jaisalmer_Western_Rajasthan_IndiaHistorical_Evidence_of_Palaeoseismicity'},{label:'Current Science (2018): the debate and response',url:'https://www.researchgate.net/publication/323797999_Kuldhara_Devastation_and_the_Great_Exodus'}],
  guide:{href:'/blog/visiting-kuldhara-from-jaisalmer',label:'Plan a Kuldhara visit from Jaisalmer'},
 },
};

export const shortHistoryAnswers:Partial<Record<string, Pick<(typeof historyAnswers)[string], 'question'|'answer'|'sources'>>>={
 kuldhara:{
  question:historyAnswers.kuldhara.question,
  answer:'Why Kuldhara’s residents left remains disputed. Local folklore says the villagers fled minister Salim Singh and cursed the settlement. Researchers have debated earthquake damage and historical accounts of oppression and migration.',
  sources:historyAnswers.kuldhara.sources,
 },
 dhanushkodi:{
  question:'Why is Dhanushkodi called a ghost town?',
  answer:'A cyclone devastated Dhanushkodi in December 1964. The district administration says the settlement was washed away, and Southern Railway records that the railway line was destroyed and a passenger train was lost at sea. The ruined church and other remains belong to that former town; “ghost town” describes the old settlement, not the wider living coast. Dhanushkodi is about 18 km from Rameswaram and reachable by road.',
  sources:[{label:'Ramanathapuram District: Dhanushkodi',url:'https://ramanathapuram.nic.in/tourist-place/dhanushkodi/'},{label:'Directorate General of Lighthouses: Dhanushkodi',url:'https://dgll.nic.in/DGLL-light-house-location/about-chennai/dhanushkodi-lighthouse'},{label:'Southern Railway: Dhanushkodi railway history',url:'https://sr.indianrailways.gov.in/cris/uploads/files/1683617600181-MADURAI%20WORTH%20SEEING%20PLACES%20BOOK%202022.pdf'}],
 },
};

const relatedStories:Record<string,string[]>={
 hashima:['kayakoy','kolmanskop'],
 dhanushkodi:['kuldhara','kayakoy'],
 kayakoy:['hashima','kuldhara'],
 kuldhara:['kayakoy','dhanushkodi'],
 kolmanskop:['hashima','kuldhara'],
 'island-of-the-dolls':['bhangarh','port-arthur'],
 bhangarh:['island-of-the-dolls','port-arthur'],
 'paris-catacombs':['port-arthur','bhangarh'],
 'port-arthur':['stanley-hotel','paris-catacombs'],
 'stanley-hotel':['port-arthur','island-of-the-dolls'],
 skylodge:['deep-sleep','whichaway'],
 mirrorcube:['palacio-de-sal','skylodge'],
 whichaway:['skylodge','deep-sleep'],
 'deep-sleep':['skylodge','mirrorcube'],
 'palacio-de-sal':['mirrorcube','whichaway'],
};
export const relatedPlaces = (place:Place) => (relatedStories[place.slug]??[])
 .map(slug=>allPlaces.find(entry=>entry.slug===slug)).filter((entry):entry is Place=>!!entry);

// Only prose about the location counts: headings, navigation and credits are excluded.
export function locationWordCount(place:Place) {
  return [place.story, place.today, place.access, place.longStory?.opening, ...(place.longStory?.chapters.map(c=>c.text)??[])].filter(Boolean).join(' ').trim().split(/\s+/u).length;
}
