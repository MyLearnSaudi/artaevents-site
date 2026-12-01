export type Language = 'en' | 'ar';

export type GalleryCategory = 'all' | 'corporate' | 'private' | 'floral';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  spanWide?: boolean;
}

export interface GalleryItem {
  id: string;
  image: string;
  title: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  location: string;
  scale: string;
  caption: string;
  featured?: boolean;
}

export interface BusinessHourRow {
  day: string;
  hours: string;
  closed?: boolean;
}

export interface SiteCopy {
  brandName: string;
  nav: {
    about: string;
    services: string;
    gallery: string;
    contact: string;
    callNow: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    phoneDisplay: string;
  };
  mission: {
    eyebrow: string;
    title: string;
    leadParagraph: string;
    bodyParagraph: string;
    imageAlt: string;
    imageCaption: string;
    metrics: {
      value: string;
      label: string;
    }[];
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    inquireLabel: string;
    items: ServiceItem[];
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: {
      id: GalleryCategory;
      label: string;
    }[];
    items: GalleryItem[];
    lightbox: {
      close: string;
      previous: string;
      next: string;
    };
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    serviceLabel: string;
    servicePlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    attachmentLabel: string;
    attachmentHint: string;
    attachmentBrowse: string;
    removeFile: string;
    submitButton: string;
    submittingButton: string;
    errors: {
      nameRequired: string;
      emailRequired: string;
      emailInvalid: string;
      messageRequired: string;
      messageMin: string;
      fileTooLarge: string;
    };
    toastSuccessTitle: string;
    toastSuccessBody: string;
    detailsTitle: string;
    locationLabel: string;
    locationValue: string;
    openInMaps: string;
    phoneLabel: string;
    phoneValue: string;
    emailContactLabel: string;
    emailContactValue: string;
    hoursTitle: string;
    hoursRows: BusinessHourRow[];
  };
  footer: {
    tagline: string;
    copyright: string;
    quickLinksTitle: string;
    followUsTitle: string;
    whatsappLabel: string;
    cookieText: string;
    cookieAccept: string;
    cookieDismiss: string;
  };
}

export const GOOGLE_MAPS_URL =
  'https://maps.google.com/?q=Al-Safa,+Jeddah,+Saudi+Arabia';

export const WHATSAPP_NUMBER = '966566002480';

