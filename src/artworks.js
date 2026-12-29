export const exhibitions = [
  {
    id: 'impressionism',
    title: 'Impresionizam i nasljednici',
    description: 'Svjetlo, boja i svakodnevni prizori',
  },
  {
    id: 'baroque',
    title: 'Barok',
    description: 'Dramatično svjetlo i intimni portreti',
  },
  {
    id: 'ukiyo-e',
    title: 'Japanska grafika',
    description: 'Drvorezi i prizori plutajućeg svijeta',
  },
  {
    id: 'secession',
    title: 'Bečka secesija',
    description: 'Ornament, simbol i zlatne površine',
  },
]
export const artworks = [
  {
    title: 'Spavaća soba',
    original: 'The Bedroom',
    author: 'Vincent van Gogh',
    year: '1889.',
    style: 'Postimpresionizam',
    exhibition: 'impressionism',
    museum: 'Art Institute of Chicago',
    description:
      'U svojoj poznatoj sobi u Arlesu Van Gogh prikazuje jednostavan interijer izražajnim bojama i neobičnom perspektivom. Naglašeni obrisi, žuti namještaj i plavi zidovi pretvaraju svakodnevni prostor u osobnu sliku mira i čežnje.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Vincent_van_Gogh_-_The_Bedroom_-_Google_Art_Project.jpg?width=1600',
    source:
      'https://commons.wikimedia.org/wiki/File:Vincent_van_Gogh_-_The_Bedroom_-_Google_Art_Project.jpg',
    fallback: './assets/art_horizont.jpg',
    alt: 'Van Goghova soba s drvenim krevetom, stolicama i plavim zidovima.',
    visualDescription:
      'Kompozicija prikazuje sobu iz blago uzdignutog kuta. Drveni krevet u prednjem dijelu, dva stolca, stol, vrata i slike na zidu postavljeni su u jasne, gotovo geometrijske ravnine. Topli žuti i smeđi tonovi namještaja suprotstavljeni su hladnom plavom boji zidova i poda, dok izraziti obrisi i dijagonalne linije stvaraju osobitu prostornu nestabilnost.',
    id: 'impressionism-01',
  },
  {
    title: 'Zvjezdana noć',
    original: 'The Starry Night',
    author: 'Vincent van Gogh',
    year: '1889.',
    style: 'Postimpresionizam',
    exhibition: 'impressionism',
    museum: 'Museum of Modern Art, New York',
    description:
      'Vrtložni potezi kista oblikuju noćno nebo iznad tihog gradića. Snažan kontrast svjetla i tame, ritam linija i prepoznatljivi čempres otkrivaju umjetnikovu osobnu viziju prirode.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg?width=1600',
    source:
      'https://commons.wikimedia.org/wiki/File:Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg',
    fallback: './assets/art_nocni_vrt.jpg',
    alt: 'Van Goghovo vrtložno zvjezdano nebo iznad noćnog krajolika.',
    visualDescription:
      'Tamno plava i ultramarinova noć prekrivaju većinu platna, dok se čvrsti vrtložni potezi oko mjeseca i zvijezda šire u valovima. Tamni čempres na lijevoj strani izrastao je poput plamena i povezuje zemlju s nebom. U dubini se vidi miran gradić sa svijetlim prozorima i bijelom crkvom, smješten ispod brdovitog horizonta.',
    id: 'impressionism-02',
  },
  {
    title: 'Djevojka s bisernom naušnicom',
    original: 'Girl with a Pearl Earring',
    author: 'Johannes Vermeer',
    year: 'oko 1665.',
    style: 'Nizozemski barok',
    exhibition: 'baroque',
    featured: true,
    museum: 'Mauritshuis, Den Haag',
    description:
      'Vermeerov portret prikazuje djevojku uhvaćenu u trenutku okretanja prema promatraču. Tamna pozadina, nježno svjetlo i sjaj naušnice pojačavaju osjećaj neposrednog susreta.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Girl_with_a_Pearl_Earring.jpg?width=1400',
    source: 'https://commons.wikimedia.org/wiki/File:Girl_with_a_Pearl_Earring.jpg',
    fallback: './assets/art_oblici.jpg',
    alt: 'Portret djevojke s plavim turbanom i bisernom naušnicom.',
    visualDescription:
      'Djevojka je prikazana u tričetvrtinskom profilu na neutralnoj tamnoj pozadini. Glavu joj pokrivaju dva sloja tkanine u plavoj i žutoj boji, a svjetlo pada s lijeve strane i nježno oblikuje lice, obraze i usne. Velika biserna naušnica, u gornjem desnom kutu, hvata svjetlo i postaje najjača svjetla točka slike.',
    id: 'baroque-03',
  },
  {
    title: 'Veliki val kod Kanagawe',
    original: 'The Great Wave off Kanagawa',
    author: 'Katsushika Hokusai',
    year: 'oko 1831.',
    style: 'Ukiyo-e',
    exhibition: 'ukiyo-e',
    featured: true,
    museum: 'Razne muzejske zbirke',
    description:
      'Monumentalni val nadvija se nad čamcima dok se planina Fuji pojavljuje u daljini. Hokusai majstorski povezuje dinamične linije, ograničenu paletu i dramski odnos čovjeka i prirode.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/The_Great_Wave_off_Kanagawa.jpg?width=1600',
    source: 'https://commons.wikimedia.org/wiki/File:The_Great_Wave_off_Kanagawa.jpg',
    fallback: './assets/art_horizont.jpg',
    alt: 'Japanski drvorez velikog plavog vala s čamcima i planinom Fuji.',
    visualDescription:
      'Velika zavojita masa morskih voda u sredini i gornjem dijelu djela okružuje tri nisko položena ribarska čamca. Vrhunac valova razlijeva se u bijele kapljice, dok se planina Fuji pojavljuje kao mali, miran trokut usred vodene i nebeske praznine. Tamne nijanse tamnoplavog kontrastiraju s blijedim nebom i naglašavaju siloviti ritam vode.',
    id: 'ukiyo-e-04',
  },
  {
    title: 'Poljubac',
    original: 'The Kiss',
    author: 'Gustav Klimt',
    year: '1907. - 1908.',
    style: 'Bečka secesija',
    exhibition: 'secession',
    featured: true,
    museum: 'Belvedere, Beč',
    description:
      'Par u zagrljaju uronjen je u bogatu ornamentiku zlatnih i geometrijskih površina. Klimt spaja ljudsku bliskost s gotovo apstraktnim uzorcima, stvarajući ikonu bečke secesije.',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/4/40/The_Kiss_-_Gustav_Klimt_-_Google_Cultural_Institute.jpg',
    source:
      'https://commons.wikimedia.org/wiki/File:The_Kiss_-_Gustav_Klimt_-_Google_Cultural_Institute.jpg',
    fallback: './assets/art_oblici.jpg',
    alt: 'Klimtov zlatni prikaz dvoje ljudi u zagrljaju.',
    visualDescription:
      'Na cvjetnom i zlatnom polju stoje dva usko povezana lika, muški u lijevom i ženski u desnom dijelu kompozicije. Muško odijelo ispunjeno je crnim i sivim pravokutnicima, dok ženska odjeća nosi krugove i cvjetne motive u toplim i svijetlim bojama. Usred guste ornamentike lice, ruke i zagrljaj ostaju najljudskiji dijelovi scene.',
    id: 'secession-05',
  },
  {
    title: 'Nedjeljno poslijepodne na otoku La Grande Jatte',
    original: 'A Sunday Afternoon on the Island of La Grande Jatte',
    author: 'Georges Seurat',
    year: '1884. - 1886.',
    style: 'Neoimpresionizam',
    exhibition: 'impressionism',
    museum: 'Art Institute of Chicago',
    description:
      'Seurat gradi prizor pariškog parka pomoću tisuća sitnih točaka boje. Metoda pointilizma omogućuje da se tonovi optički stapaju u oku promatrača, dok figure tvore gotovo geometrijski ritam.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/A_Sunday_on_La_Grande_Jatte,_Georges_Seurat,_1884.jpg?width=1600',
    source:
      'https://commons.wikimedia.org/wiki/File:A_Sunday_on_La_Grande_Jatte,_Georges_Seurat,_1884.jpg',
    fallback: './assets/art_nocni_vrt.jpg',
    alt: 'Seuratov prizor ljudi koji se odmaraju u parku kraj rijeke.',
    visualDescription:
      'Široko parkovno polje ispunjeno je mirnim figurama raspoređenima po cijeloj slici. Suncobrani, sjene i obala stvaraju ponavljajući ritam, dok se brodovi i udaljeni pariški krajolik vide preko rijeke. Precizni obrisi i sitne mrlje boje daju prizoru gotovo geometrijski red, a razlike u veličini figura vode pogled od prednjeg plana prema daljini.',
    id: 'impressionism-06',
  },
  {
    title: 'Impresija, izlazak sunca',
    original: 'Impression, Sunrise',
    author: 'Claude Monet',
    year: '1872.',
    style: 'Impresionizam',
    exhibition: 'impressionism',
    museum: 'Musée Marmottan Monet',
    description:
      'Maglovita luka i narančasto sunce daju ime pokretu koji je promijenio prikaz svjetla.',
    alt: 'Monetova impresionistička luka u jutarnjoj izmaglici s narančastim suncem.',
    featured: true,
    fallback: './assets/art_nocni_vrt.jpg',
    visualDescription:
      'Narančasto sunce lebdi nad vodom, a njegova kratka svjetlosna staza probija se kroz hladnu plavu i sivu izmaglicu. U luci se naziru jarboli i dimnjaci, ali konture ostaju namjerno mekane. Nekoliko odlučnih poteza kista čini odraz sunca središtem kompozicije i bilježi dojam prolaznog jutarnjeg svjetla.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Monet_-_Impression%2C_Sunrise.jpg?width=1600',
    source: 'https://commons.wikimedia.org/wiki/File:Monet_-_Impression%2C_Sunrise.jpg',
    id: 'impressionism-07',
  },
  {
    title: 'Lokvanji',
    original: 'Water Lilies',
    author: 'Claude Monet',
    year: '1906.',
    style: 'Impresionizam',
    exhibition: 'impressionism',
    museum: 'Musée de l’Orangerie, Pariz',
    description: 'Monet pretvara vrtno jezerce u površinu boje, odraza i promjenjivog svjetla.',
    alt: 'Monetovo jezerce s lokvanjima i odrazima oblaka.',
    featured: false,
    fallback: './assets/art_nocni_vrt.jpg',
    visualDescription:
      'Površina jezerca ispunjava kadar gotovo bez vidljivog horizonta. Lokvanji plutaju među odrazima neba i drveća, pa se granica između vode i okolnog vrta gubi u mrljama zelene, plave, ljubičaste i ružičaste boje. Pogled se kreće između svijetlih cvjetova i tamnijih odraza, kao da promatrač stoji neposredno uz vodu.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Reflections_of_Clouds_on_the_Water-Lily_Pond.jpg?width=1600',
    source:
      'https://commons.wikimedia.org/wiki/File:Reflections_of_Clouds_on_the_Water-Lily_Pond.jpg',
    id: 'impressionism-08',
  },
  {
    title: 'Šivanje jedra',
    original: 'Sewing the Sail',
    author: 'Joaquín Sorolla',
    year: '1896.',
    style: 'Impresionizam',
    exhibition: 'impressionism',
    museum: 'Museo d’Arte Moderna di Ca’ Pesaro, Venecija',
    description:
      'Sorolla prikazuje naporan rad ribara i šivanje jedra u žaru mediteranskog sunčanog svjetla.',
    alt: 'Sorollina skupina ribara šije veliko jedro na obali uz more.',
    featured: false,
    fallback: './assets/art_nocni_vrt.jpg',
    visualDescription:
      'Skupina ribara i žena šije golemo jedro na obali. Bijela tkanina i morske plavo-zelenkaste plohe stapaju se u jarkim sunčevim tonovima, dok se skupne figure i ruke povezuju u čvrstu kompoziciju. Sorolla mediteransko svjetlo i svakodnevni rad pretvara u živ, neposredan prizor.',
    image:
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/(Venice)_Sewing_the_Sail_by_Joaquin_Sorolla_y_Bastida_-_Museo_d'arte_moderna.jpg?width=1600",
    source:
      "https://commons.wikimedia.org/wiki/File:(Venice)_Sewing_the_Sail_by_Joaquin_Sorolla_y_Bastida_-_Museo_d'arte_moderna.jpg",
    id: 'impressionism-09',
  },
  {
    title: 'Šetnja uz more',
    original: 'Strolling along the Seashore',
    author: 'Joaquín Sorolla',
    year: '1909.',
    style: 'Impresionizam',
    exhibition: 'impressionism',
    museum: 'Museo Sorolla, Madrid',
    description:
      'Par žena u elegantnim haljinama šeta mokrom obalom u prozračnom, sunčanom prizoru.',
    alt: 'Sorollin prikaz dvije žene u bijelim haljinama na obali mora.',
    featured: false,
    fallback: './assets/art_nocni_vrt.jpg',
    visualDescription:
      'Žene u elegantnim bijelim i svijetlim haljinama kreću se uz morsku obalu, držeći se za ruke u sunčanoj vizuri. Noge i rubovi odjeće djelomično se reflektiraju u mokrom pijesku, dok srebrnasto-more i plavo nebo stvaraju proziran kontrast. Izrazite mrlje svjetla i sjene naglašavaju toplinu i živahnost prizora.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Joaqu%C3%ADn_Sorolla_y_Bastida_-_Strolling_along_the_Seashore_-_Google_Art_Project.jpg?width=1600',
    source:
      'https://commons.wikimedia.org/wiki/File:Joaqu%C3%ADn_Sorolla_y_Bastida_-_Strolling_along_the_Seashore_-_Google_Art_Project.jpg',
    id: 'impressionism-10',
  },
  {
    title: 'Ručak veslača',
    original: 'Luncheon of the Boating Party',
    author: 'Pierre-Auguste Renoir',
    year: '1880. - 1881.',
    style: 'Impresionizam',
    exhibition: 'impressionism',
    museum: 'The Phillips Collection, Washington',
    description: 'Društvo uz rijeku prikazano je opuštenim potezima i živom igrom dnevnog svjetla.',
    alt: 'Renoir prikazuje društvo okupljeno na ručku uz rijeku.',
    featured: false,
    fallback: './assets/art_nocni_vrt.jpg',
    visualDescription:
      'Likovi su okupljeni oko stola na otvorenoj verandi uz rijeku. U prvom planu žena u svijetloj haljini gleda prema promatraču, dok se razgovori i odmori drugih gostiju nastavljaju oko nje. Stol s voćem i bocama te prugasta tenda daju kompoziciji svakodnevnu prisutnost, a slobodni potezi boje čine svjetlo i tkanine živima.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Pierre-Auguste_Renoir_-_Luncheon_of_the_Boating_Party_-_Google_Art_Project.jpg?width=1600',
    source:
      'https://commons.wikimedia.org/wiki/File:Pierre-Auguste_Renoir_-_Luncheon_of_the_Boating_Party_-_Google_Art_Project.jpg',
    id: 'impressionism-11',
  },
  {
    title: 'Ples u Moulin de la Galette',
    original: 'Bal du moulin de la Galette',
    author: 'Pierre-Auguste Renoir',
    year: '1876.',
    style: 'Impresionizam',
    exhibition: 'impressionism',
    museum: 'Musée d’Orsay, Pariz',
    description:
      'Treperavo svjetlo prolazi kroz krošnje i pleše preko pariškog okupljanja na otvorenom.',
    alt: 'Renoir: ples i društvo u pariškom vrtu Moulin de la Galette.',
    featured: false,
    fallback: './assets/art_nocni_vrt.jpg',
    visualDescription:
      'Pariški vrt vrvi od parova koji plešu i skupina koje razgovaraju za stolovima. Svjetlosne mrlje filtrirane kroz krošnje padaju po odjeći i licima, stvarajući dojam pokreta i treperenja. Udaljeni plesači stapaju se u šarenu masu, dok su osobe u prvom planu jasnije izdvojene i stvaraju osjećaj da promatrač sjedi među gostima.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Renoir%2C_Pierre-Auguste_-_Dance_at_Le_Moulin_de_la_Galette%2C_1876.jpg?width=1600',
    source:
      'https://commons.wikimedia.org/wiki/File:Renoir%2C_Pierre-Auguste_-_Dance_at_Le_Moulin_de_la_Galette%2C_1876.jpg',
    id: 'impressionism-12',
  },
  {
    title: 'Kartaši',
    original: 'The Card Players',
    author: 'Paul Cézanne',
    year: '1890. - 1895.',
    style: 'Postimpresionizam',
    exhibition: 'impressionism',
    museum: 'Musée d’Orsay, Pariz',
    description:
      'Cézanne svodi miran prizor kartaša na uravnotežene oblike i pažljivo građenu boju.',
    alt: 'Cézanneovi kartaši sjede za stolom u tihom interijeru.',
    featured: false,
    fallback: './assets/art_nocni_vrt.jpg',
    visualDescription:
      'Dvojica muškaraca sjede jedan nasuprot drugome za malim stolom i usredotočeni su na karte. Stol, boce i nagnuta tijela tvore čvrste geometrijske oblike, a gotovo zrcalni raspored igrača održava ravnotežu slike. Prigušene zemljane boje i mirna pozadina usmjeravaju pažnju na ruke i karte, gdje se odvija tiha napetost partije.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Les_Joueurs_de_cartes%2C_par_Paul_C%C3%A9zanne.jpg?width=1600',
    source:
      'https://commons.wikimedia.org/wiki/File:Les_Joueurs_de_cartes%2C_par_Paul_C%C3%A9zanne.jpg',
    id: 'impressionism-13',
  },
  {
    title: 'Kolijevka',
    original: 'The Cradle',
    author: 'Berthe Morisot',
    year: '1872.',
    style: 'Impresionizam',
    exhibition: 'impressionism',
    museum: 'Musée d’Orsay, Pariz',
    description:
      'Morisot nježnim velom i laganim potezima bilježi intiman trenutak majke uz kolijevku.',
    alt: 'Majka promatra usnulo dijete kroz prozračnu zavjesu kolijevke.',
    featured: false,
    fallback: './assets/art_nocni_vrt.jpg',
    visualDescription:
      'Mlada žena sjedi uz kolijevku i promatra dijete kroz prozirnu mrežastu zavjesu. Njezina ruka lagano dodiruje tkaninu, koja poput vela dijeli lice majke od usnulog djeteta, ali ih istodobno povezuje. Bijele, ružičaste i nježno plave nijanse te lagani potezi kista čine sobu tihom i intimnom.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Berthe_Morisot_008.jpg?width=1600',
    source: 'https://commons.wikimedia.org/wiki/File:Berthe_Morisot_008.jpg',
    id: 'impressionism-14',
  },
  {
    title: 'Bar u Folies-Bergère',
    original: 'A Bar at the Folies-Bergère',
    author: 'Édouard Manet',
    year: '1882.',
    style: 'Impresionizam i suvremenici',
    exhibition: 'impressionism',
    museum: 'Courtauld Gallery, London',
    description:
      'Manetov zrcalni odraz pretvara pariški bar u zagonetku pogleda i modernog gradskog života.',
    alt: 'Konobarica stoji ispred zrcala u pariškom baru.',
    featured: false,
    fallback: './assets/art_nocni_vrt.jpg',
    visualDescription:
      'Konobarica stoji iza mramornog pulta prekrivenog bocama, voćem i čašama, dok se iza nje proteže veliko zrcalo. U odrazu se vidi mnoštvo posjetitelja i prizor razgovora s muškarcem, ali kut odraza ne podudara se sasvim s položajem figure. Ta nesigurnost uvlači promatrača u pitanje tko gleda koga i kako se gradski život doživljava iznutra.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/%22Un_Bar_aux_Folies-Berg%C3%A8re%22_by_%C3%89douard_Manet_(1882).jpg?width=1600',
    source:
      'https://commons.wikimedia.org/wiki/File:%22Un_Bar_aux_Folies-Berg%C3%A8re%22_by_%C3%89douard_Manet_(1882).jpg',
    id: 'impressionism-15',
  },
  {
    title: 'Noćna straža',
    original: 'The Night Watch',
    author: 'Rembrandt van Rijn',
    year: '1642.',
    style: 'Nizozemski barok',
    exhibition: 'baroque',
    museum: 'Rijksmuseum, Amsterdam',
    description:
      'Rembrandt oživljava gradsku stražu snažnim svjetlom, pokretom i složenom kompozicijom.',
    alt: 'Rembrandtova milicija okuplja se u dramatično osvijetljenom prizoru.',
    featured: false,
    fallback: './assets/art_oblici.jpg',
    visualDescription:
      'Skupina pripadnika gradske straže izlazi iz tamnog prostora prema svjetlu. Kapetan u crnom i njegov poručnik u žutoj odjeći zauzimaju središte, dok se oko njih likovi pripremaju, razgovaraju i nose oružje. Dijagonalni pokreti, zastava i koplja razbijaju statičnost grupnog portreta, a svjetlo izdvaja važne figure iz mnoštva.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/La_ronda_de_noche%2C_por_Rembrandt_van_Rijn.jpg?width=1600',
    source:
      'https://commons.wikimedia.org/wiki/File:La_ronda_de_noche%2C_por_Rembrandt_van_Rijn.jpg',
    id: 'baroque-16',
  },
  {
    title: 'Mljekarica',
    original: 'The Milkmaid',
    author: 'Johannes Vermeer',
    year: 'oko 1660.',
    style: 'Nizozemski barok',
    exhibition: 'baroque',
    museum: 'Rijksmuseum, Amsterdam',
    description:
      'Običan kuhinjski zadatak postaje meditacija o svjetlu, tišini i svakodnevnom radu.',
    alt: 'Vermeerova žena pažljivo ulijeva mlijeko u kuhinji.',
    featured: false,
    fallback: './assets/art_oblici.jpg',
    visualDescription:
      'Žena stoji uz stol i pažljivo ulijeva mlijeko iz vrča u posudu. Svjetlo kroz prozor s lijeve strane obasjava njezino lice, ruke, kruh i grubu tkaninu, dok ostatak prostorije ostaje smiren i prigušen. Tihi kuhinjski kutak i usredotočenost na jednostavan svakodnevni zadatak daju slici monumentalnu mirnoću.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Johannes_Vermeer_-_Het_melkmeisje_-_Google_Art_Project.png?width=1600',
    source:
      'https://commons.wikimedia.org/wiki/File:Johannes_Vermeer_-_Het_melkmeisje_-_Google_Art_Project.png',
    id: 'baroque-17',
  },
  {
    title: 'Sat anatomije dr. Tulpa',
    original: 'The Anatomy Lesson of Dr. Nicolaes Tulp',
    author: 'Rembrandt van Rijn',
    year: '1632.',
    style: 'Nizozemski barok',
    exhibition: 'baroque',
    museum: 'Mauritshuis, Den Haag',
    description:
      'Rembrandt grupni portret gradi kao napetu demonstraciju znanja, pogleda i osvijetljenih lica.',
    alt: 'Anatomska demonstracija dr. Tulpa pred skupinom učenika.',
    featured: false,
    fallback: './assets/art_oblici.jpg',
    visualDescription:
      'Dr. Tulp demonstrira mišiće podlaktice pokojnika, a okupljeni učenici prate radnju različitim izrazima i pogledima. Svijetlo tijelo u središtu kontrastira s tamnom odjećom i pozadinom, dok otvorena knjiga povezuje prizor s proučavanjem anatomije. Raspored glava i ruku usmjerava pažnju prema demonstraciji bez gubitka individualnosti portretiranih.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Rembrandt_-_The_Anatomy_Lesson_of_Dr_Nicolaes_Tulp.jpg?width=1600',
    source:
      'https://commons.wikimedia.org/wiki/File:Rembrandt_-_The_Anatomy_Lesson_of_Dr_Nicolaes_Tulp.jpg',
    id: 'baroque-18',
  },
  {
    title: 'Povratak izgubljenog sina',
    original: 'The Return of the Prodigal Son',
    author: 'Rembrandt van Rijn',
    year: 'oko 1668.',
    style: 'Nizozemski barok',
    exhibition: 'baroque',
    museum: 'Državni muzej Ermitaž, Sankt-Peterburg',
    description: 'Očeve ruke i sinov povratak nose tihu priču o oprostu i pomirenju.',
    alt: 'Otac grli sina koji se vratio kući.',
    featured: false,
    fallback: './assets/art_oblici.jpg',
    visualDescription:
      'Na tamnoj pozadini stariji otac kleči pred sinom koji se vratio, oslonjen na koljena i okrenut leđima promatraču. Očeve ruke nježno počivaju na sinovim ramenima, dok ostali likovi u sjeni šutke svjedoče susretu. Topli odsjaj naglašava dodir i iznošenu odjeću, pretvarajući biblijsku priču u blizak ljudski trenutak.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Rembrandt_Harmensz_van_Rijn_-_Return_of_the_Prodigal_Son_-_Google_Art_Project.jpg?width=1600',
    source:
      'https://commons.wikimedia.org/wiki/File:Rembrandt_Harmensz_van_Rijn_-_Return_of_the_Prodigal_Son_-_Google_Art_Project.jpg',
    id: 'baroque-19',
  },
  {
    title: 'Las Meninas',
    original: 'Las Meninas',
    author: 'Diego Velázquez',
    year: '1656.',
    style: 'Španjolski barok',
    exhibition: 'baroque',
    museum: 'Museo del Prado, Madrid',
    description: 'Velázquez poigrava se pogledom i položajem promatrača u složenom prizoru dvora.',
    alt: 'Infanta Margarita i dvorske dame poziraju u slikarevu ateljeu.',
    featured: false,
    fallback: './assets/art_oblici.jpg',
    visualDescription:
      'Infanta Margarita stoji u središtu okružena dvorskim damama, pratiteljima i psom, dok Velázquez slika veliko platno s lijeve strane. U zrcalu na stražnjem zidu odražavaju se kralj i kraljica, a otvorena vrata u dubini uvode dodatni izvor svjetla. Pogledi likova izlaze iz slike prema promatraču i čine ga dijelom dvorskog prizora.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Las_Meninas%2C_by_Diego_Vel%C3%A1zquez%2C_from_Prado_in_Google_Earth.jpg?width=1600',
    source:
      'https://commons.wikimedia.org/wiki/File:Las_Meninas%2C_by_Diego_Vel%C3%A1zquez%2C_from_Prado_in_Google_Earth.jpg',
    id: 'baroque-20',
  },
  {
    title: 'Podizanje križa',
    original: 'The Elevation of the Cross',
    author: 'Peter Paul Rubens',
    year: '1610. - 1611.',
    style: 'Flamanski barok',
    exhibition: 'baroque',
    museum: 'Katedrala Naše Gospe, Antwerpen',
    description: 'Snažni dijagonali i napor tijela stvaraju monumentalnu baroknu dramu.',
    alt: 'Rubensov monumentalni prizor podizanja križa.',
    featured: false,
    fallback: './assets/art_oblici.jpg',
    visualDescription:
      'Nekoliko snažno napetih figura podiže križ s Kristom po oštroj dijagonali preko platna. Njihovi mišići, raširene noge i zategnuta odjeća naglašavaju težinu zadatka, dok druga skupina likova promatra događaj sa strane. Dramatični kontrasti svjetla, sjene i pokreta stvaraju monumentalnu scenu koja gotovo izlazi prema gledatelju.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Peter_Paul_Rubens_-_Raising_of_the_Cross_(Antwerp_Cathedral).JPG?width=1600',
    source:
      'https://commons.wikimedia.org/wiki/File:Peter_Paul_Rubens_-_Raising_of_the_Cross_(Antwerp_Cathedral).JPG',
    id: 'baroque-21',
  },
  {
    title: 'Bacchus',
    original: 'Bacchus',
    author: 'Caravaggio',
    year: 'oko 1596.',
    style: 'Talijanski barok',
    exhibition: 'baroque',
    museum: 'Galerija Uffizi, Firenca',
    description:
      'Caravaggio spaja antički mit s neposrednim realizmom i bogatim voćnim mrtvim prirodom.',
    alt: 'Mladi Bacchus nudi čašu vina uz zdjelu voća.',
    featured: false,
    fallback: './assets/art_oblici.jpg',
    visualDescription:
      'Mladi Bacchus sjedi pred tamnom pozadinom i pruža čašu vina prema promatraču. Na stolu ispred njega nalazi se košara s voćem, čije zrele boje i sitni tragovi propadanja djeluju gotovo opipljivo. Bijela tkanina, vinova loza u kosi i blago okretanje tijela spajaju antički mit s neposrednim portretom.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Bacchus_by_Caravaggio_1.jpg?width=1600',
    source: 'https://commons.wikimedia.org/wiki/File:Bacchus_by_Caravaggio_1.jpg',
    id: 'baroque-22',
  },
  {
    title: 'Judita i Holofern',
    original: 'Judith Beheading Holofernes',
    author: 'Caravaggio',
    year: 'oko 1599.',
    style: 'Talijanski barok',
    exhibition: 'baroque',
    museum: 'Galleria Nazionale d’Arte Antica, Rim',
    description: 'Oštar snop svjetla i blizina likova pojačavaju napetost biblijskog prizora.',
    alt: 'Judita i sluškinja u dramatično osvijetljenom biblijskom prizoru.',
    featured: false,
    fallback: './assets/art_oblici.jpg',
    visualDescription:
      'Judita se naginje prema Holofernu i odlučno ga odmiče dok obavlja dramatični čin, a starija sluškinja stoji uz nju i promatra. Tamna pozadina gotovo uklanja okolni prostor pa se pažnja zadržava na licima, rukama i bijeloj tkanini. Oštar snop svjetla pojačava kontrast između Juditine sabranosti, Holofernova pokreta i svjedokinje.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Caravaggio_-_Giuditta_e_Oloferne_(ca._1599).jpg?width=1600',
    source:
      'https://commons.wikimedia.org/wiki/File:Caravaggio_-_Giuditta_e_Oloferne_(ca._1599).jpg',
    id: 'baroque-23',
  },
  {
    title: 'Umijeće slikanja',
    original: 'The Art of Painting',
    author: 'Johannes Vermeer',
    year: 'oko 1666.',
    style: 'Nizozemski barok',
    exhibition: 'baroque',
    museum: 'Kunsthistorisches Museum, Beč',
    description: 'Slikar i model postaju promišljanje o umjetnosti, pamćenju i činu stvaranja.',
    alt: 'Slikar radi na platnu dok model pozira s vijencem.',
    featured: false,
    fallback: './assets/art_oblici.jpg',
    visualDescription:
      'Slikar, okrenut leđima, radi pred platnom, a model u kostimu s vijencem pozira u osvijetljenom ateljeu. Teška zavjesa u lijevom dijelu djeluje poput kazališnog zastora i otvara pogled na prizor. Karta na zidu, luster i mramorni pod vode oko po sobi, dok leđa slikara skrivaju njegovo lice i naglašavaju patnju procesa stvaranja.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Jan_Vermeer_-_The_Art_of_Painting_-_Google_Art_Project.jpg?width=1600',
    source:
      'https://commons.wikimedia.org/wiki/File:Jan_Vermeer_-_The_Art_of_Painting_-_Google_Art_Project.jpg',
    id: 'baroque-24',
  },
  {
    title: 'Južni vjetar, vedro jutro',
    original: 'Fine Wind, Clear Morning',
    author: 'Katsushika Hokusai',
    year: 'oko 1831.',
    style: 'Ukiyo-e',
    exhibition: 'ukiyo-e',
    museum: 'The Metropolitan Museum of Art, New York',
    description:
      'Crveni Fuji izranja iz jutarnje izmaglice u jednoj od najpoznatijih Hokusajevih grafika.',
    alt: 'Crvena planina Fuji pod vedrim jutarnjim nebom.',
    featured: false,
    fallback: './assets/art_horizont.jpg',
    visualDescription:
      'Planina Fuji zauzima središte prizora svojim jednostavnim, širokim obrisom. Crvenkaste padine i bijeli vrh izdvajaju se pred vedrim plavim nebom, a sitni oblaci pri dnu sugeriraju da se pogled nalazi iznad doline. Ograničena paleta i snažna silueta pretvaraju planinu u miran, gotovo samostalan simbol prirode.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/%E3%80%8C%E5%AF%8C%E5%B6%BD%E4%B8%89%E5%8D%81%E5%85%AD%E6%99%AF_%E5%87%B1%E9%A2%A8%E5%BF%AB%E6%99%B4%E3%80%8D-South_Wind%2C_Clear_Sky_(Gaif%C5%AB_kaisei)%2C_also_known_as_Red_Fuji%2C_from_the_series_Thirty-six_Views_of_Mount_Fuji_(Fugaku_sanj%C5%ABrokkei)_MET_DP141062.jpg?width=1600',
    source:
      'https://commons.wikimedia.org/wiki/File:%E3%80%8C%E5%AF%8C%E5%B6%BD%E4%B8%89%E5%8D%81%E5%85%AD%E6%99%AF_%E5%87%B1%E9%A2%A8%E5%BF%AB%E6%99%B4%E3%80%8D-South_Wind%2C_Clear_Sky_(Gaif%C5%AB_kaisei)%2C_also_known_as_Red_Fuji%2C_from_the_series_Thirty-six_Views_of_Mount_Fuji_(Fugaku_sanj%C5%ABrokkei)_MET_DP141062.jpg',
    id: 'ukiyo-e-25',
  },
  {
    title: 'Vrt šljiva u Kameidu',
    original: 'Plum Garden at Kameido',
    author: 'Utagawa Hiroshige',
    year: '1857.',
    style: 'Ukiyo-e',
    exhibition: 'ukiyo-e',
    museum: 'Brooklyn Museum, New York',
    description:
      'Hiroshige koristi snažan kadar i ritam grana kako bi običan vrt pretvorio u prizor za pamćenje.',
    alt: 'Šljiva u cvatu u vrtu Kameido, viđena kroz dramatičan kadar.',
    featured: false,
    fallback: './assets/art_horizont.jpg',
    visualDescription:
      'Deblo stare šljive zauzima prednji plan i presijeca kadar, dok se cvjetne grane šire prema manjem vrtu i posjetiteljima u daljini. Takav neuobičajeno blizak pogled stvara osjećaj da se promatrač nalazi ispod stabla. Crvenkasta kora, bijeli cvjetovi i sitne figure daju dubinu prizoru bez klasičnog perspektivnog središta.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/De_pruimenboomgaard_te_Kameido-Rijksmuseum_RP-P-1956-743.jpeg?width=1600',
    source:
      'https://commons.wikimedia.org/wiki/File:De_pruimenboomgaard_te_Kameido-Rijksmuseum_RP-P-1956-743.jpeg',
    id: 'ukiyo-e-26',
  },
  {
    title: 'Čarobnica Takiyasha i kostur',
    original: 'Takiyasha the Witch and the Skeleton Spectre',
    author: 'Utagawa Kuniyoshi',
    year: 'oko 1844.',
    style: 'Ukiyo-e',
    exhibition: 'ukiyo-e',
    museum: 'Victoria and Albert Museum, London',
    description:
      'Kuniyoshi spaja legendarni duh, čarobnicu i golemi kostur u teatralnoj triptih-kompoziciji.',
    alt: 'Čarobnica Takiyasha priziva golemi kostur u tamnoj dvorani.',
    featured: false,
    fallback: './assets/art_horizont.jpg',
    visualDescription:
      'Golemi kostur ispunjava središte triptiha i nadvija se nad manjim ljudskim figurama u dvorani. Čarobnica Takiyasha pojavljuje se s lijeve strane uz svitak, dok se njezin protivnik nalazi nasuprot kosturu. Crne plohe, svijetle kosti i precizne konture daju legendarnom događaju izgled kazališne scene pune napetosti.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Takiyasha_the_Witch_and_the_Skeleton_Spectre%2C_by_Utagawa_Kuniyoshi.jpg?width=1600',
    source:
      'https://commons.wikimedia.org/wiki/File:Takiyasha_the_Witch_and_the_Skeleton_Spectre%2C_by_Utagawa_Kuniyoshi.jpg',
    id: 'ukiyo-e-27',
  },
  {
    title: 'Kajikazawa u provinciji Kai',
    original: 'Kajikazawa in Kai Province',
    author: 'Katsushika Hokusai',
    year: 'oko 1831.',
    style: 'Ukiyo-e',
    exhibition: 'ukiyo-e',
    museum: 'The Metropolitan Museum of Art, New York',
    description:
      'Ribar i stijene ponavljaju trokutasti oblik planine u precizno komponiranom krajoliku.',
    alt: 'Ribar na stijeni iznad rijeke u provinciji Kai.',
    featured: false,
    fallback: './assets/art_horizont.jpg',
    visualDescription:
      'Ribar stoji na stjenovitoj obali iznad rijeke i baca mrežu u vodu. Uže, stijena i odraz u rijeci ponavljaju trokutaste oblike koji upućuju na udaljenu planinu Fuji. Snažna linija horizonta i hladni plavi tonovi vode povezuju čovjekov rad s velikim krajolikom.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Kajikazawa_in_Kai_Province_(Koshu_Kajikazawa).jpg?width=1600',
    source:
      'https://commons.wikimedia.org/wiki/File:Kajikazawa_in_Kai_Province_(Koshu_Kajikazawa).jpg',
    id: 'ukiyo-e-28',
  },
  {
    title: 'Tri ljepotice današnjice',
    original: 'Three Beauties of the Present Day',
    author: 'Kitagawa Utamaro',
    year: 'oko 1793.',
    style: 'Ukiyo-e',
    exhibition: 'ukiyo-e',
    museum: 'Museum of Fine Arts, Boston',
    description:
      'Utamaro prikazuje tri suvremene ljepotice s profinjenim linijama i pažljivo oblikovanim uzorcima.',
    alt: 'Tri žene u elegantnim kimonima prikazane u japanskoj grafici.',
    featured: false,
    fallback: './assets/art_horizont.jpg',
    visualDescription:
      'Tri žene prikazane su od ramena naviše, blizu jedna drugoj, a njihovi pogledi i držanje razlikuju se tek u suptilnim detaljima. Frizure, ukosnice i uzorci kimona pažljivo su razrađeni finom linijom i ograničenim bojama. Portret ne prikazuje idealizirani mitološki prizor, nego elegantne suvremenice Edo razdoblja.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Utamaro_(1793)_Three_Beauties_of_the_Present_Time%2C_MFAB_21.6382.jpg?width=1600',
    source:
      'https://commons.wikimedia.org/wiki/File:Utamaro_(1793)_Three_Beauties_of_the_Present_Time%2C_MFAB_21.6382.jpg',
    id: 'ukiyo-e-29',
  },
  {
    title: 'Iznenadni pljusak nad mostom Ōhashi',
    original: 'Sudden Shower over Shin-Ōhashi Bridge and Atake',
    author: 'Utagawa Hiroshige',
    year: '1857.',
    style: 'Ukiyo-e',
    exhibition: 'ukiyo-e',
    museum: 'Brooklyn Museum, New York',
    description:
      'Kose kišne linije sijeku most i rijeku, hvatajući prolazni trenutak gradskog života.',
    alt: 'Putnici prelaze most Ōhashi kroz iznenadni ljetni pljusak.',
    featured: false,
    fallback: './assets/art_horizont.jpg',
    visualDescription:
      'Putnici prelaze dugačak drveni most dok ih iznenadna kiša zahvaća s obje strane rijeke. Kose crne linije pljuska presijecaju kadar, a male figure naginju se pod vjetrom i ubrzavaju korak. Most vodi pogled prema naselju u daljini, dok mirna voda ispod njega kontrastira s hitnošću ljudi.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Utagawa_Hiroshige_-_Evening_Shower_at_Atake_and_the_Great_Bridge.jpg?width=1600',
    source:
      'https://commons.wikimedia.org/wiki/File:Utagawa_Hiroshige_-_Evening_Shower_at_Atake_and_the_Great_Bridge.jpg',
    id: 'ukiyo-e-30',
  },
  {
    title: 'Veliki Daruma',
    original: 'Great Daruma',
    author: 'Katsushika Hokusai',
    year: '1817.',
    style: 'Slikarstvo Edo razdoblja',
    exhibition: 'ukiyo-e',
    museum: 'Shōkoku-ji, Kyoto',
    description:
      'Monumentalni portret redovnika Darume pokazuje Hokusajevu virtuoznost izvan drvoreza.',
    alt: 'Monumentalni prikaz budističkog redovnika Darume.',
    featured: false,
    fallback: './assets/art_horizont.jpg',
    visualDescription:
      'Veliki prikaz Darume, budističkog redovnika povezanog sa zen-tradicijom, gradi se iz nekoliko širokih, odlučnih poteza. Jednostavnost oblika i snažna silueta daju slici monumentalnost, premda nema složene pozadine ni mnoštva detalja. Bijeli prostor oko lika dodatno ističe gestu kista i koncentriranu prisutnost figure.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Hokusai_Daruma_1817.jpg?width=1600',
    source: 'https://commons.wikimedia.org/wiki/File:Hokusai_Daruma_1817.jpg',
    id: 'ukiyo-e-31',
  },
  {
    title: 'Kitolov uz otoke Gotō',
    original: 'Whaling off the Coast of the Gotō Islands',
    author: 'Katsushika Hokusai',
    year: 'oko 1833.',
    style: 'Ukiyo-e',
    exhibition: 'ukiyo-e',
    museum: 'The Metropolitan Museum of Art, New York',
    description: 'Hokusai pretvara kitolov u dinamičan morski pejzaž iz serije Oceans of Wisdom.',
    alt: 'Kitolovci okružuju kita uz obalu japanskih otoka Gotō.',
    featured: false,
    fallback: './assets/art_horizont.jpg',
    visualDescription:
      'Čamci s kitolovcima raspoređeni su oko golemog kita u uzburkanom morskom prizoru. Lukovi vesala, užad i valovi ponavljaju zakrivljene linije koje povezuju ljude, plijen i more. Male ljudske figure nasuprot velikoj životinji i valovima pokazuju razmjere pothvata, a bogati detalji pozivaju na praćenje svake posade.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Whaling_off_the_Coast_of_the_Goto_Islands.jpg?width=1600',
    source: 'https://commons.wikimedia.org/wiki/File:Whaling_off_the_Coast_of_the_Goto_Islands.jpg',
    id: 'ukiyo-e-32',
  },
  {
    title: 'Hokusai Manga: kupači',
    original: 'Hokusai Manga: Bathing People',
    author: 'Katsushika Hokusai',
    year: '1814.',
    style: 'Ukiyo-e',
    exhibition: 'ukiyo-e',
    museum: 'National Diet Library, Tokyo',
    description:
      'Brzi crteži kupača otkrivaju humor i neposrednost Hokusajeve tiskane zbirke skica.',
    alt: 'Skupina kupača prikazana živim crtežom iz Hokusai Mange.',
    featured: false,
    fallback: './assets/art_horizont.jpg',
    visualDescription:
      'Skupina kupača prikazana je brzim, ekonomičnim linijama koje hvataju različite položaje tijela i svakodnevne pokrete. Figure se okreću, saginju i međusobno reagiraju bez ceremonijalne ukočenosti, kao da je riječ o nizu spontanih opažanja. Crtež pokazuje kako nekoliko preciznih kontura može prenijeti pokret i humor.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Hokusai-MangaBathingPeople.jpg?width=1600',
    source: 'https://commons.wikimedia.org/wiki/File:Hokusai-MangaBathingPeople.jpg',
    id: 'ukiyo-e-33',
  },
  {
    title: 'Portret Adele Bloch-Bauer I',
    original: 'Portrait of Adele Bloch-Bauer I',
    author: 'Gustav Klimt',
    year: '1907.',
    style: 'Bečka secesija',
    exhibition: 'secession',
    museum: 'Neue Galerie, New York',
    description: 'Zlato, ornament i portretno lice stapaju se u raskošnu ikonu bečke secesije.',
    alt: 'Adele Bloch-Bauer prikazana u zlatnom, ornamentalnom portretu.',
    featured: false,
    fallback: './assets/art_oblici.jpg',
    visualDescription:
      'Adele je prikazana frontalno, okružena zlatnom površinom ispunjenom spiralama, trokutima, očima i geometrijskim znakovima. Lice, ramena i ruke ostaju prepoznatljivi, ali se haljina i pozadina gotovo stapaju u dekorativnu cjelinu. Srebrni i zlatni tonovi te simetrični uzorci stvaraju dojam raskošnog, simboličkog prostora.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Gustav_Klimt%2C_1907%2C_Adele_Bloch-Bauer_I%2C_Neue_Galerie_New_York.jpg?width=1600',
    source:
      'https://commons.wikimedia.org/wiki/File:Gustav_Klimt%2C_1907%2C_Adele_Bloch-Bauer_I%2C_Neue_Galerie_New_York.jpg',
    id: 'secession-34',
  },
  {
    title: 'Beethovenov friz',
    original: 'Beethoven Frieze',
    author: 'Gustav Klimt',
    year: '1902.',
    style: 'Bečka secesija',
    exhibition: 'secession',
    museum: 'Secession Building, Beč',
    description:
      'Klimtov monumentalni friz preobražava Beethovenovu simfoniju u simboličko putovanje.',
    alt: 'Detalj Klimtova Beethovenova friza s alegorijskim likovima.',
    featured: false,
    fallback: './assets/art_oblici.jpg',
    visualDescription:
      'Dugi friz razvija se poput niza scena koje gledatelja vode od čežnje za srećom, preko prepreka, prema završnom ispunjenju. Ljudske figure i alegorijska bića isprepleteni su s ornamentalnim uzorcima, a zlato, boja i prazne površine smjenjuju se duž zida. Prizor je zamišljen da se doživljava u kretanju, a ne samo iz jedne točke.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Gustav_Klimt_-_Beethovenfries%2C_%22Die_Sehnsucht_nach_dem_Gl%C3%BCck%22_(nach_Richard_Wagners_Interpretation_der_IX._Sinfonie_von_Ludwig_van_Beethoven)_-_5987_-_%C3%96sterreichische_Galerie_Belvedere.jpg?width=1600',
    source:
      'https://commons.wikimedia.org/wiki/File:Gustav_Klimt_-_Beethovenfries%2C_%22Die_Sehnsucht_nach_dem_Gl%C3%BCck%22_(nach_Richard_Wagners_Interpretation_der_IX._Sinfonie_von_Ludwig_van_Beethoven)_-_5987_-_%C3%96sterreichische_Galerie_Belvedere.jpg',
    id: 'secession-35',
  },
  {
    title: 'Danaë',
    original: 'Danaë',
    author: 'Gustav Klimt',
    year: '1907. - 1908.',
    style: 'Bečka secesija',
    exhibition: 'secession',
    museum: 'Galerija Wurthle, Beč',
    description:
      'Zatvorena kružna kompozicija i zlatni tonovi stvaraju intimnu simbolističku viziju mita.',
    alt: 'Klimtova Danaë obavijena zlatnim i ljubičastim tkaninama.',
    featured: false,
    fallback: './assets/art_oblici.jpg',
    visualDescription:
      'Danaë je prikazana sklupčana unutar zaobljenog prostora ispunjenog ljubičastom tkaninom i zlatnim detaljima. Zatvorena poza i kružne linije stvaraju osjećaj intimnosti, dok sitni zlatni oblici padaju uz njezino tijelo i upućuju na mit o Zeusovu posjetu u obliku zlatne kiše. Bogata ornamentika suprotstavlja se mekoći kože.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Gustav_Klimt_010.jpg?width=1600',
    source: 'https://commons.wikimedia.org/wiki/File:Gustav_Klimt_010.jpg',
    id: 'secession-36',
  },
  {
    title: 'Smrt i djevojka',
    original: 'Death and the Maiden',
    author: 'Egon Schiele',
    year: '1915.',
    style: 'Bečka secesija',
    exhibition: 'secession',
    museum: 'Belvedere, Beč',
    description: 'Schiele prikazuje zagrljaj kao napet susret nježnosti, straha i prolaznosti.',
    alt: 'Dvoje likova čvrsto se grli u Schieleovu izražajnom stilu.',
    featured: false,
    fallback: './assets/art_oblici.jpg',
    visualDescription:
      'Dvije figure čvrsto su priljubljene jedna uz drugu na golom, nepravilnom tlu. Njihove izdužene ruke i nagnute glave stvaraju snažan, gotovo zatvoren oblik, dok nabori i grube konture pojačavaju emocionalnu napetost. Prigušena paleta i nesigurna linija udaljavaju prizor od idealiziranog zagrljaja i naglašavaju ranjivost likova.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Egon_Schiele_-_Der_Tod_und_das_M%C3%A4dchen.jpg?width=1600',
    source:
      'https://commons.wikimedia.org/wiki/File:Egon_Schiele_-_Der_Tod_und_das_M%C3%A4dchen.jpg',
    id: 'secession-37',
  },
  {
    title: 'Djevica',
    original: 'The Maiden',
    author: 'Gustav Klimt',
    year: '1913.',
    style: 'Bečka secesija',
    exhibition: 'secession',
    museum: 'Národní galerie, Prag',
    description:
      'Slojeviti uzorci i isprepletene figure stvaraju sanjivu alegoriju ženskog života.',
    alt: 'Skupina žena isprepletena u raskošnoj, ornamentalnoj kompoziciji.',
    featured: false,
    fallback: './assets/art_oblici.jpg',
    visualDescription:
      'Isprepletene žene ispunjavaju gotovo cijelu površinu, njihove se glave, ruke i odjeća stapaju u slojevitu kružnu kompoziciju. Uzorci na tkaninama mijenjaju se od geometrijskih do cvjetnih, dok se među njima ističe budna figura u središtu. Taj spoj bliskosti i ornamenta stvara dojam sna ili unutarnjeg svijeta koji se polako otkriva.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/KlimtDieJungfrau.jpg?width=1600',
    source: 'https://commons.wikimedia.org/wiki/File:KlimtDieJungfrau.jpg',
    id: 'secession-38',
  },
  {
    title: 'Palada Atena',
    original: 'Pallas Athena',
    author: 'Gustav Klimt',
    year: '1898.',
    style: 'Bečka secesija',
    exhibition: 'secession',
    museum: 'Wien Museum, Beč',
    description: 'Klimtova božica spaja antičku temu s dekorativnim zlatom i prkosnim pogledom.',
    alt: 'Palada Atena stoji frontalno u zlatnom oklopu.',
    featured: false,
    fallback: './assets/art_oblici.jpg',
    visualDescription:
      'Božica stoji frontalno i izravno gleda prema promatraču, odjevena u oklop i kacigu ukrašenu zlatom. U ruci drži simbolički predmet, a iza nje se pojavljuje mala figura koja dodatno upućuje na mitološku temu. Ravna zlatna pozadina, sjajni ukrasi i samouvjeren stav čine portret istodobno dekorativnim i izazovnim.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Klimt_-_Pallas_Athene.jpeg?width=1600',
    source: 'https://commons.wikimedia.org/wiki/File:Klimt_-_Pallas_Athene.jpeg',
    id: 'secession-39',
  },
  {
    title: 'Portret Wally Neuzil',
    original: 'Portrait of Wally',
    author: 'Egon Schiele',
    year: '1912.',
    style: 'Bečka secesija',
    exhibition: 'secession',
    museum: 'Leopold Museum, Beč',
    description:
      'Intenzivan pogled i nervozna linija daju portretu Schieleovu prepoznatljivu psihološku neposrednost.',
    alt: 'Portret Wally Neuzil s naglašenim pogledom i konturama.',
    featured: false,
    fallback: './assets/art_oblici.jpg',
    visualDescription:
      'Wally je prikazana blizu promatrača, s licem okrenutim prema naprijed i pogledom koji djeluje izravno i pronicljivo. Crvene i smeđe plohe u pozadini suprotstavljaju se svijetloj koži i tamnoj odjeći. Nemirna kontura i pojednostavljene forme naglašavaju osobnost portretirane umjesto preciznog prikaza svakog detalja.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Egon_Schiele_-_Portrait_of_Wally_Neuzil_-_Google_Art_Project.jpg?width=1600',
    source:
      'https://commons.wikimedia.org/wiki/File:Egon_Schiele_-_Portrait_of_Wally_Neuzil_-_Google_Art_Project.jpg',
    id: 'secession-40',
  },
  {
    title: 'Obitelj',
    original: 'The Family',
    author: 'Egon Schiele',
    year: '1918.',
    style: 'Bečka secesija',
    exhibition: 'secession',
    museum: 'Belvedere, Beč',
    description:
      'Nedovršena obiteljska skupina nosi intiman i ranjiv ton posljednjeg Schieleova razdoblja.',
    alt: 'Schieleova obiteljska skupina sjedi zbijena u tamnom prostoru.',
    featured: false,
    fallback: './assets/art_oblici.jpg',
    visualDescription:
      'Članovi obitelji grupirani su vrlo blizu jedni drugima, tvoreći zbijenu piramidalnu kompoziciju u tamnom prostoru. Njihovi pogledi i položaji tijela stvaraju osjećaj zaštite, ali i tihe zabrinutosti. Nedovršene plohe i vidljivi tragovi rada ostavljaju prizor otvorenim, pa gledatelj istodobno vidi obiteljsku bliskost i krhkost trenutka.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Egon_Schiele_-_Kauerndes_Menschenpaar_(Die_Familie)_-_4277_-_%C3%96sterreichische_Galerie_Belvedere.jpg?width=1600',
    source:
      'https://commons.wikimedia.org/wiki/File:Egon_Schiele_-_Kauerndes_Menschenpaar_(Die_Familie)_-_4277_-_%C3%96sterreichische_Galerie_Belvedere.jpg',
    id: 'secession-41',
  },
  {
    title: 'Vodene zmije II',
    original: 'Water Serpents II',
    author: 'Gustav Klimt',
    year: '1904. - 1907.',
    style: 'Bečka secesija',
    exhibition: 'secession',
    museum: 'Privatna zbirka',
    description:
      'Senzualne figure i ornamentalni tokovi boje pokazuju Klimtov spoj simbolizma i dekoracije.',
    alt: 'Isprepletene figure u Klimtovoj ornamentalnoj kompoziciji.',
    featured: false,
    fallback: './assets/art_oblici.jpg',
    visualDescription:
      'Ženske figure isprepliću se u vijugavoj kompoziciji koja podsjeća na kretanje pod vodom. Kosa, tkanine i zlatni ukrasi prelaze jedna u drugu, a sitni uzorci stvaraju ritam preko gotovo cijele površine. Naglašeni profili i dodiri ruku izdvajaju ljudske odnose iz ornamentalnog toka boja.',
    image:
      'https://commons.wikimedia.org/wiki/Special:Redirect/file/Klimt_-_Wasserschlangen_II_(Freundinnen)_-_1904.jpeg?width=1600',
    source:
      'https://commons.wikimedia.org/wiki/File:Klimt_-_Wasserschlangen_II_(Freundinnen)_-_1904.jpeg',
    id: 'secession-42',
  },
]
