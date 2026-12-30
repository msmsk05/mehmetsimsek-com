import type { Locale } from "@/lib/i18n";

type Section = { title: string; paragraphs?: string[]; items?: string[] };

type PrivacyContent = {
  title: string;
  updated: string;
  intro: string;
  controllerTitle: string;
  controllerText: string;
  businessNameLabel: string;
  emailLabel: string;
  vatLabel: string;
  contactLink: string;
  sections: Section[];
};

export const privacyContent: Record<Locale, PrivacyContent> = {
  en: {
    title: "Privacy statement",
    updated: "Last updated: 30 December 2026",
    intro:
      "This statement explains which personal data this website processes, why, and what your rights are.",
    controllerTitle: "Who is responsible",
    controllerText:
      "Mehmet Şimşek is responsible for the personal data processed through msimsek.nl.",
    businessNameLabel: "Business name",
    emailLabel: "Email",
    vatLabel: "VAT",
    contactLink: "Send a privacy question or request",
    sections: [
      {
        title: "What data is processed, and why",
        items: [
          "Contact form: your name, email address, company (optional) and message. These are used to answer you and, if relevant, to prepare a proposal or agreement.",
          "IP address: used for a short time to limit how often the contact form can be sent, which protects it against abuse. The hosting provider also processes technical data, such as IP addresses, to deliver and secure the website.",
        ],
      },
      {
        title: "Legal basis",
        paragraphs: [
          "Your message is processed because it is needed to take steps at your request before a possible agreement, or because of the legitimate interest in answering questions. Technical data is processed because of the legitimate interest in keeping the website secure and available.",
        ],
      },
      {
        title: "How long data is kept",
        items: [
          "Messages that do not lead to an assignment are deleted no later than 12 months after the last contact.",
          "If you become a client, data needed for the administration is kept for as long as the law requires.",
          "The IP-based limit on the contact form works per hour, and its data expires automatically soon afterwards.",
        ],
      },
      {
        title: "Who receives data",
        paragraphs: [
          "Your data is not sold. These service providers process data to make the website and email work:",
        ],
        items: [
          "Vercel: website hosting",
          "Resend: sending contact form messages by email",
          "Upstash: limiting contact form use",
          "Google (Gmail): receiving and storing email",
        ],
      },
      {
        title: "Data outside the European Economic Area",
        paragraphs: [
          "Some of these providers are based in the United States or may process data there. Such transfers must be covered by a safeguard under the GDPR, such as an adequacy decision or standard contractual clauses.",
        ],
      },
      {
        title: "Cookies",
        paragraphs: [
          "This website does not use advertising or analytics cookies.",
        ],
      },
      {
        title: "Your rights",
        paragraphs: [
          "You can ask to see, correct, delete or transfer your data, or to limit its use. You can also object to its use. You will receive a response within one month.",
          "If you are not satisfied, you can file a complaint with the Dutch Data Protection Authority (Autoriteit Persoonsgegevens) or the authority in your own country.",
        ],
      },
    ],
  },
  tr: {
    title: "Gizlilik bildirimi",
    updated: "Son güncelleme: 30 Aralık 2026",
    intro:
      "Bu bildirim, web sitesinin hangi kişisel verileri neden işlediğini ve haklarınızı açıklar.",
    controllerTitle: "Veri sorumlusu",
    controllerText:
      "msimsek.nl üzerinden işlenen kişisel verilerden Mehmet Şimşek sorumludur.",
    businessNameLabel: "İşletme adı",
    emailLabel: "E-posta",
    vatLabel: "KDV (VAT)",
    contactLink: "Gizlilikle ilgili soru veya talep gönderin",
    sections: [
      {
        title: "Hangi veriler neden işlenir?",
        items: [
          "İletişim formu: adınız, e-posta adresiniz, şirketiniz (isteğe bağlı) ve mesajınız. Bu veriler size yanıt vermek ve gerekirse teklif veya sözleşme hazırlamak için kullanılır.",
          "IP adresi: iletişim formunun kötüye kullanılmasını önlemek amacıyla gönderim sayısını sınırlamak için kısa süreyle kullanılır. Barındırma sağlayıcısı da siteyi sunmak ve korumak için IP adresi gibi teknik verileri işler.",
        ],
      },
      {
        title: "Hukuki dayanak",
        paragraphs: [
          "Mesajınız, olası bir sözleşmeden önce talebiniz üzerine gerekli adımları atmak veya soruları yanıtlamaya yönelik meşru menfaat kapsamında işlenir. Teknik veriler, sitenin güvenliğini ve erişilebilirliğini sağlamaya yönelik meşru menfaat kapsamında işlenir.",
        ],
      },
      {
        title: "Veriler ne kadar süre saklanır?",
        items: [
          "Bir işe dönüşmeyen mesajlar, son iletişimden en geç 12 ay sonra silinir.",
          "Müşterim olmanız durumunda, idari kayıtlar için gereken veriler yasaların gerektirdiği süre boyunca saklanır.",
          "İletişim formundaki IP adresine dayalı sınırlama saatlik çalışır ve verileri kısa süre sonra otomatik olarak silinir.",
        ],
      },
      {
        title: "Verileri kimler alır?",
        paragraphs: [
          "Verileriniz satılmaz. Aşağıdaki hizmet sağlayıcılar, sitenin ve e-postanın çalışması için veri işler:",
        ],
        items: [
          "Vercel: web sitesi barındırma",
          "Resend: iletişim formu mesajlarını e-postayla gönderme",
          "Upstash: iletişim formu kullanımını sınırlama",
          "Google (Gmail): e-postaları alma ve saklama",
        ],
      },
      {
        title: "Avrupa Ekonomik Alanı dışındaki veriler",
        paragraphs: [
          "Bu sağlayıcılardan bazıları Amerika Birleşik Devletleri merkezlidir veya verileri orada işleyebilir. Bu aktarımların, yeterlilik kararı veya standart sözleşme maddeleri gibi GDPR kapsamındaki bir güvenceye dayanması gerekir.",
        ],
      },
      {
        title: "Çerezler",
        paragraphs: ["Bu site reklam veya analiz çerezleri kullanmaz."],
      },
      {
        title: "Haklarınız",
        paragraphs: [
          "Verilerinizi görmeyi, düzeltilmesini, silinmesini, aktarılmasını veya kullanımının sınırlandırılmasını talep edebilirsiniz. Verilerinizin kullanımına itiraz da edebilirsiniz. Bir ay içinde yanıt alırsınız.",
          "Yanıttan memnun kalmazsanız Hollanda Veri Koruma Kurumuna (Autoriteit Persoonsgegevens) veya kendi ülkenizdeki yetkili kuruma şikayette bulunabilirsiniz.",
        ],
      },
    ],
  },
};
