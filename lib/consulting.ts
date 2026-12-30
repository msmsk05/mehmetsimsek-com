import type { Locale } from "@/lib/i18n";

type Offer = {
  title: string;
  description: string;
  problem: string;
  results: string[];
};

type ConsultingContent = {
  eyebrow: string;
  title: string;
  intro: string;
  delivery: string;
  cta: string;
  trainingCta: string;
  offersTitle: string;
  resultsLabel: string;
  offers: Offer[];
  stepsTitle: string;
  steps: { title: string; description: string }[];
  workTitle: string;
  workIntro: string;
  work: { title: string; description: string; href: string }[];
  closingTitle: string;
  closingText: string;
};

export const consultingContent: Record<Locale, ConsultingContent> = {
  en: {
    eyebrow: "Consulting",
    title: "AI consulting with a clear scope and a useful result",
    intro:
      "I help teams check, plan and build generative AI systems on Microsoft Azure and Google Cloud. Each engagement starts with a specific question and ends with something your team can use.",
    delivery: "Remote or at your location, in English or Turkish.",
    cta: "Discuss a project",
    trainingCta: "See training",
    offersTitle: "Which situation is closest to yours?",
    resultsLabel: "What you receive",
    offers: [
      {
        title: "RAG & Agent Evaluation Review",
        description:
          "An independent check of an AI assistant or agent you already have, to find out where it fails and what to improve first.",
        problem:
          "Our AI assistant looked good in the demo, but people do not trust its answers.",
        results: [
          "A test set based on your own use cases",
          "Findings on retrieval, agent behavior and answer quality",
          "A prioritized list of improvements",
          "A walkthrough of the results with your team",
        ],
      },
      {
        title: "RAG or Agent Proof of Concept",
        description:
          "A small working system on your own data and cloud platform, built to answer one question: is this worth taking further?",
        problem:
          "We have a concrete idea, but we want evidence before we invest more.",
        results: [
          "A working prototype for one agreed use case",
          "The source code and an architecture overview",
          "Measured results against agreed success criteria",
          "A recommendation to continue, change or stop",
        ],
      },
      {
        title: "AI Opportunity Scan",
        description:
          "A short, structured look at where AI could help your organization, and where it is not the right tool.",
        problem:
          "We have many AI ideas and do not know where to begin.",
        results: [
          "Conversations with the people who do the work",
          "A ranked list of use cases by value and feasibility",
          "The main data, security and governance risks",
          "A practical plan for the first use case",
        ],
      },
    ],
    stepsTitle: "How it works",
    steps: [
      {
        title: "Introductory call",
        description:
          "You explain the problem. I tell you whether I can help and which starting point fits.",
      },
      {
        title: "Written scope",
        description:
          "You receive the goal, activities, results, planning and price in writing before any work starts.",
      },
      {
        title: "Work and handover",
        description:
          "I share progress along the way and hand over the results so your team can continue without me.",
      },
    ],
    workTitle: "See how I work",
    workIntro:
      "These demonstration projects use fictional company data, and their source code is public.",
    work: [
      {
        title: "Enterprise RAG Knowledge Assistant",
        description: "Answers questions from company documents and shows its sources.",
        href: "/projects/enterprise-rag-platform",
      },
      {
        title: "Customer AI Assistant",
        description: "A support assistant designed not to invent order information.",
        href: "/projects/customer-ai-assistant",
      },
      {
        title: "How to Evaluate an Agentic RAG System",
        description: "The evaluation approach behind the review, explained in detail.",
        href: "/blog/agentic-rag-evaluation",
      },
    ],
    closingTitle: "Not sure which one fits?",
    closingText:
      "Describe your situation in a few sentences and I will suggest a sensible first step.",
  },
  tr: {
    eyebrow: "Danışmanlık",
    title: "Kapsamı net, sonucu işe yarar yapay zeka danışmanlığı",
    intro:
      "Microsoft Azure ve Google Cloud üzerinde üretken yapay zeka sistemlerini değerlendirmenize, planlamanıza ve geliştirmenize yardımcı oluyorum. Her çalışma belirli bir soruyla başlar ve ekibinizin kullanabileceği bir sonuçla biter.",
    delivery: "Uzaktan veya kurumunuzda, Türkçe ya da İngilizce.",
    cta: "Projenizi görüşelim",
    trainingCta: "Eğitimleri inceleyin",
    offersTitle: "Hangi durum size daha yakın?",
    resultsLabel: "Elinize ne geçer",
    offers: [
      {
        title: "RAG ve Yapay Zeka Ajanı Değerlendirmesi",
        description:
          "Mevcut yapay zeka asistanınızı veya ajanınızı bağımsız olarak inceler, nerede hata yaptığını ve önce neyin düzeltilmesi gerektiğini belirlerim.",
        problem:
          "Yapay zeka asistanımız demoda iyiydi, ama kullanıcılar yanıtlarına güvenmiyor.",
        results: [
          "Kendi kullanım senaryolarınıza dayanan bir test seti",
          "Bilgi getirme, ajan davranışı ve yanıt kalitesi hakkında bulgular",
          "Önceliklendirilmiş iyileştirme listesi",
          "Sonuçların ekibinizle birlikte değerlendirilmesi",
        ],
      },
      {
        title: "RAG veya Ajan Kavram Kanıtı (PoC)",
        description:
          "Kendi verileriniz ve bulut platformunuz üzerinde çalışan küçük bir sistem kurarak tek bir soruya yanıt ararız: Bu fikir devam etmeye değer mi?",
        problem:
          "Somut bir fikrimiz var, ama daha fazla yatırım yapmadan önce kanıt görmek istiyoruz.",
        results: [
          "Üzerinde anlaşılan tek bir senaryo için çalışan prototip",
          "Kaynak kod ve mimari özet",
          "Belirlenen başarı ölçütlerine göre ölçülmüş sonuçlar",
          "Devam etme, değiştirme veya durdurma önerisi",
        ],
      },
      {
        title: "Yapay Zeka Fırsat Analizi",
        description:
          "Yapay zekanın kurumunuza nerede fayda sağlayabileceğini ve nerede doğru araç olmadığını gösteren kısa ve düzenli bir çalışma.",
        problem:
          "Yapay zeka için çok fikrimiz var, ama nereden başlayacağımızı bilmiyoruz.",
        results: [
          "İşi yapan kişilerle görüşmeler",
          "Değer ve uygulanabilirliğe göre sıralanmış kullanım senaryoları",
          "Başlıca veri, güvenlik ve yönetişim riskleri",
          "İlk senaryo için uygulanabilir bir plan",
        ],
      },
    ],
    stepsTitle: "Nasıl çalışıyoruz?",
    steps: [
      {
        title: "Tanışma görüşmesi",
        description:
          "Siz sorunu anlatırsınız. Ben de yardımcı olup olamayacağımı ve hangi başlangıcın uygun olduğunu söylerim.",
      },
      {
        title: "Yazılı kapsam",
        description:
          "Çalışma başlamadan önce hedefi, yapılacakları, teslim edilecek sonuçları, takvimi ve fiyatı yazılı olarak alırsınız.",
      },
      {
        title: "Çalışma ve devir",
        description:
          "Süreç boyunca gelişmeleri paylaşır, sonuçları ekibinizin bensiz devam edebileceği şekilde devrederim.",
      },
    ],
    workTitle: "Çalışmalarımdan örnekler",
    workIntro:
      "Bu demo projelerde kurgusal şirket verileri kullanılmıştır ve kaynak kodları herkese açıktır. Sayfalar İngilizcedir.",
    work: [
      {
        title: "Kurumsal RAG Bilgi Asistanı",
        description: "Şirket belgelerinden yanıt verir ve kaynaklarını gösterir.",
        href: "/projects/enterprise-rag-platform",
      },
      {
        title: "Müşteri Destek Asistanı",
        description: "Sipariş bilgisi uydurmayacak şekilde tasarlanmış bir destek asistanı.",
        href: "/projects/customer-ai-assistant",
      },
      {
        title: "Ajan Tabanlı RAG Sistemleri Nasıl Değerlendirilir?",
        description: "Değerlendirme çalışmasının dayandığı yaklaşımı ayrıntılı anlatan yazı.",
        href: "/blog/agentic-rag-evaluation",
      },
    ],
    closingTitle: "Hangisinin uygun olduğundan emin değil misiniz?",
    closingText:
      "Durumunuzu birkaç cümleyle anlatın, size mantıklı bir ilk adım önereyim.",
  },
};
