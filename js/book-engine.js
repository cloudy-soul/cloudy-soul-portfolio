// Ported 1:1 from Rime's real FastAPI backend:
// core/mappings.py, core/scorer.py, services/book_selector.py,
// services/perfume_selector.py, services/drink_selector.py, services/explanation.py

const GENRE_MAP = {
  "romance": { scents: ["floral","sweet","clean","fruity","creamy","spicy"], flavors: ["sweet","spicy","floral","cinnamon","caramel","vanilla"] },
  "fantasy": { scents: ["woody","smoke","leather","oceanic","earthy","citrus"], flavors: ["sour","earthy","chocolate","zesty"] },
  "science fiction": { scents: ["aromatic","resinous","leather","oceanic","earthy","citrus"], flavors: ["bitter","earthy","nutty","smokey","tangy"] },
  "fiction": { scents: ["woody","fresh","warm","nutty","milky"], flavors: ["spicy","nutty","complex","cinnamon"] },
  "thriller": { scents: ["spicy","woody","smokey","powdery","earthy"], flavors: ["roasted","bitter","crispy","smokey","complex","energizing"] },
  "dystopian": { scents: ["metallic","leather","mineral","earthy","nutty"], flavors: ["nutty","zesty","crispy"] },
  "historical fiction": { scents: ["woody","leather","smokey","tea-like"], flavors: ["buttery","roasted","cinnamon","complex"] },
  "non-fiction": { scents: ["citrus","herbal","balsamic"], flavors: ["sour","creamy","roasted"] },
  "mystery": { scents: ["spicy","smokey","citrus","nutty"], flavors: ["nutty","complex","roasted","energizing"] },
  "post-apocalyptic": { scents: ["earthy","smokey","metallic","boozy"], flavors: ["roasted","bold","caramel"] },
  "young adult": { scents: ["tea-like","honeyed","milky","warm","spicy","creamy","floral","earthy"], flavors: ["caramel","zesty","vanilla"] },
  "contemporary": { scents: ["woody","floral","fruity","earthy"], flavors: ["herbal","calm","caramel"] },
  "literary fiction": { scents: ["floral","leather","aromatic","earthy"], flavors: ["nutty","bold","roasted"] },
  "classics": { scents: ["earthy","woody","smokey","leather","tea-like"], flavors: ["roasted","nutty","caramel","complex"] },
  "drama": { scents: ["fruity","creamy","aromatic","spicy"], flavors: ["zesty","nutty","spicy"] }
};

const ZODIAC_GENRES = {
  aries: ["Thriller","Fantasy","Drama","Science Fiction","Post-Apocalyptic"],
  taurus: ["Romance","Historical Fiction","Classics","Literary Fiction","Fiction"],
  gemini: ["Mystery","Science Fiction","Contemporary","Thriller","Fiction"],
  cancer: ["Historical Fiction","Romance","Drama","Young Adult","Literary Fiction"],
  leo: ["Fantasy","Romance","Drama","Historical Fiction","Classics"],
  virgo: ["Mystery","Non-Fiction","Science Fiction","Classics","Literary Fiction"],
  libra: ["Romance","Contemporary","Drama","Literary Fiction","Classics"],
  scorpio: ["Thriller","Mystery","Dystopian","Post-Apocalyptic","Drama"],
  sagittarius: ["Fantasy","Science Fiction","Historical Fiction","Adventure","Fiction"],
  capricorn: ["Historical Fiction","Classics","Non-Fiction","Drama","Literary Fiction"],
  aquarius: ["Science Fiction","Dystopian","Contemporary","Fantasy","Non-Fiction"],
  pisces: ["Fantasy","Romance","Drama","Literary Fiction","Fiction"]
};

const SCORING = { genre_exact: 5, genre_sub: 3, zodiac_genre_boost: 2 };

function calculateScore(book, userProfile) {
  let score = 0;
  const userGenres = userProfile.genres || [];
  const bookGenre = book.main_genre;
  const bookSubgenres = book.subgenres || [];

  if (userGenres.includes(bookGenre)) {
    score += SCORING.genre_exact;
  } else if (bookSubgenres.some(sub => userGenres.includes(sub))) {
    score += SCORING.genre_sub;
  }

  const userZodiac = (userProfile.zodiac || "").toLowerCase();
  const preferred = ZODIAC_GENRES[userZodiac] || [];
  if (preferred.includes(bookGenre)) score += SCORING.zodiac_genre_boost;

  return score;
}

function selectBooks(books, userInput, topK = 3) {
  const scored = books.map(b => ({ ...b, match_score: calculateScore(b, userInput) }))
    .filter(b => b.match_score > -100);
  scored.sort((a, b) => b.match_score - a.match_score);
  return scored.slice(0, topK);
}

