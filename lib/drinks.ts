export type Drink = {
  id: string;
  name: string;
  slug: string;
  description: string;
  benefits: string;
  ingredients: string[];
  mood_category: string;
  image_url: string;
};

export type MoodCategory = {
  slug: string;
  title: string;
  emoji: string;
  description: string;
};

import data from "../content/mood-drinks.json";

export function getAllDrinks(): Drink[] {
  return data.drinks as Drink[];
}

export function getAllMoods(): MoodCategory[] {
  return data.moods as MoodCategory[];
}

export function getDrinksByMood(moodSlug: string): Drink[] {
  return data.drinks.filter((drink) => drink.mood_category === moodSlug) as Drink[];
}

export function getDrinkBySlug(slug: string): Drink | undefined {
  return data.drinks.find((drink) => drink.slug === slug) as Drink | undefined;
}

export function getMoodBySlug(slug: string): MoodCategory | undefined {
  return data.moods.find((mood) => mood.slug === slug) as MoodCategory | undefined;
}
