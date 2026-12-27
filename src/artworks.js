// Reprodukcije se prvo učitavaju s Wikimedia Commons. Ako internet nije dostupan,
// umjesto tuđeg djela prikazuje se jasno označena lokalna DEMO ilustracija.
// Svi navedeni izvorni radovi nalaze se u javnoj domeni.
export const exhibitions = [
  {
    id: 'impressionism',
    title: 'Impresionizam i nasljednici',
    description: 'Svjetlo, boja i svakodnevni prizori'
  },
  {
    id: 'baroque',
    title: 'Barok',
    description: 'Dramatično svjetlo i intimni portreti'
  },
  {
    id: 'ukiyo-e',
    title: 'Japanska grafika',
    description: 'Drvorezi i prizori plutajućeg svijeta'
  },
  {
    id: 'secession',
    title: 'Bečka secesija',
    description: 'Ornament, simbol i zlatne površine'
  }
];

export const artworks = [
  {
    title: 'Spavaća soba', original: 'The Bedroom', author: 'Vincent van Gogh', year: '1889.',
    style: 'Postimpresionizam', exhibition: 'impressionism', museum: 'Art Institute of Chicago',
    description: 'U svojoj poznatoj sobi u Arlesu Van Gogh prikazuje jednostavan interijer izražajnim bojama i neobičnom perspektivom. Naglašeni obrisi, žuti namještaj i plavi zidovi pretvaraju svakodnevni prostor u osobnu sliku mira i čežnje.',
    image: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Vincent_van_Gogh_-_The_Bedroom_-_Google_Art_Project.jpg?width=1600',
    source: 'https://commons.wikimedia.org/wiki/File:Vincent_van_Gogh_-_The_Bedroom_-_Google_Art_Project.jpg', fallback: './assets/art_horizont.jpg',
    alt: 'Van Goghova soba s drvenim krevetom, stolicama i plavim zidovima.',
    visualDescription: 'Kompozicija prikazuje sobu iz blago uzdignutog kuta. Drveni krevet u prednjem dijelu, dva stolca, stol, vrata i slike na zidu postavljeni su u jasne, gotovo geometrijske ravnine. Topli žuti i smeđi tonovi namještaja suprotstavljeni su hladnom plavom boji zidova i poda, dok izraziti obrisi i dijagonalne linije stvaraju osobitu prostornu nestabilnost.'
  },
  {
    title: 'Zvjezdana noć', original: 'The Starry Night', author: 'Vincent van Gogh', year: '1889.',
    style: 'Postimpresionizam', exhibition: 'impressionism', museum: 'Museum of Modern Art, New York',
    description: 'Vrtložni potezi kista oblikuju noćno nebo iznad tihog gradića. Snažan kontrast svjetla i tame, ritam linija i prepoznatljivi čempres otkrivaju umjetnikovu osobnu viziju prirode.',
    image: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg?width=1600',
    source: 'https://commons.wikimedia.org/wiki/File:Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg', fallback: './assets/art_nocni_vrt.jpg',
    alt: 'Van Goghovo vrtložno zvjezdano nebo iznad noćnog krajolika.',
    visualDescription: 'Tamno plava i ultramarinova noć prekrivaju većinu platna, dok se čvrsti vrtložni potezi oko mjeseca i zvijezda šire u valovima. Tamni čempres na lijevoj strani izrastao je poput plamena i povezuje zemlju s nebom. U dubini se vidi miran gradić sa svijetlim prozorima i bijelom crkvom, smješten ispod brdovitog horizonta.'
  },
  {
    title: 'Djevojka s bisernom naušnicom', original: 'Girl with a Pearl Earring', author: 'Johannes Vermeer', year: 'oko 1665.',
    style: 'Nizozemski barok', exhibition: 'baroque', featured: true, museum: 'Mauritshuis, Den Haag',
    description: 'Vermeerov portret prikazuje djevojku uhvaćenu u trenutku okretanja prema promatraču. Tamna pozadina, nježno svjetlo i sjaj naušnice pojačavaju osjećaj neposrednog susreta.',
    image: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Girl_with_a_Pearl_Earring.jpg?width=1400',
    source: 'https://commons.wikimedia.org/wiki/File:Girl_with_a_Pearl_Earring.jpg', fallback: './assets/art_oblici.jpg',
    alt: 'Portret djevojke s plavim turbanom i bisernom naušnicom.',
    visualDescription: 'Djevojka je prikazana u tričetvrtinskom profilu na neutralnoj tamnoj pozadini. Glavu joj pokrivaju dva sloja tkanine u plavoj i žutoj boji, a svjetlo pada s lijeve strane i nježno oblikuje lice, obraze i usne. Velika biserna naušnica, u gornjem desnom kutu, hvata svjetlo i postaje najjača svjetla točka slike.'
  },
  {
    title: 'Veliki val kod Kanagawe', original: 'The Great Wave off Kanagawa', author: 'Katsushika Hokusai', year: 'oko 1831.',
    style: 'Ukiyo-e', exhibition: 'ukiyo-e', featured: true, museum: 'Razne muzejske zbirke',
    description: 'Monumentalni val nadvija se nad čamcima dok se planina Fuji pojavljuje u daljini. Hokusai majstorski povezuje dinamične linije, ograničenu paletu i dramski odnos čovjeka i prirode.',
    image: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/The_Great_Wave_off_Kanagawa.jpg?width=1600',
    source: 'https://commons.wikimedia.org/wiki/File:The_Great_Wave_off_Kanagawa.jpg', fallback: './assets/art_horizont.jpg',
    alt: 'Japanski drvorez velikog plavog vala s čamcima i planinom Fuji.',
    visualDescription: 'Velika zavojita masa morskih voda u sredini i gornjem dijelu djela okružuje tri nisko položena ribarska čamca. Vrhunac valova razlijeva se u bijele kapljice, dok se planina Fuji pojavljuje kao mali, miran trokut usred vodene i nebeske praznine. Tamne nijanse tamnoplavog kontrastiraju s blijedim nebom i naglašavaju siloviti ritam vode.'
  },
  {
    title: 'Poljubac', original: 'The Kiss', author: 'Gustav Klimt', year: '1907. - 1908.',
    style: 'Bečka secesija', exhibition: 'secession', featured: true, museum: 'Belvedere, Beč',
    description: 'Par u zagrljaju uronjen je u bogatu ornamentiku zlatnih i geometrijskih površina. Klimt spaja ljudsku bliskost s gotovo apstraktnim uzorcima, stvarajući ikonu bečke secesije.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/40/The_Kiss_-_Gustav_Klimt_-_Google_Cultural_Institute.jpg',
    source: 'https://commons.wikimedia.org/wiki/File:The_Kiss_-_Gustav_Klimt_-_Google_Cultural_Institute.jpg', fallback: './assets/art_oblici.jpg',
    alt: 'Klimtov zlatni prikaz dvoje ljudi u zagrljaju.',
    visualDescription: 'Na cvjetnom i zlatnom polju stoje dva usko povezana lika, muški u lijevom i ženski u desnom dijelu kompozicije. Muško odijelo ispunjeno je crnim i sivim pravokutnicima, dok ženska odjeća nosi krugove i cvjetne motive u toplim i svijetlim bojama. Usred guste ornamentike lice, ruke i zagrljaj ostaju najljudskiji dijelovi scene.'
  },
  {
    title: 'Nedjeljno poslijepodne na otoku La Grande Jatte', original: 'A Sunday Afternoon on the Island of La Grande Jatte', author: 'Georges Seurat', year: '1884. - 1886.',
    style: 'Neoimpresionizam', exhibition: 'impressionism', museum: 'Art Institute of Chicago',
    description: 'Seurat gradi prizor pariškog parka pomoću tisuća sitnih točaka boje. Metoda pointilizma omogućuje da se tonovi optički stapaju u oku promatrača, dok figure tvore gotovo geometrijski ritam.',
    image: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/A_Sunday_on_La_Grande_Jatte,_Georges_Seurat,_1884.jpg?width=1600',
    source: 'https://commons.wikimedia.org/wiki/File:A_Sunday_on_La_Grande_Jatte,_Georges_Seurat,_1884.jpg', fallback: './assets/art_nocni_vrt.jpg',
    alt: 'Seuratov prizor ljudi koji se odmaraju u parku kraj rijeke.',
    visualDescription: 'Široko parkovno polje ispunjeno je mirnim figurama raspoređenima po cijeloj slici. Suncobrani, sjene i obala stvaraju ponavljajući ritam, dok se brodovi i udaljeni pariški krajolik vide preko rijeke. Precizni obrisi i sitne mrlje boje daju prizoru gotovo geometrijski red, a razlike u veličini figura vode pogled od prednjeg plana prema daljini.'
  }
];