export function getWhatsAppUrl(lang: Language): string {
  const message =
    lang === 'ar'
      ? 'مرحباً أرتا إيفنتس، أود الاستفسار عن تخطيط وتنسيق فعالية قادمة.'
      : 'Hello Artaevents, I would like to inquire about planning an upcoming event.';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const SITE_IMAGES = {
  hero: '/src/assets/images/hero_luxury_gala_1796035344979.jpg',
  mission: '/src/assets/images/mission_editorial_atelier_1796035343947.jpg',
  corporate: '/src/assets/images/gallery_corporate_summit_1796035345482.jpg',
  privateReception: '/src/assets/images/gallery_private_celebration_1796035346005.jpg',
  floralStage: '/src/assets/images/gallery_floral_stage_1796035346197.jpg',
  banquet: '/src/assets/images/gallery_tablescape_detail_1796035346076.jpg',
};

export const CONTENT: Record<Language, SiteCopy> = {
  en: {
    brandName: 'Artaevents',
    nav: {
      about: 'About',
      services: 'Services',
      gallery: 'Gallery',
      contact: 'Contact',
      callNow: 'Call Now',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      kicker: 'Al-Safa, Jeddah · Bespoke Event Architecture',
      headline: 'Experience Unforgettable Events',
      subtitle: 'Crafting unique memories through exceptional event planning',
      primaryCta: 'Discover Our Services',
      secondaryCta: '0566002480',
      phoneDisplay: '0566002480',
    },
    mission: {
      eyebrow: 'Our Mission',
      title: 'Where architectural precision meets heartfelt hospitality',
      leadParagraph:
        "At Artaevents, we don't just organize events; we create unforgettable sensory experiences that reflect the poise, heritage, and aspirations of our hosts.",
      bodyParagraph:
        'From private coastal receptions along the Red Sea to high-protocol executive summits in Jeddah, our studio approaches every gathering as a singular spatial composition—harmonizing bespoke floral sculpture, calibrated lighting, culinary pacing, and seamless guest flow.',
      imageAlt:
        'Luxury travertine tablescape curated by Artaevents with champagne gold flatware, taper candles, and white garden roses',
      imageCaption: 'Atelier Styling · Travertine & Ivory Botanicals',
      metrics: [
        { value: '180+', label: 'Curated Celebrations & Galas' },
        { value: '100%', label: 'Dedicated On-Site Direction' },
        { value: 'Jeddah', label: 'Al-Safa Studio & KSA Reach' },
      ],
    },
    services: {
      eyebrow: 'Our Services',
      title: 'Tailored packages built around your occasion',
      subtitle:
        'Every commission is directed end-to-end by our Jeddah production studio, uniting creative scenography with disciplined logistics.',
      inquireLabel: 'Inquire about this service',
      items: [
        {
          id: 'corporate',
          number: '01.',
          title: 'Corporate Events',
          subtitle: 'Executive summits, brand launches & gala dinners',
          description:
            'Precision-managed conferences, VIP ministerial dinners, and product unveilings engineered for acoustic clarity, spatial flow, and distinguished brand presentation.',
          deliverables: [
            'Bespoke stage architecture & AV production',
            'VIP protocol & guest registration management',
            'Executive hospitality & curated dining direction',
          ],
          spanWide: true,
        },
        {
          id: 'private',
          number: '02.',
          title: 'Private Celebrations',
          subtitle: 'Weddings, milestone soirées & majlis receptions',
          description:
            'Intimate villa gatherings and grand ballroom weddings designed with quiet luxury, refined privacy, and warm Saudi hospitality.',
          deliverables: [
            'Full venue transformation & lounge styling',
            'Custom stationery, lighting & scent curation',
            'Discreet guest concierge & valet coordination',
          ],
        },
        {
          id: 'floral-stage',
          number: '03.',
          title: 'Custom Stage & Floral Design',
          subtitle: 'Sculptural installations & botanical artistry',
          description:
            'Architectural arches, tiered tablescapes, and suspended floral chandeliers crafted in-house using seasonal ivory blooms, brass, and travertine.',
          deliverables: [
            '3D spatial renderings & custom millwork',
            'Fresh botanical sourcing & couture tablescapes',
            'Theatrical & warm ambient lighting plots',
          ],
        },
        {
          id: 'full-management',
          number: '04.',
          title: 'Full Event Management',
          subtitle: 'Concept-to-curtain turnkey execution',
          description:
            'Single-point accountability from initial budget architecture and vendor contracting to live show-calling and post-event strike.',
          deliverables: [
            'Master production timeline & vendor curation',
            'Technical rehearsals & live cue management',
            '24-hour dedicated producer availability',
          ],
          spanWide: true,
        },
      ],
    },
    gallery: {
      eyebrow: 'Event Photo Gallery',
      title: 'Selected atmospheres & spatial compositions',
      subtitle:
        'Explore recent commissions across Jeddah and the Kingdom. Filter by occasion type or select any photograph for an expanded view.',
      filters: [
        { id: 'all', label: 'All Events' },
        { id: 'corporate', label: 'Corporate' },
        { id: 'private', label: 'Private' },
        { id: 'floral', label: 'Floral & Stage' },
      ],
      items: [
        {
          id: 'red-sea-gala',
          image: SITE_IMAGES.hero,
          title: 'Corniche Twilight Gala',
          category: 'private',
          categoryLabel: 'Private Celebration',
          location: 'Jeddah Waterfront',
          scale: '280 Guests',
          caption:
            'Limestone colonnade dressed with cascading ivory rose arches, crystal chandeliers, and candlelit banquet tables overlooking the water.',
          featured: true,
        },
        {
          id: 'executive-awards',
          image: SITE_IMAGES.corporate,
          title: 'Executive Leadership Awards',
          category: 'corporate',
          categoryLabel: 'Corporate Event',
          location: 'Al-Safa Ballroom, Jeddah',
          scale: '160 Guests',
          caption:
            'Sculpted champagne-gold geometric stage paired with charcoal velvet seating and warm perimeter architectural uplighting.',
        },
        {
          id: 'orchids-arch',
          image: SITE_IMAGES.floralStage,
          title: 'Sculptural Orchid Stage',
          category: 'floral',
          categoryLabel: 'Floral & Stage Design',
          location: 'Private Palace, Jeddah',
          scale: 'Custom Installation',
          caption:
            'Layered brushed-brass arches adorned with phalaenopsis orchids and cream garden roses anchored over recessed marble stage steps.',
        },
        {
          id: 'desert-majlis',
          image: SITE_IMAGES.privateReception,
          title: 'Twilight Villa Majlis',
          category: 'private',
          categoryLabel: 'Private Celebration',
          location: 'Al-Ula & Jeddah Private Estate',
          scale: '95 Guests',
          caption:
            'Open-air evening majlis arranged with cream linen lounges, low travertine tables, brass candle lanterns, and overhead bistro glow.',
        },
        {
          id: 'atelier-table',
          image: SITE_IMAGES.mission,
          title: 'Travertine Atelier Tablescape',
          category: 'floral',
          categoryLabel: 'Floral & Stage Design',
          location: 'Al-Safa Studio Showcase',
          scale: 'Intimate Dining',
          caption:
            'Hand-deckled cotton menus, brushed gold flatware, beeswax tapers, and botanical arrangements styled in natural afternoon shadow.',
        },
        {
          id: 'imperial-banquet',
          image: SITE_IMAGES.banquet,
          title: 'Grand Diplomatic Banquet',
          category: 'corporate',
          categoryLabel: 'Corporate Event',
          location: 'Ritz Pavilion, Jeddah',
          scale: '220 Guests',
          caption:
            'Formal long-table seating framed by silk drapery, towering brass floral urns, and warm crystal candlelight.',
          featured: true,
        },
      ],
      lightbox: {
        close: 'Close lightbox',
        previous: 'Previous photograph',
        next: 'Next photograph',
      },
    },
    contact: {
      eyebrow: 'Contact & Location',
      title: 'Begin planning your next gathering',
      subtitle:
        'Share your vision, floor plans, or moodboards with our Al-Safa planning studio. We respond to all inquiries within one business day.',
      formTitle: 'Send Message',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Tariq Al-Mansoor',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@domain.com',
      serviceLabel: 'Occasion Type (Optional)',
      servicePlaceholder: 'Select an event package',
      messageLabel: 'Event Vision & Details',
      messagePlaceholder: 'Tell us about your preferred date, guest count, venue, and creative direction...',
      attachmentLabel: 'Attach Moodboard or Floor Plan (Optional)',
      attachmentHint: 'PNG, JPG, PDF, or DOC up to 10 MB',
      attachmentBrowse: 'Choose File',
      removeFile: 'Remove file',
      submitButton: 'Send Inquiry',
      submittingButton: 'Sending Inquiry...',
      errors: {
        nameRequired: 'Please enter your full name.',
        emailRequired: 'Please enter your email address.',
        emailInvalid: 'Please enter a valid email address.',
        messageRequired: 'Please share a few details about your event.',
        messageMin: 'Please write at least 12 characters so we can assist you properly.',
        fileTooLarge: 'Selected file exceeds the 10 MB size limit.',
      },
      toastSuccessTitle: 'Inquiry Received',
      toastSuccessBody:
        'Thank you for contacting Artaevents. A senior planner from our Al-Safa studio will reach out shortly.',
      detailsTitle: 'Al-Safa Studio Details',
      locationLabel: 'Location',
      locationValue: 'Al-Safa, Jeddah, Saudi Arabia',
      openInMaps: 'Open in Google Maps',
      phoneLabel: 'Direct Line',
      phoneValue: '0566002480',
      emailContactLabel: 'Concierge Email',
      emailContactValue: 'concierge@artaevents.sa',
      hoursTitle: 'Business Hours',
      hoursRows: [
        { day: 'Monday', hours: '09:00 AM – 05:00 PM' },
        { day: 'Tuesday', hours: '09:00 AM – 05:00 PM' },
        { day: 'Wednesday', hours: '09:00 AM – 05:00 PM' },
        { day: 'Thursday', hours: '09:00 AM – 05:00 PM' },
        { day: 'Friday', hours: '09:00 AM – 05:00 PM' },
        { day: 'Saturday', hours: 'Closed', closed: true },
        { day: 'Sunday', hours: 'Closed', closed: true },
      ],
    },
    footer: {
      tagline: 'Luxury event architecture, bespoke florals, and turnkey hospitality production in Jeddah.',
      copyright: '© 2026 Artaevents - All Rights Reserved',
      quickLinksTitle: 'Navigation',
      followUsTitle: 'Connect',
      whatsappLabel: 'Chat on WhatsApp',
      cookieText:
        'We use essential browser storage to remember your language preference and deliver a smooth browsing experience.',
      cookieAccept: 'Accept',
      cookieDismiss: 'Dismiss',
    },
  },
  ar: {
    brandName: 'أرتا إيفنتس',
    nav: {
      about: 'من نحن',
      services: 'خدماتنا',
      gallery: 'المعرض',
      contact: 'تواصل معنا',
      callNow: 'اتصل الآن',
      openMenu: 'فتح قائمة التنقل',
      closeMenu: 'إغلاق قائمة التنقل',
    },
    hero: {
      kicker: 'حي الصفا، جدة · هندسة الفعاليات الفاخرة',
      headline: 'اختبر فعاليات لا تُنسى',
      subtitle: 'نصنع ذكريات استثنائية عبر تخطيط وتنفيذ فعاليات فاخرة بأدق التفاصيل',
      primaryCta: 'استكشف خدماتنا',
      secondaryCta: '0566002480',
      phoneDisplay: '0566002480',
    },
    mission: {
      eyebrow: 'رسالتنا',
      title: 'حيث يلتقي الإتقان المعماري بأصالة الضيافة',
      leadParagraph:
        'في أرتا إيفنتس، نحن لا ننظم الفعاليات فحسب؛ بل نبتكر تجارب حسية متكاملة لا تُنسى تعكس رقيّ أصحابها وتفرد مناسباتهم.',
      bodyParagraph:
        'من حفلات الاستقبال الخاصة على واجهة البحر الأحمر إلى القمم والمؤتمرات التنفيذية رفيعة المستوى في جدة، يتعامل فريقنا مع كل مناسبة بوصفها عملاً فنياً متناغماً يجمع بين هندسة الزهور، والإضاءة المدروسة، وتناغم الضيافة وانسيابية الحركة.',
      imageAlt:
        'تنسيق طاولة ضيافة فاخرة من أرتا إيفنتس على رخام الترافرتين مع أدوات مائدة ذهبية وشموع وورود بيضاء',
      imageCaption: 'لمسات الاستوديو · ترافرتين وتنسيقات زهور عاجية',
      metrics: [
        { value: '+180', label: 'فعالية وحفل مُنفذ بإتقان' },
        { value: '100%', label: 'إشراف ميداني مباشر ومتكامل' },
        { value: 'جدة', label: 'مقر حي الصفا وتغطية شاملة للمملكة' },
      ],
    },
    services: {
      eyebrow: 'خدماتنا',
      title: 'باقات مصممة خصيصاً لترتقي بمناسبتكم',
      subtitle:
        'يُدار كل مشروع بالكامل من استوديو الإنتاج الخاص بنا في جدة، حيث يلتقي التصميم الإبداعي مع الانضباط اللوجستي الدقيق.',
      inquireLabel: 'استفسر عن هذه الخدمة',
      items: [
        {
          id: 'corporate',
          number: '01.',
          title: 'فعاليات الشركات والمؤسسات',
          subtitle: 'القمم التنفيذية، إطلاق العلامات التجارية وحفلات العشاء الرسمية',
          description:
            'مؤتمرات مُدارة بدقة متناهية، ومآدب كبار الشخصيات، وحفلات تدشين المنتجات المصممة لوضوح الصوت وانسيابية الحركة وحضور مؤسسي مرموق.',
          deliverables: [
            'تصميم المسارح الهندسية والإنتاج السمعي والبصري',
            'بروتوكول كبار الشخصيات وإدارة تسجيل الضيوف',
            'توجيه الضيافة التنفيذية وتنسيق قوائم الطعام',
          ],
          spanWide: true,
        },
        {
          id: 'private',
          number: '02.',
          title: 'الاحتفالات الخاصة',
          subtitle: 'حفلات الزفاف، المناسبات العائلية واستقبالات المجالس الراقية',
          description:
            'أمسيات القصور الخاصة وحفلات الزفاف الكبرى المصممة بترف هادئ، وخصوصية تامة، وكرم الضيافة السعودية الأصيلة.',
          deliverables: [
            'تحويل القاعات بالكامل وتنسيق المجالس الراقية',
            'تصميم البطاقات الخاصة والإضاءة وتعطير المكان',
            'تنسيق خدمة الضيوف والصفوف بدقة وسلاسة',
          ],
        },
        {
          id: 'floral-stage',
          number: '03.',
          title: 'تصميم المسارح والزهور المخصصة',
          subtitle: 'الأعمال النحتية الفاخرة والفن النباتي المعاصر',
          description:
            'أقواس معمارية، وتنسيقات طاولات متعددة المستويات، وثريات زهرية معلقة تُنفذ يدوياً باستخدام الزهور البيضاء الموسمية والنحاس والرخام.',
          deliverables: [
            'تصورات ثلاثية الأبعاد وتنفيذ الأعمال الخشبية والمعدنية',
            'استيراد الزهور الفاخرة وتنسيق طاولات الضيافة',
            'مخططات الإضاءة المسرحية والدافئة المخصصة',
          ],
        },
        {
          id: 'full-management',
          number: '04.',
          title: 'إدارة الفعاليات الشاملة',
          subtitle: 'تنفيذ متكامل من الفكرة الأولى حتى ختام الحدث',
          description:
            'مسؤولية موحدة تشمل هيكلة الميزانية والتعاقد مع الموردين وإدارة البروفات الفنية والتشغيل المباشر وحتى تسليم الموقع.',
          deliverables: [
            'الجدول الزمني للإنتاج واختيار نخبة الموردين',
            'البروفات الفنية وإدارة الإشارات الحية لحظة بلحظة',
            'تواصل مستمر مع منتج مخصص على مدار الساعة',
          ],
          spanWide: true,
        },
      ],
    },
    gallery: {
      eyebrow: 'معرض صور الفعاليات',
      title: 'مختارات من أجوائنا وتكويناتنا المكانية',
      subtitle:
        'استعرض أبرز أعمالنا في جدة ومختلف مناطق المملكة. قم بالتصفية حسب نوع الفعالية أو انقر على أي صورة لعرضها بالحجم الكامل.',
      filters: [
        { id: 'all', label: 'جميع الفعاليات' },
        { id: 'corporate', label: 'الشركات' },
        { id: 'private', label: 'المناسبات الخاصة' },
        { id: 'floral', label: 'الزهور والمسارح' },
      ],
      items: [
        {
          id: 'red-sea-gala',
          image: SITE_IMAGES.hero,
          title: 'حفل غروب الكورنيش',
          category: 'private',
          categoryLabel: 'احتفال خاص',
          location: 'واجهة جدة البحرية',
          scale: '280 ضيفاً',
          caption:
            'أروقة من الحجر الجيري مزينة بأقواس الورد العاجي، وثريات الكريستال، وموائد مضاءة بالشموع مطلة على البحر.',
          featured: true,
        },
        {
          id: 'executive-awards',
          image: SITE_IMAGES.corporate,
          title: 'حفل جوائز القيادات التنفيذية',
          category: 'corporate',
          categoryLabel: 'فعالية شركات',
          location: 'قاعة الصفا، جدة',
          scale: '160 ضيفاً',
          caption:
            'منصة هندسية باللون الذهبي الشامبين مع مقاعد مخملية داكنة وإضاءة معمارية دافئة تحيط بالقاعة.',
        },
        {
          id: 'orchids-arch',
          image: SITE_IMAGES.floralStage,
          title: 'منصة الأوركيد النحتية',
          category: 'floral',
          categoryLabel: 'تصميم الزهور والمسارح',
          location: 'قصر خاص، جدة',
          scale: 'تصميم مخصص',
          caption:
            'أقواس متدرجة من النحاس المصقول مكسوة بأزهار الأوركيد البيضاء وورود الحديقة على درجات رخامية مضاءة.',
        },
        {
          id: 'desert-majlis',
          image: SITE_IMAGES.privateReception,
          title: 'مجلس المساء المفتوح',
          category: 'private',
          categoryLabel: 'احتفال خاص',
          location: 'الاستراحات الملكية، جدة والعلا',
          scale: '95 ضيفاً',
          caption:
            'جلسات خارجية من الكتان الكريمي وطاولات ترافرتين منخفضة تتوسطها فوانيس النحاس وتنسيقات الورود تحت إضاءة دافئة.',
        },
        {
          id: 'atelier-table',
          image: SITE_IMAGES.mission,
          title: 'طاولة أتيليه الترافرتين',
          category: 'floral',
          categoryLabel: 'تصميم الزهور والمسارح',
          location: 'عرض استوديو الصفا',
          scale: 'ضيافة حميمية',
          caption:
            'قوائم طعام قطنية فاخرة، وأدوات مائدة ذهبية مطفية، وشموع عسلية وسط ظلال الطبيعة الهادئة.',
        },
        {
          id: 'imperial-banquet',
          image: SITE_IMAGES.banquet,
          title: 'مأدبة الاستقبال الدبلوماسية الكبرى',
          category: 'corporate',
          categoryLabel: 'فعالية شركات',
          location: 'جناح الريتز، جدة',
          scale: '220 ضيفاً',
          caption:
            'موائد رسمية ممتدة تحفّها الستائر الحريرية وأواني النحاس الشامخة بالزهور البيضاء وأضواء الشموع.',
          featured: true,
        },
      ],
      lightbox: {
        close: 'إغلاق العرض',
        previous: 'الصورة السابقة',
        next: 'الصورة التالية',
      },
    },
    contact: {
      eyebrow: 'التواصل والموقع',
      title: 'ابدأ التخطيط لمناسبتك القادمة',
      subtitle:
        'شاركنا رؤيتك أو المخططات الهندسية أو لوحات الإلهام مع استوديو التخطيط في حي الصفا. نرد على جميع الطلبات خلال يوم عمل واحد.',
      formTitle: 'أرسل رسالة',
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'مثال: طارق المنصور',
      emailLabel: 'البريد الإلكتروني',
      emailPlaceholder: 'you@domain.com',
      serviceLabel: 'نوع المناسبة (اختياري)',
      servicePlaceholder: 'اختر باقة الفعالية',
      messageLabel: 'تفاصيل ورؤية الفعالية',
      messagePlaceholder: 'حدثنا عن الموعد المقترح، عدد الضيوف، الموقع، والأسلوب التصميمي المفضل...',
      attachmentLabel: 'إرفاق ملف إلهام أو مخطط القاعة (اختياري)',
      attachmentHint: 'PNG, JPG, PDF, أو DOC بحد أقصى 10 ميجابايت',
      attachmentBrowse: 'اختيار ملف',
      removeFile: 'إزالة الملف',
      submitButton: 'إرسال الطلب',
      submittingButton: 'جارٍ الإرسال...',
      errors: {
        nameRequired: 'يرجى إدخال الاسم الكامل.',
        emailRequired: 'يرجى إدخال البريد الإلكتروني.',
        emailInvalid: 'يرجى إدخال بريد إلكتروني صحيح.',
        messageRequired: 'يرجى كتابة نبذة عن فعاليتك.',
        messageMin: 'يرجى كتابة 12 حرفاً على الأقل لنتمكن من خدمتك بشكل أفضل.',
        fileTooLarge: 'حجم الملف المختار يتجاوز الحد المسموح (10 ميجابايت).',
      },
      toastSuccessTitle: 'تم استلام طلبك بنجاح',
      toastSuccessBody: 'شكراً لتواصلك مع أرتا إيفنتس. سيتواصل معك أحد مستشارينا في حي الصفا قريباً.',
      detailsTitle: 'بيانات استوديو الصفا',
      locationLabel: 'الموقع',
      locationValue: 'حي الصفا، جدة، المملكة العربية السعودية',
      openInMaps: 'افتح الموقع على الخريطة',
      phoneLabel: 'الرقم المباشر',
      phoneValue: '0566002480',
      emailContactLabel: 'البريد الإلكتروني للضيافة',
      emailContactValue: 'concierge@artaevents.sa',
      hoursTitle: 'ساعات العمل',
      hoursRows: [
        { day: 'الاثنين', hours: '09:00 صباحاً – 05:00 مساءً' },
        { day: 'الثلاثاء', hours: '09:00 صباحاً – 05:00 مساءً' },
        { day: 'الأربعاء', hours: '09:00 صباحاً – 05:00 مساءً' },
        { day: 'الخميس', hours: '09:00 صباحاً – 05:00 مساءً' },
        { day: 'الجمعة', hours: '09:00 صباحاً – 05:00 مساءً' },
        { day: 'السبت', hours: 'مغلق', closed: true },
        { day: 'الأحد', hours: 'مغلق', closed: true },
      ],
    },
    footer: {
      tagline: 'هندسة الفعاليات الفاخرة، وتنسيقات الزهور المخصصة، وإدارة الضيافة المتكاملة في جدة.',
      copyright: '© 2026 أرتا إيفنتس - جميع الحقوق محفوظة',
      quickLinksTitle: 'روابط سريعة',
      followUsTitle: 'تواصل معنا',
      whatsappLabel: 'تواصل عبر واتساب',
      cookieText: 'نستخدم تخزين المتصفح الأساسي لحفظ تفضيل اللغة وتقديم تجربة تصفح سلسة.',
      cookieAccept: 'موافق',
      cookieDismiss: 'إغلاق',
    },
  },
};
