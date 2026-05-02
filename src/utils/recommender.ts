import type { Outfit } from '../types';
import { outfitData } from '../data/outfits';

export const getSmartRecommendations = (query: string): Outfit[] => {
  const normalizedQuery = query.toLowerCase();
  
  // 1. Check for category matches
  const categoryMatches = outfitData.filter(o => 
    normalizedQuery.includes(o.category.toLowerCase()) || 
    o.category.toLowerCase().includes(normalizedQuery)
  );

  if (categoryMatches.length > 0) {
    return categoryMatches.sort(() => 0.5 - Math.random());
  }

  // 2. Check for keyword/tag matches
  const keywordMatches = outfitData.filter(o => 
    o.tags.some(tag => normalizedQuery.includes(tag.toLowerCase())) ||
    o.title.toLowerCase().includes(normalizedQuery)
  );

  if (keywordMatches.length > 0) {
    return keywordMatches.sort(() => 0.5 - Math.random());
  }

  // 3. Fallback to random stylish suggestions
  return [...outfitData].sort(() => 0.5 - Math.random()).slice(0, 12);
};