function createArtwork(title,original,author,year,style,exhibition,museum,file,description,alt,featured=false){
  const encodedFile=encodeURIComponent(file);
  const fallback=exhibition==='impressionism'?'./assets/art_nocni_vrt.jpg':exhibition==='ukiyo-e'?'./assets/art_horizont.jpg':'./assets/art_oblici.jpg';
  const visualDescriptions={
    'Impresija, izlazak sunca':'Narančasto sunce lebdi nad vodom, a njegova kratka svjetlosna staza probija se kroz hladnu plavu i sivu izmaglicu. U luci se naziru jarboli i dimnjaci, ali konture ostaju namjerno mekane. Nekoliko odlučnih poteza kista čini odraz sunca središtem kompozicije i bilježi dojam prolaznog jutarnjeg svjetla.',
    'Lokvanji':'Površina jezerca ispunjava kadar gotovo bez vidljivog horizonta. Lokvanji plutaju među odrazima neba i drveća, pa se granica između vode i okolnog vrta gubi u mrljama zelene, plave, ljubičaste i ružičaste boje. Pogled se kreće između svijetlih cvjetova i tamnijih odraza, kao da promatrač stoji neposredno uz vodu.',
    'Šivanje jedra':'Skupina ribara i žena šije golemo jedro na obali. Bijela tkanina i morske plavo-zelenkaste plohe stapaju se u jarkim sunčevim tonovima, dok se skupne figure i ruke povezuju u čvrstu kompoziciju. Sorolla mediteransko svjetlo i svakodnevni rad pretvara u živ, neposredan prizor.',
    'Šetnja uz more':'Žene u elegantnim bijelim i svijetlim haljinama kreću se uz morsku obalu, držeći se za ruke u sunčanoj vizuri. Noge i rubovi odjeće djelomično se reflektiraju u mokrom pijesku, dok srebrnasto-more i plavo nebo stvaraju proziran kontrast. Izrazite mrlje svjetla i sjene naglašavaju toplinu i živahnost prizora.',
    'Ručak na travi':'Likovi su okupljeni oko stola na otvorenoj verandi uz rijeku. U prvom planu žena u svijetloj haljini gleda prema promatraču, dok se razgovori i odmori drugih gostiju nastavljaju oko nje. Stol s voćem i bocama te prugasta tenda daju kompoziciji svakodnevnu prisutnost, a slobodni potezi boje čine svjetlo i tkanine živima.',
    'Ples u Moulin de la Galette':'Pariški vrt vrvi od parova koji plešu i skupina koje razgovaraju za stolovima. Svjetlosne mrlje filtrirane kroz krošnje padaju po odjeći i licima, stvarajući dojam pokreta i treperenja. Udaljeni plesači stapaju se u šarenu masu, dok su osobe u prvom planu jasnije izdvojene i stvaraju osjećaj da promatrač sjedi među gostima.',
    'Kartaši':'Dvojica muškaraca sjede jedan nasuprot drugome za malim stolom i usredotočeni su na karte. Stol, boce i nagnuta tijela tvore čvrste geometrijske oblike, a gotovo zrcalni raspored igrača održava ravnotežu slike. Prigušene zemljane boje i mirna pozadina usmjeravaju pažnju na ruke i karte, gdje se odvija tiha napetost partije.',
    'Kolijevka':'Mlada žena sjedi uz kolijevku i promatra dijete kroz prozirnu mrežastu zavjesu. Njezina ruka lagano dodiruje tkaninu, koja poput vela dijeli lice majke od usnulog djeteta, ali ih istodobno povezuje. Bijele, ružičaste i nježno plave nijanse te lagani potezi kista čine sobu tihom i intimnom.',
    'Bar u Folies-Bergère':'Konobarica stoji iza mramornog pulta prekrivenog bocama, voćem i čašama, dok se iza nje proteže veliko zrcalo. U odrazu se vidi mnoštvo posjetitelja i prizor razgovora s muškarcem, ali kut odraza ne podudara se sasvim s položajem figure. Ta nesigurnost uvlači promatrača u pitanje tko gleda koga i kako se gradski život doživljava iznutra.',
    'Noćna straža':'Skupina pripadnika gradske straže izlazi iz tamnog prostora prema svjetlu. Kapetan u crnom i njegov poručnik u žutoj odjeći zauzimaju središte, dok se oko njih likovi pripremaju, razgovaraju i nose oružje. Dijagonalni pokreti, zastava i koplja razbijaju statičnost grupnog portreta, a svjetlo izdvaja važne figure iz mnoštva.',
    'Mljekarica':'Žena stoji uz stol i pažljivo ulijeva mlijeko iz vrča u posudu. Svjetlo kroz prozor s lijeve strane obasjava njezino lice, ruke, kruh i grubu tkaninu, dok ostatak prostorije ostaje smiren i prigušen. Tihi kuhinjski kutak i usredotočenost na jednostavan svakodnevni zadatak daju slici monumentalnu mirnoću.',
    'Sat anatomije dr. Tulpa':'Dr. Tulp demonstrira mišiće podlaktice pokojnika, a okupljeni učenici prate radnju različitim izrazima i pogledima. Svijetlo tijelo u središtu kontrastira s tamnom odjećom i pozadinom, dok otvorena knjiga povezuje prizor s proučavanjem anatomije. Raspored glava i ruku usmjerava pažnju prema demonstraciji bez gubitka individualnosti portretiranih.',
    'Povratak izgubljenog sina':'Na tamnoj pozadini stariji otac kleči pred sinom koji se vratio, oslonjen na koljena i okrenut leđima promatraču. Očeve ruke nježno počivaju na sinovim ramenima, dok ostali likovi u sjeni šutke svjedoče susretu. Topli odsjaj naglašava dodir i iznošenu odjeću, pretvarajući biblijsku priču u blizak ljudski trenutak.',
    'Las Meninas':'Infanta Margarita stoji u središtu okružena dvorskim damama, pratiteljima i psom, dok Velázquez slika veliko platno s lijeve strane. U zrcalu na stražnjem zidu odražavaju se kralj i kraljica, a otvorena vrata u dubini uvode dodatni izvor svjetla. Pogledi likova izlaze iz slike prema promatraču i čine ga dijelom dvorskog prizora.',
    'Podizanje križa':'Nekoliko snažno napetih figura podiže križ s Kristom po oštroj dijagonali preko platna. Njihovi mišići, raširene noge i zategnuta odjeća naglašavaju težinu zadatka, dok druga skupina likova promatra događaj sa strane. Dramatični kontrasti svjetla, sjene i pokreta stvaraju monumentalnu scenu koja gotovo izlazi prema gledatelju.',
    'Bacchus':'Mladi Bacchus sjedi pred tamnom pozadinom i pruža čašu vina prema promatraču. Na stolu ispred njega nalazi se košara s voćem, čije zrele boje i sitni tragovi propadanja djeluju gotovo opipljivo. Bijela tkanina, vinova loza u kosi i blago okretanje tijela spajaju antički mit s neposrednim portretom.',
    'Judita i Holofern':'Judita se naginje prema Holofernu i odlučno ga odmiče dok obavlja dramatični čin, a starija sluškinja stoji uz nju i promatra. Tamna pozadina gotovo uklanja okolni prostor pa se pažnja zadržava na licima, rukama i bijeloj tkanini. Oštar snop svjetla pojačava kontrast između Juditine sabranosti, Holofernova pokreta i svjedokinje.',
    'Umijeće slikanja':'Slikar, okrenut leđima, radi pred platnom, a model u kostimu s vijencem pozira u osvijetljenom ateljeu. Teška zavjesa u lijevom dijelu djeluje poput kazališnog zastora i otvara pogled na prizor. Karta na zidu, luster i mramorni pod vode oko po sobi, dok leđa slikara skrivaju njegovo lice i naglašavaju patnju procesa stvaranja.',
    'Južni vjetar, vedro jutro':'Planina Fuji zauzima središte prizora svojim jednostavnim, širokim obrisom. Crvenkaste padine i bijeli vrh izdvajaju se pred vedrim plavim nebom, a sitni oblaci pri dnu sugeriraju da se pogled nalazi iznad doline. Ograničena paleta i snažna silueta pretvaraju planinu u miran, gotovo samostalan simbol prirode.',
    'Vrt šljiva u Kameidu':'Deblo stare šljive zauzima prednji plan i presijeca kadar, dok se cvjetne grane šire prema manjem vrtu i posjetiteljima u daljini. Takav neuobičajeno blizak pogled stvara osjećaj da se promatrač nalazi ispod stabla. Crvenkasta kora, bijeli cvjetovi i sitne figure daju dubinu prizoru bez klasičnog perspektivnog središta.',
    'Čarobnica Takiyasha i kostur':'Golemi kostur ispunjava središte triptiha i nadvija se nad manjim ljudskim figurama u dvorani. Čarobnica Takiyasha pojavljuje se s lijeve strane uz svitak, dok se njezin protivnik nalazi nasuprot kosturu. Crne plohe, svijetle kosti i precizne konture daju legendarnom događaju izgled kazališne scene pune napetosti.',
    'Kajikazawa u provinciji Kai':'Ribar stoji na stjenovitoj obali iznad rijeke i baca mrežu u vodu. Uže, stijena i odraz u rijeci ponavljaju trokutaste oblike koji upućuju na udaljenu planinu Fuji. Snažna linija horizonta i hladni plavi tonovi vode povezuju čovjekov rad s velikim krajolikom.',
    'Tri ljepotice današnjice':'Tri žene prikazane su od ramena naviše, blizu jedna drugoj, a njihovi pogledi i držanje razlikuju se tek u suptilnim detaljima. Frizure, ukosnice i uzorci kimona pažljivo su razrađeni finom linijom i ograničenim bojama. Portret ne prikazuje idealizirani mitološki prizor, nego elegantne suvremenice Edo razdoblja.',
    'Iznenadni pljusak nad mostom Ōhashi':'Putnici prelaze dugačak drveni most dok ih iznenadna kiša zahvaća s obje strane rijeke. Kose crne linije pljuska presijecaju kadar, a male figure naginju se pod vjetrom i ubrzavaju korak. Most vodi pogled prema naselju u daljini, dok mirna voda ispod njega kontrastira s hitnošću ljudi.',
    'Veliki Daruma':'Veliki prikaz Darume, budističkog redovnika povezanog sa zen-tradicijom, gradi se iz nekoliko širokih, odlučnih poteza. Jednostavnost oblika i snažna silueta daju slici monumentalnost, premda nema složene pozadine ni mnoštva detalja. Bijeli prostor oko lika dodatno ističe gestu kista i koncentriranu prisutnost figure.',
    'Kitolov uz otoke Gotō':'Čamci s kitolovcima raspoređeni su oko golemog kita u uzburkanom morskom prizoru. Lukovi vesala, užad i valovi ponavljaju zakrivljene linije koje povezuju ljude, plijen i more. Male ljudske figure nasuprot velikoj životinji i valovima pokazuju razmjere pothvata, a bogati detalji pozivaju na praćenje svake posade.',
    'Hokusai Manga: kupači':'Skupina kupača prikazana je brzim, ekonomičnim linijama koje hvataju različite položaje tijela i svakodnevne pokrete. Figure se okreću, saginju i međusobno reagiraju bez ceremonijalne ukočenosti, kao da je riječ o nizu spontanih opažanja. Crtež pokazuje kako nekoliko preciznih kontura može prenijeti pokret i humor.',
    'Portret Adele Bloch-Bauer I':'Adele je prikazana frontalno, okružena zlatnom površinom ispunjenom spiralama, trokutima, očima i geometrijskim znakovima. Lice, ramena i ruke ostaju prepoznatljivi, ali se haljina i pozadina gotovo stapaju u dekorativnu cjelinu. Srebrni i zlatni tonovi te simetrični uzorci stvaraju dojam raskošnog, simboličkog prostora.',
    'Beethovenov friz':'Dugi friz razvija se poput niza scena koje gledatelja vode od čežnje za srećom, preko prepreka, prema završnom ispunjenju. Ljudske figure i alegorijska bića isprepleteni su s ornamentalnim uzorcima, a zlato, boja i prazne površine smjenjuju se duž zida. Prizor je zamišljen da se doživljava u kretanju, a ne samo iz jedne točke.',
    'Danaë':'Danaë je prikazana sklupčana unutar zaobljenog prostora ispunjenog ljubičastom tkaninom i zlatnim detaljima. Zatvorena poza i kružne linije stvaraju osjećaj intimnosti, dok sitni zlatni oblici padaju uz njezino tijelo i upućuju na mit o Zeusovu posjetu u obliku zlatne kiše. Bogata ornamentika suprotstavlja se mekoći kože.',
    'Smrt i djevojka':'Dvije figure čvrsto su priljubljene jedna uz drugu na golom, nepravilnom tlu. Njihove izdužene ruke i nagnute glave stvaraju snažan, gotovo zatvoren oblik, dok nabori i grube konture pojačavaju emocionalnu napetost. Prigušena paleta i nesigurna linija udaljavaju prizor od idealiziranog zagrljaja i naglašavaju ranjivost likova.',
    'Djevica':'Isprepletene žene ispunjavaju gotovo cijelu površinu, njihove se glave, ruke i odjeća stapaju u slojevitu kružnu kompoziciju. Uzorci na tkaninama mijenjaju se od geometrijskih do cvjetnih, dok se među njima ističe budna figura u središtu. Taj spoj bliskosti i ornamenta stvara dojam sna ili unutarnjeg svijeta koji se polako otkriva.',
    'Palada Atena':'Božica stoji frontalno i izravno gleda prema promatraču, odjevena u oklop i kacigu ukrašenu zlatom. U ruci drži simbolički predmet, a iza nje se pojavljuje mala figura koja dodatno upućuje na mitološku temu. Ravna zlatna pozadina, sjajni ukrasi i samouvjeren stav čine portret istodobno dekorativnim i izazovnim.',
    'Portret Wally Neuzil':'Wally je prikazana blizu promatrača, s licem okrenutim prema naprijed i pogledom koji djeluje izravno i pronicljivo. Crvene i smeđe plohe u pozadini suprotstavljaju se svijetloj koži i tamnoj odjeći. Nemirna kontura i pojednostavljene forme naglašavaju osobnost portretirane umjesto preciznog prikaza svakog detalja.',
    'Obitelj':'Članovi obitelji grupirani su vrlo blizu jedni drugima, tvoreći zbijenu piramidalnu kompoziciju u tamnom prostoru. Njihovi pogledi i položaji tijela stvaraju osjećaj zaštite, ali i tihe zabrinutosti. Nedovršene plohe i vidljivi tragovi rada ostavljaju prizor otvorenim, pa gledatelj istodobno vidi obiteljsku bliskost i krhkost trenutka.',
    'Vodene zmije II':'Ženske figure isprepliću se u vijugavoj kompoziciji koja podsjeća na kretanje pod vodom. Kosa, tkanine i zlatni ukrasi prelaze jedna u drugu, a sitni uzorci stvaraju ritam preko gotovo cijele površine. Naglašeni profili i dodiri ruku izdvajaju ljudske odnose iz ornamentalnog toka boja.'
  };
  return {
    title,original,author,year,style,exhibition,museum,description,alt,featured,fallback,
    visualDescription:visualDescriptions[title],
    image:`https://commons.wikimedia.org/wiki/Special:Redirect/file/${encodedFile}?width=1600`,
    source:`https://commons.wikimedia.org/wiki/File:${encodedFile}`
  };
}

