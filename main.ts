// Save the Oversalted Soup: print a short rescue plan for guests
// arriving in 20 minutes, using common kitchen staples.
const plan = [
  "Guests arrive in 20 minutes, so work fast and taste often.",
  "1. Ladle 2 cups of salty broth into a jug and save it for tomorrow's cooking (2 minutes).",
  "2. Add 2 cups hot water plus 1 cup cooked unsalted rice or small pasta; simmer 8 minutes.",
  "3. Stir in 1 tablespoon lemon juice or vinegar and 1 teaspoon sugar; simmer 2 minutes.",
  "4. Taste; if still salty, add 1/2 cup hot water and simmer 3 minutes.",
  "5. Serve at once with plain bread and 1 tablespoon yogurt or cream per bowl.",
  "Why it works: dilution truly lowers salt, while starch, acid, fat, and sugar soften its sharp taste, wasting almost nothing.",
].join("\n");
const words = plan.trim().split(/\s+/).length;
if (words > 120) throw new Error(`plan must be at most 120 words, got ${words}`);
if (/https?:\/\/|www\./i.test(plan)) throw new Error("plan must contain no links");
console.log(plan);
