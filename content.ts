export const scents = [
  { id: 'sun-kiss', name: 'Sun Kiss', mood: ['Lumière d’été', 'ضوء الصيف'], description: ['Une parenthèse lumineuse, comme un après-midi d’été qui s’attarde.', 'لحظة مشرقة، كظهيرة صيفية يطول دفؤها.'], light: '#eef5f3', tone: '#a7cdca', swatch: '#4b9ba8', aspect: '466 / 799' },
  { id: 'sweet-vanilla', name: 'Sweet Vanilla', mood: ['Douceur dorée', 'نعومة ذهبية'], description: ['Un moment enveloppant, dans la douceur tranquille des heures dorées.', 'لحظة تغمرك بنعومة الساعات الذهبية الهادئة.'], light: '#faf3e1', tone: '#e4c086', swatch: '#d7ad59', aspect: '675 / 1164' },
  { id: 'arabian-night', name: 'Arabian Night', mood: ['Éclat ambré', 'بريق عنبري'], description: ['La profondeur d’un soir ambré, quand les dernières lueurs cèdent à la nuit.', 'عمق أمسية عنبرية، حين يخفت آخر الضوء ويحل الليل.'], light: '#f1e3d7', tone: '#bd927a', swatch: '#8e4e31', aspect: '424 / 724' },
  { id: 'scarlet-fruits', name: 'Scarlet Fruits', mood: ['Élan écarlate', 'تألّق قرمزي'], description: ['Un élan de couleur, pour les instants que l’on vit avec intensité.', 'اندفاعة من اللون للحظات نعيشها بكل حواسنا.'], light: '#f4e5e5', tone: '#cb9a9e', swatch: '#8a263a', aspect: '673 / 1154' },
  { id: 'powder-veil', name: 'Powder Veil', mood: ['Voile d’ivoire', 'وشاح عاجي'], description: ['Un geste délicat, comme une lumière tamisée à la première heure du jour.', 'لمسة رقيقة كضوء خافت في أول ساعات النهار.'], light: '#f7f4ec', tone: '#e3d3b8', swatch: '#c4b89f', aspect: '459 / 747' },
  { id: 'hanami-bloom', name: 'Hanami Bloom', mood: ['Éclosion rose', 'تفتّح وردي'], description: ['La grâce d’un instant suspendu, à l’image des premiers jours du printemps.', 'رقة لحظة معلّقة تشبه الأيام الأولى من الربيع.'], light: '#faeeed', tone: '#e2b5ac', swatch: '#c77e92', aspect: '460 / 814' },
] as const;

export type Scent = (typeof scents)[number];
export type Language = 0 | 1;
export const phones = ['213540632462', '213794809425'] as const;
export const phoneLabels = ['+213 540 63 24 62', '+213 794 80 94 25'] as const;

export function whatsapp(phone: (typeof phones)[number], scent?: Scent) {
  const message = scent
    ? `Bonjour, je souhaite commander le parfum ORYA ${scent.name} 45 ml.`
    : 'Bonjour, je souhaite découvrir les brumes parfumées ORYA.';
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export const copy = [
  {
    home: 'Accueil', collection: 'La Collection', universe: 'Notre Univers', contact: 'Contact', order: 'Commander',
    category: 'Brumes parfumées', heroFirst: 'Six fragrances.', heroSecond: 'Six expressions de soi.',
    heroBody: 'Une collection pensée pour rendre chaque instant inoubliable.',
    discover: 'Découvrir la collection', scroll: 'Défiler', introTag: 'L’univers ORYA',
    introFirst: 'Le parfum est une', introSecond: 'signature invisible.',
    introBody: 'Il y a des instants que l’on garde en mémoire sans savoir pourquoi. ORYA habille ces moments d’un voile de parfum, intime et singulier.',
    choose: 'Choisissez votre fragrance', chapter: 'Au fil des fragrances', previous: 'Fragrance précédente', next: 'Fragrance suivante',
    orderScent: 'Commander sur WhatsApp', details: 'Le format ORYA', packFirst: 'Un geste.', packSecond: 'Un sillage.',
    packBody: 'Un flacon de 45 ml qui se glisse dans le sac et accompagne vos journées.',
    campaignAlt: 'Les six brumes ORYA dans leurs coffrets colorés, sous une lumière dorée', packImage: 'Coffret ORYA', packLabel: 'Flacon et coffret · 45 ml',
    footerFirst: 'Quel sera votre', footerSecond: 'prochain sillage ?', footerBody: 'Pour commander ou nous poser une question, retrouvez-nous sur WhatsApp.',
    back: 'Retour en haut', skip: 'Aller au contenu', menu: 'Ouvrir le menu', close: 'Fermer le menu',
  },
  {
    home: 'الرئيسية', collection: 'المجموعة', universe: 'عالمنا', contact: 'تواصل معنا', order: 'اطلب الآن',
    category: 'رذاذ معطّر للجسم', heroFirst: 'ستة عطور.', heroSecond: 'ست طرق للتعبير عن ذاتك.',
    heroBody: 'مجموعة صُمّمت لتجعل من كل لحظة ذكرى لا تُنسى.',
    discover: 'اكتشف المجموعة', scroll: 'مرّر للأسفل', introTag: 'عالم ORYA',
    introFirst: 'العطر بصمة', introSecond: 'لا تُرى.',
    introBody: 'ثمّة لحظات تبقى في الذاكرة دون أن نعرف السبب. تُلبس ORYA هذه اللحظات وشاحاً من عطر، حميمياً ومتفرّداً.',
    choose: 'اختر عطرك', chapter: 'رحلة عبر العطور', previous: 'العطر السابق', next: 'العطر التالي',
    orderScent: 'اطلب عبر واتساب', details: 'حجم ORYA', packFirst: 'لمسة واحدة.', packSecond: 'أثرٌ يبقى.',
    packBody: 'زجاجة بحجم 45 مل تستقرّ في حقيبتك وترافقك طوال اليوم.',
    campaignAlt: 'عطور ORYA الستة في علبها الملوّنة تحت ضوء ذهبي', packImage: 'علبة ORYA', packLabel: 'الزجاجة والعلبة · 45 مل',
    footerFirst: 'ما عطرك', footerSecond: 'القادم؟', footerBody: 'للطلب أو الاستفسار، تواصل معنا عبر واتساب.',
    back: 'العودة إلى الأعلى', skip: 'انتقل إلى المحتوى', menu: 'افتح القائمة', close: 'أغلق القائمة',
  },
] as const;