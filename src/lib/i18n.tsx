"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { Bilingual, Lang } from "./types";

type Dict = Record<string, Bilingual>;

const dictionary: Dict = {
  appName: { tr: "YÖS 2026 Matematik", en: "YÖS 2026 Math" },
  tagline: {
    tr: "Tam puan için tek uygulama",
    en: "The only app you need for a full score",
  },
  navHome: { tr: "Ana Sayfa", en: "Home" },
  navLessons: { tr: "Dersler", en: "Lessons" },
  navPractice: { tr: "Denemeler", en: "Practice" },
  navExam: { tr: "Sınav Simülasyonu", en: "Exam Simulation" },
  navFormulas: { tr: "Formüller", en: "Formulas" },
  navBookmarks: { tr: "Yıldızlı Sorular", en: "Bookmarks" },
  navWrong: { tr: "Yanlışlarım", en: "Wrong Answers" },
  navSessions: { tr: "Geçmiş", en: "History" },
  navContact: { tr: "İletişim", en: "Contact" },

  contactTitle: { tr: "Bize Ulaşın", en: "Contact Us" },
  contactCredit: { tr: "made with ❤️ by Aria", en: "made with ❤️ by Aria" },
  contactDesc: { 
    tr: "Görüş, öneri ve destek için bizimle iletişime geçebilirsiniz.", 
    en: "You can contact us for feedback, suggestions, and support." 
  },

  homeHeroTitle: {
    tr: "YÖS 2026 Matematik'e Tam Hazırlık",
    en: "Full Preparation for YÖS 2026 Math",
  },
  homeHeroSub: {
    tr: "Tüm konular, yüzlerce soru, 40 tam sınav denemesi, formüller ve sınav simülasyonu. Türkçe veya İngilizce öğren.",
    en: "All topics, hundreds of questions, 40 full mock exams, formulas and exam simulation. Learn in Turkish or English.",
  },
  startNow: { tr: "Hemen Başla", en: "Start Now" },
  browseLessons: { tr: "Dersleri İncele", en: "Browse Lessons" },

  statsQuestions: { tr: "Soru", en: "Questions" },
  statsTests: { tr: "Deneme", en: "Tests" },
  statsExams: { tr: "Tam Sınav", en: "Full Exams" },
  statsFormulas: { tr: "Formül", en: "Formulas" },

  lessonsTitle: { tr: "Dersler ve Konular", en: "Lessons & Topics" },
  lessonsSub: {
    tr: "YÖS 2026 müfredatına göre dört ana matematik dersi.",
    en: "Four core math lessons following the YÖS 2026 syllabus.",
  },
  startPractice: { tr: "Pratik Yap", en: "Practice" },
  viewFormulas: { tr: "Formüller", en: "Formulas" },

  practiceTitle: { tr: "Denemeler ve Pratik Testler", en: "Tests & Practice" },
  practiceSub: {
    tr: "Konu bazlı ve karışık testler. Birini seçip zamanlı çöz.",
    en: "Topic-based and mixed tests. Pick one and solve with a timer.",
  },
  practiceTab: { tr: "Konu Testleri", en: "Topic Tests" },
  mixedTab: { tr: "Karışık Testler", en: "Mixed Tests" },

  examTitle: { tr: "YÖS Sınav Simülasyonu", en: "YÖS Exam Simulation" },
  examSub: {
    tr: "Gerçek sınav gibi: zamanlayıcı, tam sınav veya özel seçim.",
    en: "Just like the real exam: timer, full exam or custom selection.",
  },
  fullExam: { tr: "Tam YÖS Sınavı", en: "Full YÖS Exam" },
  customExam: { tr: "Özel Sınav", en: "Custom Exam" },
  chooseLessons: { tr: "Dersleri Seç", en: "Choose Lessons" },
  numQuestions: { tr: "Soru Sayısı", en: "Number of Questions" },
  duration: { tr: "Süre", en: "Duration" },
  startExam: { tr: "Sınavı Başlat", en: "Start Exam" },
  fullExamDesc: {
    tr: "40 soruluk tam sınav, 100 dakika. 40 farklı deneme arasından seç.",
    en: "40-question full exam, 100 minutes. Choose from 40 different sheets.",
  },

  formulasTitle: { tr: "Formül Özeti", en: "Formula Summary" },
  formulasSub: {
    tr: "Her ders için tüm formüller. PDF veya PNG olarak dışa aktar.",
    en: "All formulas per lesson. Export as PDF or PNG.",
  },
  exportPdf: { tr: "PDF İndir", en: "Download PDF" },
  exportPng: { tr: "PNG İndir", en: "Download PNG" },
  printFriendly: { tr: "Yazdırılabilir", en: "Printable" },

  bookmarksTitle: { tr: "Yıldızlı Sorular", en: "Bookmarked Questions" },
  bookmarksEmpty: {
    tr: "Henüz yıldızlı soru yok. Soruları çözerken yıldızlayabilirsin.",
    en: "No bookmarks yet. Star questions while solving.",
  },

  wrongTitle: { tr: "Yanlış Yaptıklarım", en: "My Wrong Answers" },
  wrongEmpty: {
    tr: "Henüz yanlışın yok. Harika! Her soruyu doğru çözüyorsun.",
    en: "No wrong answers yet. Great! You solve everything correctly.",
  },
  clearAll: { tr: "Tümünü Temizle", en: "Clear All" },

  sessionsTitle: { tr: "Tamamladığım Sınavlar", en: "Completed Sessions" },
  sessionsEmpty: {
    tr: "Henüz sınav tamamlamadın. Bir deneme başlat!",
    en: "No sessions yet. Start a test!",
  },
  score: { tr: "Puan", en: "Score" },
  accuracy: { tr: "Başarı", en: "Accuracy" },
  time: { tr: "Süre", en: "Time" },
  review: { tr: "İncele", en: "Review" },
  delete: { tr: "Sil", en: "Delete" },

  langToggle: { tr: "EN", en: "TR" },
  difficulty: { tr: "Zorluk", en: "Difficulty" },
  topic: { tr: "Konu", en: "Topic" },
  bookmark: { tr: "Yıldızla", en: "Bookmark" },
  bookmarked: { tr: "Yıldızlı", en: "Bookmarked" },
  showSolution: { tr: "Çözümü Göster", en: "Show Solution" },
  next: { tr: "Sonraki", en: "Next" },
  prev: { tr: "Önceki", en: "Previous" },
  submit: { tr: "Bitir", en: "Submit" },
  question: { tr: "Soru", en: "Question" },
  of: { tr: "/", en: "/" },
  result: { tr: "Sonuç", en: "Result" },
  correct: { tr: "Doğru", en: "Correct" },
  wrong: { tr: "Yanlış", en: "Wrong" },
  unanswered: { tr: "Boş", en: "Empty" },
  yourAnswer: { tr: "Cevabın", en: "Your answer" },
  correctAnswer: { tr: "Doğru cevap", en: "Correct answer" },
  backToHome: { tr: "Ana Sayfaya Dön", en: "Back Home" },
  retry: { tr: "Tekrar Dene", en: "Retry" },
  min: { tr: "dk", en: "min" },
  sec: { tr: "sn", en: "s" },
  exportQuestions: { tr: "Soruları PDF İndir", en: "Export Questions PDF" },
  loading: { tr: "Yükleniyor...", en: "Loading..." },
  lesson: { tr: "Ders", en: "Lesson" },
  questionsCount: { tr: "soru", en: "questions" },
  loadingData: {
    tr: "Soru bankası hazırlanıyor...",
    en: "Preparing the question bank...",
  },
  noQuestions: {
    tr: "Bu test için soru bulunamadı.",
    en: "No questions found for this test.",
  },
  solved: { tr: "Çözüldü", en: "Solved" },
  notSolved: { tr: "Çözülmedi", en: "Not solved" },
  fullMark: {
    tr: "Tebrikler! Tam puan.",
    en: "Congratulations! Full score.",
  },
  goodJob: {
    tr: "Çok iyi! Biraz daha çalış.",
    en: "Good job! Keep practicing.",
  },
  needWork: {
    tr: "Daha çok çalışmana gerek var.",
    en: "You need more practice.",
  },
};

const LangContext = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => Bilingual;
  pick: <T>(b: Bilingual) => string;
}>({
  lang: "tr",
  setLang: () => {},
  t: () => ({ tr: "", en: "" }),
  pick: (b) => b.tr,
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("tr");

  useEffect(() => {
    const saved = localStorage.getItem("yos-lang") as Lang | null;
    if (saved === "tr" || saved === "en") setLangState(saved);
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("yos-lang", l);
  };

  const t = (key: string): Bilingual => dictionary[key] ?? { tr: key, en: key };
  const pick = (b: Bilingual) => (lang === "tr" ? b.tr : b.en);

  return (
    <LangContext.Provider value={{ lang, setLang, t, pick }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
