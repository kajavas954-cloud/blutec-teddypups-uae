/**
 * Gone Home puppies — 27 ticket entries.
 * Each entry: id, name, breed, sex, route (origin → HOME).
 * Circular portraits use Unsplash puppy photos as placeholders.
 */

const GONE_HOME_ENTRIES = [
  { id: "gh-01", name: "Ace",        breed: "Pomeranian", sex: "boy",  route: "TEDDYPUPS ---> HOME",       img: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=200&q=80" },
  { id: "gh-02", name: "Leo",        breed: "Poodle",     sex: "boy",  route: "TEDDYPUPS ---> HOME",       img: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=200&q=80" },
  { id: "gh-03", name: "Mia",        breed: "Maltipoo",   sex: "girl", route: "DUBAI SHOWROOM ---> HOME",  img: "https://images.unsplash.com/photo-1560807707-8cc77767d783?auto=format&fit=crop&w=200&q=80" },
  { id: "gh-04", name: "Sadie",      breed: "Maltipoo",   sex: "girl", route: "TEDDYPUPS ---> HOME",       img: "https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?auto=format&fit=crop&w=200&q=80" },
  { id: "gh-05", name: "Pomeranian", breed: "Pomeranian", sex: "boy",  route: "TEDDYPUPS ---> HOME",       img: "https://images.unsplash.com/photo-1601979031925-424e53b6caaa?auto=format&fit=crop&w=200&q=80" },
  { id: "gh-06", name: "Ollie",      breed: "Pomsky",     sex: "boy",  route: "TEDDYPUPS ---> HOME",       img: "https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&w=200&q=80" },
  { id: "gh-07", name: "Bruno",      breed: "Maltipoo",   sex: "boy",  route: "DUBAI SHOWROOM ---> HOME",  img: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=200&q=80" },
  { id: "gh-08", name: "Buddy",      breed: "Maltese",    sex: "girl", route: "TEDDYPUPS ---> HOME",       img: "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?auto=format&fit=crop&w=200&q=80" },
  { id: "gh-09", name: "Charlie",    breed: "Maltese",    sex: "boy",  route: "TEDDYPUPS ---> HOME",       img: "https://images.unsplash.com/photo-1591769225440-811ad7d6eab3?auto=format&fit=crop&w=200&q=80" },
  { id: "gh-10", name: "Daisy",      breed: "Pomeranian", sex: "girl", route: "DUBAI SHOWROOM ---> HOME",  img: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=200&q=80" },
  { id: "gh-11", name: "Bella",      breed: "Pomeranian", sex: "boy",  route: "TEDDYPUPS ---> HOME",       img: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=200&q=80" },
  { id: "gh-12", name: "Teddy",      breed: "Poodle",     sex: "boy",  route: "TEDDYPUPS ---> HOME",       img: "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=200&q=80" },
  { id: "gh-13", name: "Molly",      breed: "Poodle",     sex: "girl", route: "TEDDYPUPS ---> HOME",       img: "https://images.unsplash.com/photo-1587402092301-725e37c70fd8?auto=format&fit=crop&w=200&q=80" },
  { id: "gh-14", name: "Coco",       breed: "Pomsky",     sex: "girl", route: "TEDDYPUPS ---> HOME",       img: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=200&q=80" },
  { id: "gh-15", name: "Rosie",      breed: "Pomeranian", sex: "girl", route: "DUBAI SHOWROOM ---> HOME",  img: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=200&q=80" },
  { id: "gh-16", name: "Leo",        breed: "Maltipoo",   sex: "boy",  route: "TEDDYPUPS ---> HOME",       img: "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=200&q=80" },
  { id: "gh-17", name: "Molly",      breed: "Poodle",     sex: "girl", route: "DUBAI SHOWROOM ---> HOME",  img: "https://images.unsplash.com/photo-1591160690555-5debfba289f0?auto=format&fit=crop&w=200&q=80" },
  { id: "gh-18", name: "Rocky",      breed: "Pomsky",     sex: "boy",  route: "TEDDYPUPS ---> HOME",       img: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=200&q=80" },
  { id: "gh-19", name: "Sophie",     breed: "Maltipoo",   sex: "girl", route: "DUBAI SHOWROOM ---> HOME",  img: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=200&q=80" },
  { id: "gh-20", name: "Lola",       breed: "Maltipoo",   sex: "girl", route: "TEDDYPUPS ---> HOME",       img: "https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?auto=format&fit=crop&w=200&q=80" },
  { id: "gh-21", name: "Rex",        breed: "Pomeranian", sex: "boy",  route: "TEDDYPUPS ---> HOME",       img: "https://images.unsplash.com/photo-1560807707-8cc77767d783?auto=format&fit=crop&w=200&q=80" },
  { id: "gh-22", name: "Finn",       breed: "Pomsky",     sex: "boy",  route: "TEDDYPUPS ---> HOME",       img: "https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&w=200&q=80" },
  { id: "gh-23", name: "Zoe",        breed: "Maltipoo",   sex: "girl", route: "DUBAI SHOWROOM ---> HOME",  img: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=200&q=80" },
  { id: "gh-24", name: "Mimi",       breed: "Pomeranian", sex: "girl", route: "DUBAI SHOWROOM ---> HOME",  img: "https://images.unsplash.com/photo-1601979031925-424e53b6caaa?auto=format&fit=crop&w=200&q=80" },
  { id: "gh-25", name: "Bailey",     breed: "Bichon",     sex: "boy",  route: "DUBAI SHOWROOM ---> HOME",  img: "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?auto=format&fit=crop&w=200&q=80" },
  { id: "gh-26", name: "Maltipoo",   breed: "Maltipoo",   sex: "boy",  route: "TEDDYPUPS ---> HOME",       img: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=200&q=80" },
  { id: "gh-27", name: "Poodle",     breed: "Poodle",     sex: "boy",  route: "DUBAI SHOWROOM ---> HOME",  img: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=200&q=80" },
];

export default GONE_HOME_ENTRIES;
