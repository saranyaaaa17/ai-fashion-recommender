export interface Outfit {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  tags: string[];
}

export type Category = 'wedding' | 'casual' | 'party' | 'office' | 'traditional' | 'summer' | 'winter' | 'date night';
