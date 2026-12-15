import {placeDrafts} from './place-drafts';
// Orientation points for the December additions.
// Coordinates are orientation points, not a guarantee of entrance or access.
export const newPlaceCoordinates:Record<string,{latitude:number;longitude:number;source:string;note?:string}>={
 'oradour-sur-glane':{latitude:45.9314,longitude:1.0322,source:'https://en.visitlimousin.com/get-inspired/landmarks/oradour-sur-glane-in-limousin/immersion-in-history/',note:'Approximate memorial village location.'},
 'winchester-mystery-house':{latitude:37.3184,longitude:-121.9514,source:'https://winchestermysteryhouse.com/'},
 'hoia-baciu-forest':{latitude:46.775,longitude:23.536,source:'https://visitcluj.ro/tourist_spot/padurea-hoia/',note:'Approximate forest area; entrances vary.'},
 'palermo-capuchin-catacombs':{latitude:38.1122,longitude:13.3447,source:'https://www.catacombefraticappuccini.com/en/'},
 'rosslyn-chapel':{latitude:55.8572,longitude:-3.1602,source:'https://www.rosslynchapel.com/visit/'},
 'costa-verde-727':{latitude:9.3894,longitude:-84.1397,source:'https://www.costaverde.com/en/room-727-fuselage-home.html',note:'Approximate hotel location.'},
 'giraffe-manor':{latitude:-1.3797,longitude:36.7487,source:'https://www.thesafaricollection.com/properties/giraffe-manor/'},
 'manta-underwater-room':{latitude:-4.874,longitude:39.688,source:'https://themantaresort.com/rooms/underwater-room/',note:'Approximate resort area on Pemba; offshore room access is arranged by the resort.'},
 'cage-of-death-darwin':{latitude:-12.4625,longitude:130.841,source:'https://www.crocosauruscove.com/cage-of-death/'},
 'qixing-sky-ladder':{latitude:29.054,longitude:110.479,source:'https://www.chinadailyasia.com/upload/main/pdf/2026/06/04/bdabd53fc8a82ab278712edc60303bcf.pdf#page=1',note:'Approximate Qixing Mountain area; confirm the exact operator meeting point.'},
 'kruger-shalati':{latitude:-24.9921,longitude:31.5925,source:'https://commons.wikimedia.org/wiki/File:Kruger_National_Park_(ZA),_Skukuza,_Kruger_Shalati_--_2024_--_0478.jpg',note:'Approximate Selati Bridge area; confirm arrival instructions with the hotel.'},
 'bankhead':{latitude:51.23198,longitude:-115.52318,source:'https://commons.wikimedia.org/wiki/File:Banff_National_Park_(AB,_Canada),_Bankhead,_Lower_Bankhead,_Coal_Mine_Train_--_2022_--_2226.jpg',note:'Lower Bankhead area; check the official trailhead and park access.'},
 'rummu-quarry':{latitude:59.23025,longitude:24.19709,source:'https://ee.geoview.info/rummu_quarry_and_prison%2C12049302056n'},
 'humberstone':{latitude:-20.20806,longitude:-69.79472,source:'https://en.wikipedia.org/wiki/Humberstone,_Chile'},
 'craco':{latitude:40.37861,longitude:16.44,source:'https://en.wikipedia.org/wiki/Craco'},
 'macetown':{latitude:-44.86689,longitude:168.82098,source:'https://www.doc.govt.nz/parks-and-recreation/places-to-go/otago/places/macetown-historic-reserve/things-to-do/macetown-campsite/',note:'Macetown campsite locator; the backcountry route has river crossings.'},
 'yongma-land':{latitude:37.59441,longitude:127.10549,source:'https://en.wikipedia.org/wiki/Yongma_Land'},
 'kellies-castle':{latitude:4.474361,longitude:101.087806,source:'https://en.wikipedia.org/wiki/Kellie%27s_Castle'},
 'lawang-sewu':{latitude:-6.983925,longitude:110.410556,source:'https://sinar.big.go.id/Pencarian/Detail/134797'},
 'mary-kings-close':{latitude:55.95028,longitude:-3.19028,source:'https://en.wikipedia.org/wiki/Mary_King%27s_Close'},
 'sedlec-ossuary':{latitude:49.9619,longitude:15.28831,source:'https://prgtourspraga.com/wp-content/uploads/2018/12/kh_mapa_turisticka_2016_web.pdf'},
 'crazy-house':{latitude:11.93469,longitude:108.43104,source:'https://www.travelfish.org/sight_profile/vietnam/central_highlands/lam_dong/da_lat/3495'},
 'river-kwai-jungle-rafts':{latitude:14.281035,longitude:99.000796,source:'https://www.riverkwaijunglerafts.com/how-to-get-here/',note:'Phutakien Pier meeting point, not the floating accommodation; confirm boat transfer with the operator.'},
 'icehotel':{latitude:67.84972,longitude:20.59444,source:'https://en.wikipedia.org/wiki/Icehotel_(Jukkasj%C3%A4rvi)'},
 'free-spirit-spheres':{latitude:49.38197,longitude:-124.61438,source:'https://mapcarta.com/N4884524122'},
 'suncity-camp':{latitude:29.656908,longitude:35.479593,source:'https://jo.near-place.com/sun-city-camp-wadi-rum/de',note:'Approximate camp location; confirm directions and meeting point with the operator.'},
 'hang-en-cave-camp':{latitude:17.43457,longitude:106.30036,source:'https://commons.wikimedia.org/wiki/Category:En_Cave',note:'Approximate cave location; access is through the guided Oxalis trek from Phong Nha.'},
 'seaventures-dive-rig':{latitude:4.2536,longitude:118.6333,source:'https://seaventuresdive.com/accommodations/',note:'Approximate offshore location near Mabul; confirm boat transfers with the operator.'},
 'derinkuyu-underground-city':{latitude:38.37357,longitude:34.73525,source:'https://commons.wikimedia.org/wiki/File:Derinkuyu_Underground_City_T%C3%BCrkiye.jpg',note:'Photo location near the museum; check the official entrance address.'},
 'houtouwan':{latitude:30.727,longitude:122.82,source:'https://www.cntraveller.com/article/houtouwan-inside-the-abandoned-fishing-village-taken-over-by-nature',note:'Approximate village location on Shengshan Island; confirm ferries and paths.'},
 'sunken-city-of-baia':{latitude:40.818,longitude:14.075,source:'https://www.italia.it/en/campania/things-to-do/baia-archaeological-parks',note:'Approximate Baia waterfront; underwater visit points vary by tour.'},
 'hal-saflieni-hypogeum':{latitude:35.87001,longitude:14.50641,source:'https://commons.wikimedia.org/wiki/File:Hal_Saflieni_Hypogeum_%E2%80%93_Middle_Level_%E2%80%93_The_Decorated_Chamber.jpg',note:'Site location in Paola; book through Heritage Malta.'},
 'inside-the-volcano':{latitude:63.999,longitude:-21.699,source:'https://insidethevolcano.com/the-tour',note:'Approximate Þríhnúkagígur area; use the operator’s meeting instructions.'},
 'devils-pool-victoria-falls':{latitude:-17.924,longitude:25.857,source:'https://livingstoneisland.com/experiences',note:'Approximate Livingstone Island area; reach the pool only with the guided operator.'},
 'old-belchite':{latitude:41.307,longitude:-0.752,source:'https://belchite.es/visita-guiada-pueblo-viejo-diurna/',note:'Approximate old town location; enter only on the official guided route.'}
};
export const newPlaces=placeDrafts;
export function categoryId(category:string){return category==='Ghost towns & forgotten cities'?'ghost':category==='Mystery & haunted places'?'mystery':category==='Extreme adventures'?'extreme':'stays';}
