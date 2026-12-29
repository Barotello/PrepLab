import { Lesson } from "../model/lesson";
import { Participant } from "../model/participant";
import { SkillArea } from "../model/skillArea";
import { SkillProgress } from "../model/skillProgress";

// Example session shown on the landing page. Deniz and the team are fictional.
export const participants: Participant[] = [
    { name: "Efe", photo: 0 },
    { name: "Deniz", photo: 1, isTalking: true },
    { name: "Arda", photo: 2 },
    { name: "Elif", photo: 3 },
    { name: "İpek", photo: 4 },
    { name: "Kerem", photo: 5 },
    { name: "Ada", photo: 6 },
    { name: "Can", photo: 7 },
];

export const deniz = participants[1];

export const strengths: SkillProgress[] = [
    { name: "Dinleme", current: 91, goal: 97 },
    { name: "Çözüm odaklılık", current: 85, goal: 94 },
    { name: "Grup uyumu", current: 77, goal: 89 },
];

export const growthAreas: SkillProgress[] = [
    { name: "Öncelik belirleme", current: 68, goal: 85 },
    { name: "Stratejik planlama", current: 60, goal: 80 },
    { name: "Zamanı verimli kullanma", current: 54, goal: 77 },
];

export const skillAreas: SkillArea[] = [
    {
        title: "Özgüven ve kendini ifade etme",
        label: "İfade",
        comment: "İki kampüsle başlama fikrini kısa ve anlaşılır biçimde ifade ettin. Farklı bir görüşü dile getirirken önerinin gerekçesini de paylaştın.",
        skills: [
            { name: "Anlatım netliği", level: 83 },
            { name: "Beden dili ve duruş", level: 74 },
            { name: "Risk alma ve inisiyatif", level: 77 },
            { name: "Özgüven ve özsaygı", level: 71 },
        ],
    },
    {
        title: "İletişim ve dinleme",
        label: "İletişim",
        comment: "Efe’nin dile getirdiği iş yükünü önerine dahil ettin. Destek ekibinin günde kaç talebe yetişebileceğini de sorarak kararı netleştirebilirsin.",
        skills: [
            { name: "Dinleme", level: 91 },
            { name: "Sözlü ifade ve diyalog", level: 82 },
            { name: "Empati ve duyarlılık", level: 84 },
            { name: "Soru sorma ve açıklık arama", level: 74 },
        ],
    },
    {
        title: "Problem çözme ve yaratıcılık",
        label: "Çözüm",
        comment: "Küçük bir deneme önererek ekibe bir seçenek daha sundun. Bu sayede uygulamanın destek ihtiyacını daha az kullanıcıyla ölçmek mümkün hale geldi.",
        skills: [
            { name: "Çözüm odaklılık", level: 85 },
            { name: "Yaratıcılık ve yenilik", level: 76 },
            { name: "Kararlılık ve dayanıklılık", level: 71 },
            { name: "Esneklik", level: 81 },
        ],
    },
    {
        title: "Takım çalışması ve iş birliği",
        label: "İş birliği",
        comment: "Uygulamayı hızla açmak isteyenlerle destek kapasitesini düşünenlerin ortaklaşabileceği bir yol buldun. Sıradaki adım, görevleri birlikte dağıtmak.",
        skills: [
            { name: "Grup uyumu", level: 77 },
            { name: "Ortak sorumluluk", level: 69 },
            { name: "İkna ve etkileme", level: 79 },
            { name: "Ortak hedefler doğrultusunda çalışma", level: 81 },
        ],
    },
    {
        title: "Liderlik ve sorumluluk",
        label: "Liderlik",
        comment: "Tartışmayı iki kampüste deneme seçeneğine taşıdın. Karar öncesinde henüz söz almayan kişilerin de görüşünü alabilirsin.",
        skills: [
            { name: "Yönlendirme ve rehberlik", level: 65 },
            { name: "Başkalarını motive etme", level: 71 },
            { name: "Çatışma yönetimi", level: 74 },
            { name: "Vizyon sunma", level: 62 },
        ],
    },
    {
        title: "Analitik düşünme ve karar verme",
        label: "Analiz",
        comment: "Destek ekibinin kapasitesiyle kampüs sayısı arasındaki ilişkiyi fark ettin. İkinci aşamaya geçmek için ölçülebilir bir eşik belirleyebilirsin.",
        skills: [
            { name: "Olguları analiz etme", level: 74 },
            { name: "Stratejik planlama", level: 60 },
            { name: "Ayrıntılara dikkat", level: 66 },
            { name: "Bilgiyi uygulamada kullanma", level: 79 },
        ],
    },
    {
        title: "Zaman ve stres yönetimi",
        label: "Zaman",
        comment: "Tartışma süresinin çoğu seçeneklere ayrıldı. Son birkaç dakikayı kararın özeti, sorumluluklar ve takip tarihi için ayırmayı deneyebilirsin.",
        skills: [
            { name: "Zamanı verimli kullanma", level: 54 },
            { name: "Stres altında performans", level: 76 },
            { name: "Öncelik belirleme", level: 68 },
            { name: "Disiplin ve tutarlılık", level: 67 },
        ],
    },
];

export const lessons: Lesson[] = [
    {
        title: "Başarı ölçütünü belirle",
        description: "İki kampüsteki denemenin işe yaradığını nasıl anlarsın? Destek ekibinin yükünü gösterecek bir ölçüt seç.",
        exercise: "“Diğer kampüslere geçebiliriz, çünkü…” cümlesini ölçülebilir bir sonuçla tamamla.",
    },
    {
        title: "Önceliklerini sırala",
        description: "Destek ekibinin zamanı kısıtlı. Kullanıcı sayısı, yanıt süresi ve çözülemeyen talepler arasından önce hangisini incelersin?",
        exercise: "İlk sıraya koyduğun ölçütün ekip kararını nasıl değiştireceğini bir cümleyle anlat.",
    },
    {
        title: "Kararını ekiple paylaş",
        description: "Deneme sonunda başvuru sayısı arttı ve destek ekibinin yanıt süresi uzadı. Diğer kampüslere açılma kararını gözden geçir.",
        exercise: "Kararını, dayandığı veriyi ve bir sonraki adımı 30 saniyede sesli olarak ifade et.",
    },
];
