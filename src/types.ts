export interface GiftInput {
  age: string;
  relationship: string;
  hobbies: string;
  budget: string;
  occasion: string;
}

export interface GiftSuggestion {
  name: string;
  description: string;
  priceRange: string;
  reason: string;
  amazonKeyword: string;
  rakutenKeyword: string;
}

export interface GiftResponse {
  suggestions: GiftSuggestion[];
  summary: string;
}