const SCENT_EXPANSION = {
  spicy: ["spice","spices","cardamom","saffron","pepper","clove","cinnamon"],
  woody: ["wood","sandalwood","cedar","oud","pine","cypress","vetiver","patchouli","oakmoss"],
  floral: ["rose","jasmine","lily","violet","neroli","orange blossom","lavender","tuberose","floral"],
  fresh: ["clean","citrus","bergamot","green","herbal","mint","water","air"],
  smokey: ["smoke","incense","tobacco","birch","ash","burnt"],
  fruity: ["fruit","berry","berries","mango","peach","fig","coconut"],
  earthy: ["earth","vetiver","patchouli","oakmoss","resins","truffle","mineral"],
  sweet: ["vanilla","honey","praline","chocolate","caramel","tonka","sugar","marshmallow"],
  boozy: ["rum","cognac","whiskey","bourbon","alcohol"],
  "tea-like": ["tea","matcha","black tea"],
  metallic: ["metal","ink","steel"],
  leather: ["leather","suede"],
  creamy: ["milk","lactonic","sandalwood","vanilla","coconut","cream"],
  aromatic: ["lavender","sage","rosemary","herbal","aromatic"],
  citrus: ["bergamot","orange","lemon","lime","grapefruit","neroli"],
  oceanic: ["sea","salt","water","marine"],
  clean: ["clean","soap","linen","musk","aldehyde"],
  warm: ["amber","musk","cinnamon","vanilla"],
  nutty: ["almond","hazelnut","chestnut","praline"],
  powdery: ["iris","violet","musk","powder"],
  resinous: ["amber","resins","frankincense","myrrh","benzoin"],
  honeyed: ["honey","beeswax"]
};

function selectPerfume(perfumesList, selectedBook) {
  if (!perfumesList || !perfumesList.length) return {};
  let targetHigh = [];
  if (selectedBook) {
    const genre = (selectedBook.main_genre || "").toLowerCase();
    targetHigh = targetHigh.concat((GENRE_MAP[genre] || {}).scents || []);
  }
  const expanded = new Set();
  targetHigh.forEach(scent => {
    scent = scent.toLowerCase().trim();
    expanded.add(scent);
    (SCENT_EXPANSION[scent] || []).forEach(s => expanded.add(s));
  });
  const scored = perfumesList.map(p => {
    const notes = String(p.scent || "").toLowerCase();
    let score = 0;
    expanded.forEach(t => { if (notes.includes(t)) score += 1; });
    return { score, p };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored.length ? scored[0].p : perfumesList[Math.floor(Math.random() * perfumesList.length)];
}

function selectDrink(drinksList, selectedBook, userInput) {
  let targetFlavors = [];
  if (selectedBook) {
    const genre = (selectedBook.main_genre || "").toLowerCase();
    targetFlavors = targetFlavors.concat((GENRE_MAP[genre] || {}).flavors || []);
  }
  const userCoffee = (userInput.coffee || "").toLowerCase();
  targetFlavors.push(userCoffee);

  const candidates = drinksList && drinksList.length ? drinksList : [];
  const scored = candidates.map(d => {
    const flavors = (d.taste || []).concat(d.flavors || []).map(f => f.toLowerCase());
    let score = 0;
    targetFlavors.forEach(t => { if (flavors.some(f => f.includes(t))) score += 1; });
    return { score, d };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored.length ? scored[0].d : candidates[Math.floor(Math.random() * candidates.length)];
}

function explainBookChoice(book, userInput, userGenres) {
  const reasons = [];
  const mainGenre = book.main_genre;
  if (typeof mainGenre === "string" && userGenres.some(g => mainGenre.toLowerCase() === g)) {
    reasons.push(`matches your interest in ${mainGenre}`);
  }
  const bookScents = (book.scent || []).map(s => s.toLowerCase());
  const userScent = userInput.scent;
  if (typeof userScent === "string" && bookScents.some(bs => bs.includes(userScent.toLowerCase()))) {
    reasons.push(`aligns with your ${userScent} scent preference`);
  }
  if (reasons.length) return `This book ${reasons.join(" and ")}.`;
  return `A top-rated ${mainGenre} selection based on your profile.`;
}

function generateRecommendations(userInput) {
  const books = window.BOOKS_DATA || [];
  const perfumes = window.PERFUMES_DATA || [];
  const drinks = window.DRINKS_DATA || [];

  const topBooks = selectBooks(books, userInput, 3);
  const userGenres = (userInput.genres || []).map(g => (typeof g === "string" ? g.toLowerCase() : g));
  topBooks.forEach(b => { b.reason = explainBookChoice(b, userInput, userGenres); });

  const selectedPerfume = selectPerfume(perfumes, topBooks[0]);
  const selectedDrink = selectDrink(drinks, topBooks[0], userInput);

  return {
    books: topBooks,
    perfume: selectedPerfume,
    drink: selectedDrink,
    explanation: "Here are your personalized recommendations based on your unique taste profile."
  };
}

window.BookEngine = { generateRecommendations, GENRE_MAP, ZODIAC_GENRES };
