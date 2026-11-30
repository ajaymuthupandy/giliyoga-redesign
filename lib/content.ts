export const navigation = [
  { label: "Home", id: "home" },
  { label: "Classes", id: "classes" },
  { label: "Styles", id: "class-styles" },
  { label: "Teachers", id: "teachers" },
  { label: "Stay", id: "stay" },
  { label: "Reviews", id: "reviews" },
  { label: "FAQ", id: "faq" },
  { label: "Contact", id: "contact" },
] as const;

export type SectionId = (typeof navigation)[number]["id"];

export const classPasses = [
  { id: "single", name: "Single class", price: "200k IDR", note: "Per person · cash and card accepted" },
  { id: "three", name: "3-class card", price: "550k IDR", note: "Not shareable or refundable" },
  { id: "five", name: "5-class card", price: "875k IDR", note: "Not shareable or refundable" },
  { id: "ten", name: "10-class card", price: "1.6 million IDR", note: "Not shareable or refundable" },
  { id: "local", name: "Local price", price: "100k IDR", note: "Per class" },
  { id: "private", name: "Private class", price: "1 million IDR", note: "For up to four guests" },
] as const;

export const timetable = [
  ["Monday", "Sunrise Flow", "Vinyasa"],
  ["Tuesday", "Sunrise Flow", "Yin"],
  ["Wednesday", "Sunrise Flow", "Hatha"],
  ["Thursday", "Sunrise Flow", "Yin"],
  ["Friday", "Sunrise Flow", "Vinyasa"],
  ["Saturday", "Sunrise Flow", "Yin"],
  ["Sunday", "Rest", "Hatha Flow"],
] as const;

export const classStyles = [
  {
    name: "Sunrise Flow",
    summary: "Our signature class. An energising and grounding flow, coordinating movement with breath to gently awaken body and mind.",
    detail: "A gentle warm-up, meditation and a flowing, playful asana sequence to refresh, restore and rebalance for a new day.",
  },
  {
    name: "Vinyasa",
    summary: "A dynamic class of energetic, fluid sequences inspired by the ocean waves that shape our island home.",
    detail: "Move through sun salutations and breath-led shapes, building warmth before ending with deep rest.",
  },
  {
    name: "Yin / Restorative",
    summary: "Simple, gentle supported postures are held for several minutes, allowing body and breath to slow down and soften.",
    detail: "Blocks, bolsters and blankets support a grounded practice of stillness, release and deep rest.",
  },
  {
    name: "Hatha",
    summary: "A traditional and grounding practice focussed on balance in the breath, body and mind.",
    detail: "Release tension, build inner strength and calm the nervous system by connecting deeply with the breath.",
  },
] as const;

export const teachers = [
  {
    name: "Jenny",
    image: "/media/jenny.webp",
    alt: "Jenny seated in meditation",
    short: "Yoga teacher, life coach and nervous system practitioner from the UK with over a decade of teaching experience.",
    bio: [
      "Her classes blend mindful movement, breathwork, meditation and deep relaxation, alongside everything she has learnt through years of studying Yoga, nervous system regulation, trauma-informed practice and coaching.",
      "She creates a space where every body feels welcome, whether you are stepping onto the mat for the first time or have been practising for years.",
      "Jenny believes Yoga is not about how flexible you are, but how you feel when you leave the room. Her intention is for everyone to walk away feeling calmer, lighter, more grounded and more at home in themselves.",
    ],
  },
  {
    name: "Chandra",
    image: "/media/chandra.webp",
    alt: "Chandra seated in the tropical garden",
    short: "Chandra first stepped into a yoga class in 2005, and it quickly became a space for her to explore the many layers of herself.",
    bio: [
      "From that moment, yoga became an essential part of her life.",
      "Teaching full time for over a decade, Chandra’s classes combine mindful movement, traditional yoga asanas and longer-held poses to create a practice that is accessible and deeply grounding.",
      "She believes yoga should be simple, inclusive and a way for anyone, regardless of experience, to connect with themselves.",
    ],
  },
] as const;

export const reviews = [
  {
    name: "Shakti",
    quote: "Absolutely magical... The atmosphere was sublime: peace and tranquillity surrounding the whole area and a little garden with all the natural sounds guided us through the lesson. The teacher was patient and kind, helping us with every position trying to improve our form. It was an experience everybody should try on Gili!",
  },
  {
    name: "Sarah",
    quote: "What a yoga shala. Very special place to practice in. And led by beautiful teachers. The teacher was so loving and welcoming from the moment I entered. She has a beautiful aura and is very supportive to those she guides throughout the class. You must go!",
  },
  {
    name: "Evelyn",
    quote: "Lovely yoga studio with a beautiful shala. Definitely one of my favorite places on Gili T.",
  },
  {
    name: "Nina",
    quote: "Absolutely amazing yoga here, if I could, I would come every single day.",
  },
  {
    name: "Karena",
    quote: "The facilities are beautiful but most of all, their yoga classes were the best I've done. I felt safe to relax and unwind there... will definitely be back soon!",
  },
] as const;

export const faqs = [
  {
    question: "Class prices & multi-class cards",
    answer: "A single class is 200k IDR. Class cards are 550k for 3 classes, 875k for 5 and 1.6 million IDR for 10. The local price is 100k per class. Private classes are 1 million IDR. Cards are not shareable or refundable. Cash and card are accepted.",
  },
  {
    question: "Do we need to book in advance?",
    answer: "There is no need to book a regular class. Sign in at the front office 10 minutes before it begins. For a private class, visit or message us at least one day in advance to organise a time.",
  },
  {
    question: "Do you provide equipment?",
    answer: "We provide mats, blocks, bolsters and straps. Bring a small towel if you like, and a sarong or blanket can be nice for savasana. Filtered water is available, so remember your reusable bottle.",
  },
  {
    question: "I’ve never tried yoga before",
    answer: "Our classes are tailored to every level. Teachers explain and demonstrate poses, offer options and provide props for comfort. Tell the teacher if it is your first class or if you have any injuries.",
  },
  {
    question: "What can I expect in class?",
    answer: "After signing in, settle onto your mat with two blocks and a strap. Classes usually begin quietly, followed by gentle warm-ups and a breath-led sequence. You can rest at any point. We slow down towards the end and finish with savasana.",
  },
  {
    question: "What should I wear?",
    answer: "Something stretchy or loose and comfortable is ideal. You do not need the perfect workout outfit.",
  },
  {
    question: "Private classes & group bookings",
    answer: "Private classes cost 1 million IDR for up to four guests and can be customised to your experience and preferences. For larger groups, email info@giliyoga.com for a quote. Please arrange private sessions at least one day in advance.",
  },
] as const;
