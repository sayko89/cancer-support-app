// Her konu: kısa açıklama, bölümler, varsa öne çıkan uyarı ve daha fazla okuma için NCI
// (ABD Ulusal Kanser Enstitüsü) sayfası. Metinler bir hekim tarafından incelenmedi.
export const infos = [
  {
    id: '1',
    title: 'Kanser tanısını anlamak',
    icon: 'document-text-outline',
    shortDescription: 'Tanıdan sonra neler olur, raporunuzdaki evre ve derece ne anlama gelir?',
    sections: [
      {
        text: 'Kanser tanısı almak insana ağır gelebilir. Tanınızı anlamak, tedaviyle ilgili kararlara katılmanızı kolaylaştırır.',
      },
      {
        heading: 'Raporda neler yazar?',
        text: 'Raporda genellikle kanserin türü, evresi ve derecesi bulunur. Evre, tümörün büyüklüğünü ve yayılıp yayılmadığını anlatır. Derece, kanser hücrelerinin mikroskop altında normal hücrelerden ne kadar farklı göründüğünü gösterir.',
      },
      {
        heading: 'Hangi testler istenebilir?',
        text: 'Doktorunuz durumu daha iyi görmek için kan testleri, görüntüleme (BT, MR, PET) ve bazen ek biyopsi isteyebilir.',
      },
      {
        heading: 'Sık geçen terimler',
        items: [
          'Evre 0: Anormal hücreler var ama çevre dokuya yayılmamış.',
          'Evre I–III: Sayı büyüdükçe tümör daha büyük ya da çevre dokulara daha çok yayılmıştır.',
          'Evre IV: Kanser vücudun uzak bölgelerine yayılmıştır.',
          'Derece: Hücrelerin ne kadar hızlı büyüyüp yayılabileceği hakkında fikir verir.',
          'Biyobelirteç: Tedavi seçimine yardımcı olabilen protein ya da gen değişiklikleri.',
          'Tümör konseyi: Dosyanızı birlikte değerlendiren uzman ekip.',
        ],
      },
      {
        heading: 'Randevuya hazırlanırken',
        items: [
          'Sorularınızı önceden yazın.',
          'Güvendiğiniz birini yanınızda götürün.',
          'Anlamadığınız yeri sade bir dille yeniden anlatmasını isteyin.',
        ],
      },
    ],
    source: { label: 'NCI: Cancer Staging', url: 'https://www.cancer.gov/about-cancer/diagnosis-staging/staging' },
  },
  {
    id: '2',
    title: 'Tedavi seçenekleri',
    icon: 'medkit-outline',
    shortDescription: 'Cerrahi, kemoterapi, radyoterapi ve diğer tedaviler kısaca nasıl çalışır?',
    sections: [
      {
        text: 'Kanser tedavisinde çoğu zaman birden fazla yöntem birlikte kullanılır. Tedavi planını onkoloji ekibiniz tanınıza, evreye ve genel sağlığınıza göre önerir.',
      },
      {
        heading: 'Cerrahi',
        text: 'Kanserli doku ameliyatla çıkarılır. Tek başına ya da diğer tedavilerle birlikte uygulanabilir.',
      },
      {
        heading: 'Kemoterapi',
        text: 'Hızlı çoğalan hücreleri öldüren ya da büyümelerini yavaşlatan ilaçlar kullanılır. Damardan ya da hap olarak verilebilir. Yorgunluk, bulantı ve saç dökülmesi görülebilir; yan etkiler ilaca göre değişir.',
      },
      {
        heading: 'Radyoterapi',
        text: 'Yüksek doz ışınla kanser hücreleri öldürülür ve tümör küçültülür. Işın vücut dışındaki bir cihazdan ya da vücut içine yerleştirilen bir kaynaktan (brakiterapi) verilebilir.',
      },
      {
        heading: 'İmmünoterapi',
        text: 'Bağışıklık sisteminin kanserle savaşmasına yardım eder. Her kanser türünde kullanılmaz ve kendine özgü yan etkileri vardır.',
      },
      {
        heading: 'Hedefe yönelik tedavi',
        text: 'Kanser hücrelerinin büyümesini, bölünmesini ve yayılmasını sağlayan değişiklikleri hedef alır.',
      },
      {
        heading: 'Hormon tedavisi',
        text: 'Büyümek için hormon kullanan bazı meme ve prostat kanserlerini yavaşlatır ya da durdurur.',
      },
      {
        text: 'Karar vermeden önce her seçeneğin yararını ve yan etkilerini tedavi ekibinizle konuşun.',
      },
    ],
    source: { label: 'NCI: Types of Cancer Treatment', url: 'https://www.cancer.gov/about-cancer/treatment/types' },
  },
  {
    id: '3',
    title: 'Yan etkilerle baş etmek',
    icon: 'bandage-outline',
    shortDescription: 'Yorgunluk, bulantı, ağrı, ağız yaraları ve ateş için pratik bilgiler.',
    alert:
      'Tedavi sırasında 38 °C ve üzeri ateş, titreme ya da başka bir enfeksiyon belirtisi olursa beklemeden tedavi ekibinizi arayın. Ulaşamıyorsanız acil servise gidin ya da 112’yi arayın. Ateş düşürücü almadan önce ekibinize danışın: ilaç, ateşi düşürüp ciddi bir sorunu gizleyebilir.',
    sections: [
      {
        heading: 'Yorgunluk',
        text: 'Kansere bağlı yorgunluk sık görülür ve dinlenmekle tamamen geçmeyebilir.',
        items: [
          'Güne kısa dinlenme araları koyun.',
          'Ekibiniz uygun görüyorsa kısa yürüyüşler yorgunluğu azaltabilir.',
          'Gücünüzü sizin için önemli olan işlere ayırın, gündelik işlerde yardım isteyin.',
        ],
      },
      {
        heading: 'Bulantı ve kusma',
        items: [
          'Üç büyük öğün yerine sık ve küçük öğünler deneyin.',
          'Baharatlı, yağlı ve ağır kokulu yiyeceklerden uzak durun.',
          'Az az ve sık sık sıvı alın.',
          'Bulantı ilaçlarını doktorunuza sorun. Yediğinizi ya da içtiğinizi tutamıyorsanız ekibinizi arayın.',
        ],
      },
      {
        heading: 'Saç dökülmesi',
        text: 'Bazı kemoterapi ilaçlarında görülür ve çoğunlukla geçicidir.',
        items: [
          'Tedaviden önce saçınızı kısaltmayı düşünebilirsiniz.',
          'Yumuşak bir şampuan ve fırça kullanın.',
          'Saç derinizi güneşten ve soğuktan koruyun.',
        ],
      },
      {
        heading: 'Ağrı',
        items: [
          'Ağrınızın yerini ve şiddetini ekibinize açıkça anlatın; ilaçlar buna göre ayarlanabilir.',
          'Masaj ya da akupunktur gibi yöntemleri denemeden önce doktorunuza danışın.',
        ],
      },
      {
        heading: 'Ağız yaraları',
        items: [
          'Ağzınızı ılık tuzlu suyla gün içinde birkaç kez çalkalayın.',
          'Alkollü gargaralardan, baharatlı ve asitli yiyeceklerden kaçının.',
        ],
      },
      {
        text: 'Yeni başlayan ya da artan her yan etkiyi tedavi ekibinize bildirin.',
      },
    ],
    source: { label: 'NCI: Side Effects of Cancer Treatment', url: 'https://www.cancer.gov/about-cancer/treatment/side-effects' },
  },
  {
    id: '4',
    title: 'Tedavi sırasında beslenme',
    icon: 'nutrition-outline',
    shortDescription: 'İştah azaldığında ne yapılabilir, nelere dikkat etmek gerekir?',
    alert:
      'Bitkisel ürünler, vitaminler ve bazı besinler tedaviyle etkileşebilir. Kullanmadan ya da beslenmenizi değiştirmeden önce onkoloğunuza danışın.',
    sections: [
      {
        text: 'Kanser ve tedavisi iştahınızı, sindiriminizi ve besinlerin emilimini etkileyebilir. İhtiyaçlar kişiden kişiye değiştiği için en doğru planı onkoloji alanında çalışan bir diyetisyen çıkarır.',
      },
      {
        heading: 'Genel öneriler',
        items: [
          'Öğünlere yumurta, balık, yağsız et, baklagil ya da süt ürünü gibi protein kaynakları ekleyin.',
          'Farklı renklerde sebze ve meyveler ile tam tahılları tercih edin.',
          'Günde ne kadar sıvı almanız gerektiğini ekibinize sorun; bazı durumlarda sıvı kısıtlanabilir.',
        ],
      },
      {
        heading: 'Yemek zor geldiğinde',
        items: [
          'Öğün saatini beklemeden, acıktığınızda yiyin.',
          'Gün içinde 5–6 küçük öğün, üç büyük öğünden kolay gelebilir.',
          'Soğuk ya da ılık yiyecekler sıcaklardan daha rahat yenebilir.',
          'Ağız yaranız varsa yumuşak yiyecekler seçin.',
          'Katı yiyecekler zor geliyorsa sıvı beslenme ürünlerini diyetisyeninize sorun.',
        ],
      },
      {
        text: 'Tedavi gördüğünüz merkezde görüşebileceğiniz bir diyetisyen olup olmadığını sorun.',
      },
    ],
    source: { label: 'NCI: Eating Hints (PDF)', url: 'https://www.cancer.gov/publications/patient-education/eatinghints.pdf' },
  },
  {
    id: '5',
    title: 'Duygusal destek',
    icon: 'heart-outline',
    shortDescription: 'Korku, üzüntü ve kaygıyla baş ederken nereden destek alınabilir?',
    alert:
      'Kendinize zarar verme düşünceniz varsa ya da kendinizi güvende hissetmiyorsanız yalnız kalmayın: hemen 112’yi arayın ya da en yakın acil servise gidin.',
    sections: [
      {
        text: 'Kanser tanısı bedeni olduğu kadar duyguları da etkiler. Korku, üzüntü, öfke ve kaygı bu süreçte sık yaşanır.',
      },
      {
        heading: 'Sık yaşanan duygular',
        items: [
          'Tanıdan sonra şaşkınlık ve inanamama',
          'Gelecek ve tedavi hakkında korku',
          'Sağlığın ve alışılmış düzenin kaybına üzülme',
          'Başkalarına yük olma kaygısı',
          'Yalnızlık ya da suçluluk',
          'Umut ve minnettarlık',
        ],
      },
      {
        heading: 'Ne zaman destek almalı?',
        text: 'Şunlardan birini yaşıyorsanız doktorunuza ya da bir ruh sağlığı uzmanına söyleyin:',
        items: [
          'İki haftadan uzun süren üzüntü ya da umutsuzluk',
          'Eskiden sevdiğiniz şeylere ilgi duymama',
          'Günlük hayatı zorlaştıran kaygı',
        ],
      },
      {
        heading: 'Kimlerden destek alınabilir?',
        items: [
          'Hastanenizdeki sosyal hizmet uzmanı',
          'Psikolog ya da psikiyatrist',
          'Hasta destek grupları',
          'Size iyi geliyorsa manevi destek görevlileri',
        ],
      },
      {
        heading: 'Hasta yakınıysanız',
        text: 'Bakım vermek yorucudur ve sizin de desteğe ihtiyacınız olabilir. İşleri paylaşmak ve kendinize zaman ayırmak bencillik değildir.',
      },
    ],
    source: { label: 'NCI: Emotions and Cancer', url: 'https://www.cancer.gov/about-cancer/coping/feelings' },
  },
  {
    id: '6',
    title: 'Tedaviden sonra yaşam',
    icon: 'sunny-outline',
    shortDescription: 'Kontroller, uzun süren etkiler ve gündelik hayata dönüş.',
    sections: [
      {
        text: 'Tedavinin bitmesi rahatlatıcı olduğu kadar kaygı verici de olabilir. Yeni düzene alışmak zaman alır.',
      },
      {
        heading: 'Kontroller',
        text: 'Düzenli kontroller, kanserin geri dönüp dönmediğini ve tedavinin uzun süreli etkilerini izlemek için yapılır. Kontrol takviminizi doktorunuz belirler.',
      },
      {
        heading: 'Uzun sürebilen etkiler',
        items: [
          'Yorgunluk',
          'Unutkanlık ya da dikkat güçlüğü',
          'El ve ayaklarda uyuşma ya da karıncalanma (nöropati)',
          'Cinsel sağlık ve doğurganlıkla ilgili değişiklikler',
          'Kalp, akciğer ya da kemik sorunları',
        ],
      },
      {
        heading: 'Gündelik hayata dönüş',
        items: [
          'İşe kademeli dönmeyi ve ihtiyaç duyduğunuz düzenlemeleri işvereninizle konuşun.',
          'Size uygun egzersizi doktorunuza sorun.',
          'Yakınlarınıza neye ihtiyacınız olduğunu açıkça söyleyin.',
        ],
      },
      {
        heading: 'Geri dönme korkusu',
        text: 'Kanserin geri dönmesinden korkmak sık yaşanır. Bu korku uykunuzu ya da kontrollere gitmenizi etkiliyorsa ekibinize söyleyin.',
      },
    ],
    source: { label: 'NCI: Life After Cancer Treatment', url: 'https://www.cancer.gov/about-cancer/coping/survivorship/new-normal' },
  },
];