artworks.push(
  createArtwork('Impresija, izlazak sunca','Impression, Sunrise','Claude Monet','1872.','Impresionizam','impressionism','Musée Marmottan Monet','Monet_-_Impression,_Sunrise.jpg','Maglovita luka i narančasto sunce daju ime pokretu koji je promijenio prikaz svjetla.','Monetova impresionistička luka u jutarnjoj izmaglici s narančastim suncem.',true),
  createArtwork('Lokvanji','Water Lilies','Claude Monet','1906.','Impresionizam','impressionism','Musée de l’Orangerie, Pariz','Reflections_of_Clouds_on_the_Water-Lily_Pond.jpg','Monet pretvara vrtno jezerce u površinu boje, odraza i promjenjivog svjetla.','Monetovo jezerce s lokvanjima i odrazima oblaka.'),
  createArtwork('Šivanje jedra','Sewing the Sail','Joaquín Sorolla','1896.','Impresionizam','impressionism','Museo d’Arte Moderna di Ca’ Pesaro, Venecija','(Venice)_Sewing_the_Sail_by_Joaquin_Sorolla_y_Bastida_-_Museo_d\'arte_moderna.jpg','Sorolla prikazuje naporan rad ribara i šivanje jedra u žaru mediteranskog sunčanog svjetla.','Sorollina skupina ribara šije veliko jedro na obali uz more.'),
  createArtwork('Šetnja uz more','Strolling along the Seashore','Joaquín Sorolla','1909.','Impresionizam','impressionism','Museo Sorolla, Madrid','Joaquín_Sorolla_y_Bastida_-_Strolling_along_the_Seashore_-_Google_Art_Project.jpg','Par žena u elegantnim haljinama šeta mokrom obalom u prozračnom, sunčanom prizoru.','Sorollin prikaz dvije žene u bijelim haljinama na obali mora.'),
  createArtwork('Ručak na travi','Luncheon of the Boating Party','Pierre-Auguste Renoir','1880. – 1881.','Impresionizam','impressionism','The Phillips Collection, Washington','Pierre-Auguste_Renoir_-_Luncheon_of_the_Boating_Party_-_Google_Art_Project.jpg','Društvo uz rijeku prikazano je opuštenim potezima i živom igrom dnevnog svjetla.','Renoir prikazuje društvo okupljeno na ručku uz rijeku.'),
  createArtwork('Ples u Moulin de la Galette','Bal du moulin de la Galette','Pierre-Auguste Renoir','1876.','Impresionizam','impressionism','Musée d’Orsay, Pariz','Renoir,_Pierre-Auguste_-_Dance_at_Le_Moulin_de_la_Galette,_1876.jpg','Treperavo svjetlo prolazi kroz krošnje i pleše preko pariškog okupljanja na otvorenom.','Renoir: ples i društvo u pariškom vrtu Moulin de la Galette.'),
  createArtwork('Kartaši','The Card Players','Paul Cézanne','1890. – 1895.','Postimpresionizam','impressionism','Musée d’Orsay, Pariz','Les_Joueurs_de_cartes,_par_Paul_Cézanne.jpg','Cézanne svodi miran prizor kartaša na uravnotežene oblike i pažljivo građenu boju.','Cézanneovi kartaši sjede za stolom u tihom interijeru.'),
  createArtwork('Kolijevka','The Cradle','Berthe Morisot','1872.','Impresionizam','impressionism','Musée d’Orsay, Pariz','Berthe_Morisot_008.jpg','Morisot nježnim velom i laganim potezima bilježi intiman trenutak majke uz kolijevku.','Majka promatra usnulo dijete kroz prozračnu zavjesu kolijevke.'),
  createArtwork('Bar u Folies-Bergère','A Bar at the Folies-Bergère','Édouard Manet','1882.','Impresionizam i suvremenici','impressionism','Courtauld Gallery, London','"Un_Bar_aux_Folies-Bergère"_by_Édouard_Manet_(1882).jpg','Manetov zrcalni odraz pretvara pariški bar u zagonetku pogleda i modernog gradskog života.','Konobarica stoji ispred zrcala u pariškom baru.'),

  createArtwork('Noćna straža','The Night Watch','Rembrandt van Rijn','1642.','Nizozemski barok','baroque','Rijksmuseum, Amsterdam','La_ronda_de_noche,_por_Rembrandt_van_Rijn.jpg','Rembrandt oživljava gradsku stražu snažnim svjetlom, pokretom i složenom kompozicijom.','Rembrandtova milicija okuplja se u dramatično osvijetljenom prizoru.'),
  createArtwork('Mljekarica','The Milkmaid','Johannes Vermeer','oko 1660.','Nizozemski barok','baroque','Rijksmuseum, Amsterdam','Johannes_Vermeer_-_Het_melkmeisje_-_Google_Art_Project.png','Običan kuhinjski zadatak postaje meditacija o svjetlu, tišini i svakodnevnom radu.','Vermeerova žena pažljivo ulijeva mlijeko u kuhinji.'),
  createArtwork('Sat anatomije dr. Tulpa','The Anatomy Lesson of Dr. Nicolaes Tulp','Rembrandt van Rijn','1632.','Nizozemski barok','baroque','Mauritshuis, Den Haag','Rembrandt_-_The_Anatomy_Lesson_of_Dr_Nicolaes_Tulp.jpg','Rembrandt grupni portret gradi kao napetu demonstraciju znanja, pogleda i osvijetljenih lica.','Anatomska demonstracija dr. Tulpa pred skupinom učenika.'),
  createArtwork('Povratak izgubljenog sina','The Return of the Prodigal Son','Rembrandt van Rijn','oko 1668.','Nizozemski barok','baroque','Državni muzej Ermitaž, Sankt-Peterburg','Rembrandt_Harmensz_van_Rijn_-_Return_of_the_Prodigal_Son_-_Google_Art_Project.jpg','Očeve ruke i sinov povratak nose tihu priču o oprostu i pomirenju.','Otac grli sina koji se vratio kući.'),
  createArtwork('Las Meninas','Las Meninas','Diego Velázquez','1656.','Španjolski barok','baroque','Museo del Prado, Madrid','Las_Meninas,_by_Diego_Velázquez,_from_Prado_in_Google_Earth.jpg','Velázquez poigrava se pogledom i položajem promatrača u složenom prizoru dvora.','Infanta Margarita i dvorske dame poziraju u slikarevu ateljeu.'),
  createArtwork('Podizanje križa','The Elevation of the Cross','Peter Paul Rubens','1610. – 1611.','Flamanski barok','baroque','Katedrala Naše Gospe, Antwerpen','Peter_Paul_Rubens_-_Raising_of_the_Cross_(Antwerp_Cathedral).JPG','Snažni dijagonali i napor tijela stvaraju monumentalnu baroknu dramu.','Rubensov monumentalni prizor podizanja križa.'),
  createArtwork('Bacchus','Bacchus','Caravaggio','oko 1596.','Talijanski barok','baroque','Galerija Uffizi, Firenca','Bacchus_by_Caravaggio_1.jpg','Caravaggio spaja antički mit s neposrednim realizmom i bogatim voćnim mrtvim prirodom.','Mladi Bacchus nudi čašu vina uz zdjelu voća.'),
  createArtwork('Judita i Holofern','Judith Beheading Holofernes','Caravaggio','oko 1599.','Talijanski barok','baroque','Galleria Nazionale d’Arte Antica, Rim','Caravaggio_-_Giuditta_e_Oloferne_(ca._1599).jpg','Oštar snop svjetla i blizina likova pojačavaju napetost biblijskog prizora.','Judita i sluškinja u dramatično osvijetljenom biblijskom prizoru.'),
  createArtwork('Umijeće slikanja','The Art of Painting','Johannes Vermeer','oko 1666.','Nizozemski barok','baroque','Kunsthistorisches Museum, Beč','Jan_Vermeer_-_The_Art_of_Painting_-_Google_Art_Project.jpg','Slikar i model postaju promišljanje o umjetnosti, pamćenju i činu stvaranja.','Slikar radi na platnu dok model pozira s vijencem.'),

  createArtwork('Južni vjetar, vedro jutro','Fine Wind, Clear Morning','Katsushika Hokusai','oko 1831.','Ukiyo-e','ukiyo-e','The Metropolitan Museum of Art, New York','「富嶽三十六景_凱風快晴」-South_Wind,_Clear_Sky_(Gaifū_kaisei),_also_known_as_Red_Fuji,_from_the_series_Thirty-six_Views_of_Mount_Fuji_(Fugaku_sanjūrokkei)_MET_DP141062.jpg','Crveni Fuji izranja iz jutarnje izmaglice u jednoj od najpoznatijih Hokusajevih grafika.','Crvena planina Fuji pod vedrim jutarnjim nebom.'),
  createArtwork('Vrt šljiva u Kameidu','Plum Garden at Kameido','Utagawa Hiroshige','1857.','Ukiyo-e','ukiyo-e','Brooklyn Museum, New York','De_pruimenboomgaard_te_Kameido-Rijksmuseum_RP-P-1956-743.jpeg','Hiroshige koristi snažan kadar i ritam grana kako bi običan vrt pretvorio u prizor za pamćenje.','Šljiva u cvatu u vrtu Kameido, viđena kroz dramatičan kadar.'),
  createArtwork('Čarobnica Takiyasha i kostur','Takiyasha the Witch and the Skeleton Spectre','Utagawa Kuniyoshi','oko 1844.','Ukiyo-e','ukiyo-e','Victoria and Albert Museum, London','Takiyasha_the_Witch_and_the_Skeleton_Spectre,_by_Utagawa_Kuniyoshi.jpg','Kuniyoshi spaja legendarni duh, čarobnicu i golemi kostur u teatralnoj triptih-kompoziciji.','Čarobnica Takiyasha priziva golemi kostur u tamnoj dvorani.'),
  createArtwork('Kajikazawa u provinciji Kai','Kajikazawa in Kai Province','Katsushika Hokusai','oko 1831.','Ukiyo-e','ukiyo-e','The Metropolitan Museum of Art, New York','Kajikazawa_in_Kai_Province_(Koshu_Kajikazawa).jpg','Ribar i stijene ponavljaju trokutasti oblik planine u precizno komponiranom krajoliku.','Ribar na stijeni iznad rijeke u provinciji Kai.'),
  createArtwork('Tri ljepotice današnjice','Three Beauties of the Present Day','Kitagawa Utamaro','oko 1793.','Ukiyo-e','ukiyo-e','Museum of Fine Arts, Boston','Utamaro_(1793)_Three_Beauties_of_the_Present_Time,_MFAB_21.6382.jpg','Utamaro prikazuje tri suvremene ljepotice s profinjenim linijama i pažljivo oblikovanim uzorcima.','Tri žene u elegantnim kimonima prikazane u japanskoj grafici.'),
  createArtwork('Iznenadni pljusak nad mostom Ōhashi','Sudden Shower over Shin-Ōhashi Bridge and Atake','Utagawa Hiroshige','1857.','Ukiyo-e','ukiyo-e','Brooklyn Museum, New York','Utagawa_Hiroshige_-_Evening_Shower_at_Atake_and_the_Great_Bridge.jpg','Kose kišne linije sijeku most i rijeku, hvatajući prolazni trenutak gradskog života.','Putnici prelaze most Ōhashi kroz iznenadni ljetni pljusak.'),
  createArtwork('Veliki Daruma','Great Daruma','Katsushika Hokusai','1817.','Slikarstvo Edo razdoblja','ukiyo-e','Shōkoku-ji, Kyoto','Hokusai_Daruma_1817.jpg','Monumentalni portret redovnika Darume pokazuje Hokusajevu virtuoznost izvan drvoreza.','Monumentalni prikaz budističkog redovnika Darume.'),
  createArtwork('Kitolov uz otoke Gotō','Whaling off the Coast of the Gotō Islands','Katsushika Hokusai','oko 1833.','Ukiyo-e','ukiyo-e','The Metropolitan Museum of Art, New York','Whaling_off_the_Coast_of_the_Goto_Islands.jpg','Hokusai pretvara kitolov u dinamičan morski pejzaž iz serije Oceans of Wisdom.','Kitolovci okružuju kita uz obalu japanskih otoka Gotō.'),
  createArtwork('Hokusai Manga: kupači','Hokusai Manga: Bathing People','Katsushika Hokusai','1814.','Ukiyo-e','ukiyo-e','National Diet Library, Tokyo','Hokusai-MangaBathingPeople.jpg','Brzi crteži kupača otkrivaju humor i neposrednost Hokusajeve tiskane zbirke skica.','Skupina kupača prikazana živim crtežom iz Hokusai Mange.'),

  createArtwork('Portret Adele Bloch-Bauer I','Portrait of Adele Bloch-Bauer I','Gustav Klimt','1907.','Bečka secesija','secession','Neue Galerie, New York','Gustav_Klimt,_1907,_Adele_Bloch-Bauer_I,_Neue_Galerie_New_York.jpg','Zlato, ornament i portretno lice stapaju se u raskošnu ikonu bečke secesije.','Adele Bloch-Bauer prikazana u zlatnom, ornamentalnom portretu.'),
  createArtwork('Beethovenov friz','Beethoven Frieze','Gustav Klimt','1902.','Bečka secesija','secession','Secession Building, Beč','Gustav_Klimt_-_Beethovenfries,_"Die_Sehnsucht_nach_dem_Glück"_(nach_Richard_Wagners_Interpretation_der_IX._Sinfonie_von_Ludwig_van_Beethoven)_-_5987_-_Österreichische_Galerie_Belvedere.jpg','Klimtov monumentalni friz preobražava Beethovenovu simfoniju u simboličko putovanje.','Detalj Klimtova Beethovenova friza s alegorijskim likovima.'),
  createArtwork('Danaë','Danaë','Gustav Klimt','1907. – 1908.','Bečka secesija','secession','Galerija Wurthle, Beč','Gustav_Klimt_010.jpg','Zatvorena kružna kompozicija i zlatni tonovi stvaraju intimnu simbolističku viziju mita.','Klimtova Danaë obavijena zlatnim i ljubičastim tkaninama.'),
  createArtwork('Smrt i djevojka','Death and the Maiden','Egon Schiele','1915.','Bečka secesija','secession','Belvedere, Beč','Egon_Schiele_-_Der_Tod_und_das_Mädchen.jpg','Schiele prikazuje zagrljaj kao napet susret nježnosti, straha i prolaznosti.','Dvoje likova čvrsto se grli u Schieleovu izražajnom stilu.'),
  createArtwork('Djevica','The Maiden','Gustav Klimt','1913.','Bečka secesija','secession','Národní galerie, Prag','KlimtDieJungfrau.jpg','Slojeviti uzorci i isprepletene figure stvaraju sanjivu alegoriju ženskog života.','Skupina žena isprepletena u raskošnoj, ornamentalnoj kompoziciji.'),
  createArtwork('Palada Atena','Pallas Athena','Gustav Klimt','1898.','Bečka secesija','secession','Wien Museum, Beč','Klimt_-_Pallas_Athene.jpeg','Klimtova božica spaja antičku temu s dekorativnim zlatom i prkosnim pogledom.','Palada Atena stoji frontalno u zlatnom oklopu.'),
  createArtwork('Portret Wally Neuzil','Portrait of Wally','Egon Schiele','1912.','Bečka secesija','secession','Leopold Museum, Beč','Egon_Schiele_-_Portrait_of_Wally_Neuzil_-_Google_Art_Project.jpg','Intenzivan pogled i nervozna linija daju portretu Schieleovu prepoznatljivu psihološku neposrednost.','Portret Wally Neuzil s naglašenim pogledom i konturama.'),
  createArtwork('Obitelj','The Family','Egon Schiele','1918.','Bečka secesija','secession','Belvedere, Beč','Egon_Schiele_-_Kauerndes_Menschenpaar_(Die_Familie)_-_4277_-_Österreichische_Galerie_Belvedere.jpg','Nedovršena obiteljska skupina nosi intiman i ranjiv ton posljednjeg Schieleova razdoblja.','Schieleova obiteljska skupina sjedi zbijena u tamnom prostoru.'),
  createArtwork('Vodene zmije II','Water Serpents II','Gustav Klimt','1904. – 1907.','Bečka secesija','secession','Privatna zbirka','Klimt_-_Wasserschlangen_II_(Freundinnen)_-_1904.jpeg','Senzualne figure i ornamentalni tokovi boje pokazuju Klimtov spoj simbolizma i dekoracije.','Isprepletene figure u Klimtovoj ornamentalnoj kompoziciji.')
);
