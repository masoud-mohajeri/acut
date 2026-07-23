// `chance` uses the supplied probability percentage as a weight.
// Higher values occupy more of the random range and win more often.
export function getWeightedPrize(items) {
  const totalChance = items.reduce((total, item) => total + item.chance, 0);
  let randomPoint = Math.random() * totalChance;
  for (const item of items) {
    randomPoint -= item.chance;
    if (randomPoint < 0) return item;
  }
  return items[items.length - 1];
}
