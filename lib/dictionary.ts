import type { Locale } from "./i18n";

export type Dictionary = {
  metaTitle: string;
  metaDescription: string;
  name: string;
  tagline: string;
  nav: { works: string; about: string; studio: string; contact: string };
  home: { kicker: string; lead: string; featured: string; all: string };
  works: { title: string; lead: string; all: string; available: string; sold: string; series: string; empty: string };
  painting: {
    oil: string;
    year: string;
    size: string;
    price: string;
    available: string;
    sold: string;
    sample: string;
    inquire: string;
    soldNote: string;
    back: string;
  };
  about: { title: string; kicker: string; paragraphs: string[]; sampleNote: string };
  studio: { title: string; kicker: string; paragraphs: string[]; sampleNote: string };
  contact: { title: string; lead: string; formTitle: string };
  form: {
    name: string;
    email: string;
    message: string;
    painting: string;
    send: string;
    sending: string;
    required: string;
    invalidEmail: string;
    emailed: string;
    recorded: string;
    error: string;
  };
  series: Record<string, string>;
  footer: string;
};

const dictionaries: Record<Locale, Dictionary> = {
  fr: {
    metaTitle: "DijaBland — Peintures à l’huile",
    metaDescription: "Œuvres de DijaBland, peintures à l’huile, prix et demandes.",
    name: "DijaBland",
    tagline: "Peintures à l’huile",
    nav: { works: "Œuvres", about: "À propos", studio: "Atelier", contact: "Contact" },
    home: {
      kicker: "Peinture",
      lead: "Des toiles à l’huile, montrées une à une, avec leur prix.",
      featured: "Œuvres en vue",
      all: "Toutes les œuvres",
    },
    works: {
      title: "Œuvres",
      lead: "Chaque toile porte son titre, son format et son prix.",
      all: "Toutes",
      available: "Disponibles",
      sold: "Vendues",
      series: "Série",
      empty: "Aucune œuvre dans ce filtre.",
    },
    painting: {
      oil: "Huile sur toile",
      year: "Année",
      size: "Format",
      price: "Prix",
      available: "Disponible",
      sold: "Vendue",
      sample: "Exemple",
      inquire: "Demander cette toile",
      soldNote: "Cette toile est vendue. Écrivez si vous cherchez quelque chose dans le même esprit.",
      back: "Retour aux œuvres",
    },
    about: {
      title: "À propos",
      kicker: "L’artiste",
      paragraphs: [
        "DijaBland peint à l’huile. Le site présente les toiles, leur format et leur prix.",
        "Le texte de cette page est un exemple. Il sera remplacé par une courte biographie quand elle sera prête.",
      ],
      sampleNote: "Texte d’exemple, en attendant la biographie.",
    },
    studio: {
      title: "Atelier",
      kicker: "La pratique",
      paragraphs: [
        "Les couches sèchent lentement. Une toile reste dans l’atelier le temps que la couleur se pose.",
        "Ce passage est un exemple. Il décrira plus tard le travail réel de l’atelier.",
      ],
      sampleNote: "Texte d’exemple, en attendant les notes d’atelier.",
    },
    contact: {
      title: "Contact",
      lead: "Pour une toile, une visite ou une question.",
      formTitle: "Écrire",
    },
    form: {
      name: "Nom",
      email: "E-mail",
      message: "Message",
      painting: "Toile",
      send: "Envoyer",
      sending: "Envoi…",
      required: "Remplissez tous les champs.",
      invalidEmail: "Cet e-mail n’est pas valide.",
      emailed: "Message envoyé.",
      recorded: "Message enregistré. L’envoi par e-mail n’est pas encore configuré.",
      error: "L’envoi n’a pas abouti. Réessayez.",
    },
    series: { windows: "Fenêtres", studio: "Atelier" },
    footer: "Peintures à l’huile",
  },
  en: {
    metaTitle: "DijaBland — Oil paintings",
    metaDescription: "Works by DijaBland, oil paintings, prices, and inquiries.",
    name: "DijaBland",
    tagline: "Oil paintings",
    nav: { works: "Works", about: "About", studio: "Studio", contact: "Contact" },
    home: {
      kicker: "Painting",
      lead: "Oil paintings, shown one by one, with their prices.",
      featured: "Selected works",
      all: "All works",
    },
    works: {
      title: "Works",
      lead: "Each canvas carries its title, size, and price.",
      all: "All",
      available: "Available",
      sold: "Sold",
      series: "Series",
      empty: "No works in this filter.",
    },
    painting: {
      oil: "Oil on canvas",
      year: "Year",
      size: "Size",
      price: "Price",
      available: "Available",
      sold: "Sold",
      sample: "Sample",
      inquire: "Ask about this painting",
      soldNote: "This painting is sold. Write if you are looking for something in the same spirit.",
      back: "Back to works",
    },
    about: {
      title: "About",
      kicker: "The artist",
      paragraphs: [
        "DijaBland paints in oil. The site shows the canvases, their sizes, and their prices.",
        "The text on this page is a sample. It will be replaced by a short biography when one is ready.",
      ],
      sampleNote: "Sample text, until the biography is ready.",
    },
    studio: {
      title: "Studio",
      kicker: "The practice",
      paragraphs: [
        "Layers dry slowly. A canvas stays in the studio until the color settles.",
        "This passage is a sample. It will later describe the actual work of the studio.",
      ],
      sampleNote: "Sample text, until studio notes are ready.",
    },
    contact: {
      title: "Contact",
      lead: "For a painting, a visit, or a question.",
      formTitle: "Write",
    },
    form: {
      name: "Name",
      email: "Email",
      message: "Message",
      painting: "Painting",
      send: "Send",
      sending: "Sending…",
      required: "Fill in every field.",
      invalidEmail: "This email is not valid.",
      emailed: "Message sent.",
      recorded: "Message recorded. Email delivery is not configured yet.",
      error: "The message could not be sent. Try again.",
    },
    series: { windows: "Windows", studio: "Studio" },
    footer: "Oil paintings",
  },
  ar: {
    metaTitle: "DijaBland — لوحات زيتية",
    metaDescription: "أعمال DijaBland، لوحات زيتية، أسعار وطلبات.",
    name: "DijaBland",
    tagline: "لوحات زيتية",
    nav: { works: "الأعمال", about: "عن الفنانة", studio: "المرسم", contact: "تواصل" },
    home: {
      kicker: "رسم",
      lead: "لوحات زيتية، تُعرض واحدة واحدة، مع أسعارها.",
      featured: "أعمال مختارة",
      all: "كل الأعمال",
    },
    works: {
      title: "الأعمال",
      lead: "كل لوحة تحمل عنوانها ومقاسها وسعرها.",
      all: "الكل",
      available: "متاحة",
      sold: "مباعة",
      series: "سلسلة",
      empty: "لا أعمال في هذا التصفية.",
    },
    painting: {
      oil: "زيت على قماش",
      year: "السنة",
      size: "المقاس",
      price: "السعر",
      available: "متاحة",
      sold: "مباعة",
      sample: "نموذج",
      inquire: "الاستفسار عن هذه اللوحة",
      soldNote: "هذه اللوحة مباعة. اكتب إن كنت تبحث عن شيء بروح قريبة.",
      back: "العودة إلى الأعمال",
    },
    about: {
      title: "عن الفنانة",
      kicker: "الفنانة",
      paragraphs: [
        "ترسم DijaBland بالزيت. يعرض الموقع اللوحات ومقاساتها وأسعارها.",
        "نص هذه الصفحة نموذج. سيُستبدل بسيرة قصيرة حين تكون جاهزة.",
      ],
      sampleNote: "نص نموذجي، إلى أن تجهز السيرة.",
    },
    studio: {
      title: "المرسم",
      kicker: "الممارسة",
      paragraphs: [
        "تجف الطبقات ببطء. تبقى اللوحة في المرسم حتى يستقر اللون.",
        "هذه الفقرة نموذج. ستصف لاحقاً عمل المرسم الفعلي.",
      ],
      sampleNote: "نص نموذجي، إلى أن تجهز ملاحظات المرسم.",
    },
    contact: {
      title: "تواصل",
      lead: "للوحة، أو زيارة، أو سؤال.",
      formTitle: "اكتب",
    },
    form: {
      name: "الاسم",
      email: "البريد",
      message: "الرسالة",
      painting: "اللوحة",
      send: "إرسال",
      sending: "جارٍ الإرسال…",
      required: "املأ كل الحقول.",
      invalidEmail: "هذا البريد غير صالح.",
      emailed: "أُرسلت الرسالة.",
      recorded: "سُجّلت الرسالة. إرسال البريد غير مُعد بعد.",
      error: "لم يصل الإرسال. أعد المحاولة.",
    },
    series: { windows: "نوافذ", studio: "المرسم" },
    footer: "لوحات زيتية",
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
