import { Button } from '@/components/ui/button';

import { COUPON_CATEGORIES } from '@/app/lib/definitions';

import type { CouponCategory, CouponType } from '@/app/lib/types';

interface CouponCategoryFilterProps {
    couponTypes: CouponType[];
    // null means no filter: every category is shown.
    selected: CouponCategory | null;
    onChange: (selected: CouponCategory | null) => void;
}

const chipClassName = 'h-7 px-2 text-xs';

export default function CouponCategoryFilter({
    couponTypes,
    selected,
    onChange,
}: CouponCategoryFilterProps) {
    // Only offer categories that at least one coupon type belongs to
    const usedCategories = COUPON_CATEGORIES.filter((category) =>
        couponTypes.some((type) => type.category === category)
    );

    return (
        <div className='flex flex-wrap gap-2'>
            <Button
                type='button'
                size='sm'
                variant={selected === null ? 'default' : 'outline'}
                aria-pressed={selected === null}
                className={chipClassName}
                onClick={() => onChange(null)}
            >
                All
            </Button>
            {usedCategories.map((category) => {
                const isSelected = selected === category;
                return (
                    <Button
                        key={category}
                        type='button'
                        size='sm'
                        variant={isSelected ? 'default' : 'outline'}
                        aria-pressed={isSelected}
                        className={chipClassName}
                        // Clicking the active category again goes back to All
                        onClick={() => onChange(isSelected ? null : category)}
                    >
                        {category}
                    </Button>
                );
            })}
        </div>
    );
}
