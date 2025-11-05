// Comprehensive Bible search data
export interface BibleVerse {
  book: string;
  chapter: number;
  verse: number;
  text: string;
}

export const bibleVerses: BibleVerse[] = [
  // Genesis
  { book: "Genesis", chapter: 1, verse: 1, text: "In the beginning God created the heavens and the earth." },
  { book: "Genesis", chapter: 1, verse: 3, text: "And God said, 'Let there be light,' and there was light." },
  { book: "Genesis", chapter: 1, verse: 27, text: "So God created mankind in his own image, in the image of God he created them; male and female he created them." },
  
  // Psalms
  { book: "Psalm", chapter: 23, verse: 1, text: "The Lord is my shepherd, I lack nothing." },
  { book: "Psalm", chapter: 23, verse: 4, text: "Even though I walk through the darkest valley, I will fear no evil, for you are with me; your rod and your staff, they comfort me." },
  { book: "Psalm", chapter: 46, verse: 10, text: "Be still, and know that I am God; I will be exalted among the nations, I will be exalted in the earth." },
  { book: "Psalm", chapter: 119, verse: 105, text: "Your word is a lamp for my feet, a light on my path." },
  { book: "Psalm", chapter: 27, verse: 1, text: "The Lord is my light and my salvation—whom shall I fear? The Lord is the stronghold of my life—of whom shall I be afraid?" },
  
  // Proverbs
  { book: "Proverbs", chapter: 3, verse: 5, text: "Trust in the Lord with all your heart and lean not on your own understanding;" },
  { book: "Proverbs", chapter: 3, verse: 6, text: "in all your ways submit to him, and he will make your paths straight." },
  { book: "Proverbs", chapter: 4, verse: 23, text: "Above all else, guard your heart, for everything you do flows from it." },
  
  // Isaiah
  { book: "Isaiah", chapter: 40, verse: 31, text: "but those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint." },
  { book: "Isaiah", chapter: 41, verse: 10, text: "So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand." },
  { book: "Isaiah", chapter: 43, verse: 2, text: "When you pass through the waters, I will be with you; and when you pass through the rivers, they will not sweep over you." },
  
  // Jeremiah
  { book: "Jeremiah", chapter: 29, verse: 11, text: "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future." },
  { book: "Jeremiah", chapter: 33, verse: 3, text: "Call to me and I will answer you and tell you great and unsearchable things you do not know." },
  
  // Matthew
  { book: "Matthew", chapter: 5, verse: 14, text: "You are the light of the world. A town built on a hill cannot be hidden." },
  { book: "Matthew", chapter: 6, verse: 33, text: "But seek first his kingdom and his righteousness, and all these things will be given to you as well." },
  { book: "Matthew", chapter: 11, verse: 28, text: "Come to me, all you who are weary and burdened, and I will give you rest." },
  { book: "Matthew", chapter: 28, verse: 20, text: "And surely I am with you always, to the very end of the age." },
  
  // John
  { book: "John", chapter: 1, verse: 1, text: "In the beginning was the Word, and the Word was with God, and the Word was God." },
  { book: "John", chapter: 3, verse: 16, text: "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life." },
  { book: "John", chapter: 8, verse: 12, text: "When Jesus spoke again to the people, he said, 'I am the light of the world. Whoever follows me will never walk in darkness, but will have the light of life.'" },
  { book: "John", chapter: 10, verse: 10, text: "The thief comes only to steal and kill and destroy; I have come that they may have life, and have it to the full." },
  { book: "John", chapter: 14, verse: 6, text: "Jesus answered, 'I am the way and the truth and the life. No one comes to the Father except through me.'" },
  { book: "John", chapter: 15, verse: 5, text: "I am the vine; you are the branches. If you remain in me and I in you, you will bear much fruit; apart from me you can do nothing." },
  
  // Romans
  { book: "Romans", chapter: 5, verse: 8, text: "But God demonstrates his own love for us in this: While we were still sinners, Christ died for us." },
  { book: "Romans", chapter: 8, verse: 28, text: "And we know that in all things God works for the good of those who love him, who have been called according to his purpose." },
  { book: "Romans", chapter: 12, verse: 2, text: "Do not conform to the pattern of this world, but be transformed by the renewing of your mind. Then you will be able to test and approve what God's will is—his good, pleasing and perfect will." },
  
  // 1 Corinthians
  { book: "1 Corinthians", chapter: 10, verse: 13, text: "No temptation has overtaken you except what is common to mankind. And God is faithful; he will not let you be tempted beyond what you can bear." },
  { book: "1 Corinthians", chapter: 13, verse: 4, text: "Love is patient, love is kind. It does not envy, it does not boast, it is not proud." },
  { book: "1 Corinthians", chapter: 13, verse: 13, text: "And now these three remain: faith, hope and love. But the greatest of these is love." },
  
  // 2 Corinthians
  { book: "2 Corinthians", chapter: 5, verse: 7, text: "For we live by faith, not by sight." },
  { book: "2 Corinthians", chapter: 12, verse: 9, text: "But he said to me, 'My grace is sufficient for you, for my power is made perfect in weakness.'" },
  
  // Galatians
  { book: "Galatians", chapter: 5, verse: 22, text: "But the fruit of the Spirit is love, joy, peace, forbearance, kindness, goodness, faithfulness," },
  
  // Ephesians
  { book: "Ephesians", chapter: 2, verse: 8, text: "For it is by grace you have been saved, through faith—and this is not from yourselves, it is the gift of God—" },
  { book: "Ephesians", chapter: 6, verse: 10, text: "Finally, be strong in the Lord and in his mighty power." },
  
  // Philippians
  { book: "Philippians", chapter: 4, verse: 6, text: "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God." },
  { book: "Philippians", chapter: 4, verse: 13, text: "I can do all this through him who gives me strength." },
  
  // Colossians
  { book: "Colossians", chapter: 3, verse: 23, text: "Whatever you do, work at it with all your heart, as working for the Lord, not for human masters," },
  
  // 1 Thessalonians
  { book: "1 Thessalonians", chapter: 5, verse: 16, text: "Rejoice always," },
  { book: "1 Thessalonians", chapter: 5, verse: 17, text: "pray continually," },
  
  // 2 Timothy
  { book: "2 Timothy", chapter: 1, verse: 7, text: "For the Spirit God gave us does not make us timid, but gives us power, love and self-discipline." },
  
  // Hebrews
  { book: "Hebrews", chapter: 11, verse: 1, text: "Now faith is confidence in what we hope for and assurance about what we do not see." },
  { book: "Hebrews", chapter: 12, verse: 2, text: "fixing our eyes on Jesus, the pioneer and perfecter of faith." },
  { book: "Hebrews", chapter: 13, verse: 8, text: "Jesus Christ is the same yesterday and today and forever." },
  
  // James
  { book: "James", chapter: 1, verse: 2, text: "Consider it pure joy, my brothers and sisters, whenever you face trials of many kinds," },
  { book: "James", chapter: 1, verse: 5, text: "If any of you lacks wisdom, you should ask God, who gives generously to all without finding fault, and it will be given to you." },
  
  // 1 Peter
  { book: "1 Peter", chapter: 5, verse: 7, text: "Cast all your anxiety on him because he cares for you." },
  
  // 1 John
  { book: "1 John", chapter: 1, verse: 9, text: "If we confess our sins, he is faithful and just and will forgive us our sins and purify us from all unrighteousness." },
  { book: "1 John", chapter: 4, verse: 8, text: "Whoever does not love does not know God, because God is love." },
  { book: "1 John", chapter: 4, verse: 19, text: "We love because he first loved us." },
  
  // Revelation
  { book: "Revelation", chapter: 3, verse: 20, text: "Here I am! I stand at the door and knock. If anyone hears my voice and opens the door, I will come in and eat with that person, and they with me." },
  { book: "Revelation", chapter: 21, verse: 4, text: "He will wipe every tear from their eyes. There will be no more death or mourning or crying or pain, for the old order of things has passed away." },
];

export const searchBible = (query: string): BibleVerse[] => {
  const searchTerm = query.toLowerCase().trim();
  
  if (!searchTerm) return [];
  
  // Check if it's a scripture reference (e.g., "John 3:16" or "Psalm 23:1")
  const referenceMatch = searchTerm.match(/^(\d?\s?\w+)\s*(\d+):(\d+)$/);
  if (referenceMatch) {
    const [, book, chapter, verse] = referenceMatch;
    return bibleVerses.filter(v => 
      v.book.toLowerCase().includes(book.toLowerCase().trim()) &&
      v.chapter === parseInt(chapter) &&
      v.verse === parseInt(verse)
    );
  }
  
  // Search by keywords in the text
  return bibleVerses.filter(verse => 
    verse.text.toLowerCase().includes(searchTerm) ||
    verse.book.toLowerCase().includes(searchTerm)
  );
};
