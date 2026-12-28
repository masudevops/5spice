import BrandSlide from './BrandSlide';
import Catering from './Catering';
import DishShowcase from './DishShowcase';
import MealsSummary from './MealsSummary';
import OpeningOffer from './OpeningOffer';
import Special from './Special';
import WeeklyOverview from './WeeklyOverview';
import WeeklySpecial from './WeeklySpecial';

// Promo slide templates by name (the `template` field in promotions.js).
// Add a template by building its component here (most use PromoLayout, so
// every slide shares the same frame) and registering it.
export const TEMPLATES = {
    'dish-showcase': DishShowcase,
    special: Special,
    'meals-summary': MealsSummary,
    catering: Catering,
    brand: BrandSlide,
    'weekly-overview': WeeklyOverview,
    'weekly-special': WeeklySpecial,
    'opening-offer': OpeningOffer,
};
