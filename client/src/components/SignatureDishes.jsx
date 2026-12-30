import { getSignatureDishes } from '../utils/dishes';
import { DishImage } from './ui';

// Photo grid of a location's signature dishes: 5Spice's own photos, names
// and prices from the menu. Two columns on phones, four on tablets, five on
// desktop; the fifth dish shows from desktop up, so no row has a lone dish.
const SignatureDishes = ({ locationSlug }) => {
    const dishes = getSignatureDishes(locationSlug);
    if (dishes.length === 0) return null;
    return (
        <ul className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-4 lg:grid-cols-5">
            {dishes.map((dish, index) => (
                <li key={dish.id} className={`group ${index >= 4 ? 'hidden lg:block' : ''}`}>
                    <div className="aspect-[4/3] overflow-hidden bg-ink-800 sm:aspect-[3/4]">
                        <DishImage photo={dish.photo} alt={dish.name} className="transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none" />
                    </div>
                    <h3 className="mt-3 font-serif text-lg font-semibold leading-snug text-white sm:text-xl">{dish.name}</h3>
                    <p className="mt-1 text-sm">
                        {dish.price != null && <span className="font-semibold text-brand-gold">${dish.price.toFixed(2)}</span>}
                        <span className="block text-xs text-white/55">{dish.days.length ? `Every ${dish.days.join(' & ')}` : 'Every day'}</span>
                    </p>
                </li>
            ))}
        </ul>
    );
};

export default SignatureDishes;
