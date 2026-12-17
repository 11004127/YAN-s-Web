/* =========================================================
   書櫃資料 BOOKSHELF DATA
   ---------------------------------------------------------
   這個檔案可以用後台 admin/index.html 自動產生，
   也可以直接手動編輯。
   ========================================================= */
const BOOK_CATEGORIES = [
  { id: 'mind',      zh: '心理與成長', en: 'Mind & Growth' },
  { id: 'lifestyle', zh: '生活風格',   en: 'Lifestyle' },
  { id: 'animals',   zh: '動物',       en: 'Animals' },
  { id: 'fiction',   zh: '小說',       en: 'Fiction' },
];

const BOOKS = [
  { title: '我的咖啡生活提案', category: 'lifestyle', title_en: "Le café, c'est pas sorcier", author: '米凱勒．奇多 Mickaël Guidot', year: 2026,
    note: '用大量插圖講咖啡：從產地、烘焙、研磨到各種沖煮方式，像一本很好翻的咖啡圖解百科。',
    note_en: 'Coffee explained through illustrations, from origins and roasting to grinding and brewing. An easy-to-browse visual guide.' },
  { title: 'Good Vibes, Good Life', category: 'mind', author: 'Vex King', year: 2026, isbn: '9781788171823',
    note: '關於自我照顧和愛自己，提醒自己把負面情緒慢慢轉成正向的力量。',
    note_en: 'On self-love and self-care, and slowly turning negative feelings into something that moves you forward.' },
  { title: 'I Used to Have a Plan', category: 'mind', subtitle: 'But Life Had Other Ideas', author: 'Alessandra Olanow', year: 2026, isbn: '9780062973627',
    note: '插畫家用簡單的圖和短短的句子，陪人走過失落和焦慮。很適合睡前翻幾頁。',
    note_en: 'An illustrator’s simple drawings and short notes on getting through loss and anxiety. Good for a few pages before bed.' },
  { title: 'Rewire 神經可塑性', category: 'mind', subtitle: '用神經科學突破行為模式迴圈，終結焦慮、恐慌和憂鬱，實現最佳的心理健康', title_en: 'Rewire', author: 'Nicole Vignola', year: 2026,
    note: '神經科學家解釋大腦怎麼被重複的想法塑形，再教你用練習慢慢改寫焦慮的迴圈。',
    note_en: 'A neuroscientist explains how repeated thoughts shape the brain, and how to practice rewriting anxious loops.' },
  { title: '麻吉太郎，可愛是一種超能力', category: 'animals', subtitle: '一隻癱瘓貓如何療癒了全世界？', title_en: 'Majutaro: Cuteness Is a Superpower', author: '捏捏', year: 2026,
    note: '一隻沒人看好的癱瘓小貓，被接回家細心照顧，後來成了療癒很多人的網路明星。',
    note_en: 'A paralyzed kitten few expected to survive is taken home and cared for, and grows into an online star who comforts many people.' },
  { title: '寂寞糖衣', category: 'fiction', title_en: 'Sugar-Coated Loneliness', author: '央央', year: 2026,
    note: '車禍失憶的高中女生，總覺得別人口中完美的生活不是自己的，直到遇見一個心裡已經住著別人的男孩。',
    note_en: 'After losing her memory in an accident, a high-school girl feels the perfect life others describe isn’t hers, until she meets a boy whose heart belongs to someone else.' },
];
