import { BACKEND_BASE_URL } from '../lib/definitions';

import type { CouponCategory } from '../lib/types';

interface CouponType {
    name: string;
    prefix: string;
    description?: string;
    details?: string;
    exactMatch?: boolean;
    category: CouponCategory;
}

interface CouponTypeWithId extends Omit<CouponType, 'exactMatch' | 'category'> {
    id: number;
    exact_match?: boolean;
    category?: CouponCategory;
}

type CreateCouponTypeResponse = CouponTypeWithId | { error: string };

export default async function createCouponType(
    couponType: CouponType
): Promise<CreateCouponTypeResponse> {
    try {
        const { name, prefix, description, details, exactMatch, category } =
            couponType;

        const searchParams = new URLSearchParams({
            name,
            prefix: prefix.toUpperCase(),
            description: description || '',
            details: details || '',
            exactMatch: exactMatch ? 'true' : 'false',
            category,
        });

        const response = await fetch(
            `${BACKEND_BASE_URL}/createCouponType?${searchParams.toString()}`
        );

        if (!response.ok) {
            return { error: 'Failed to create coupon type' };
        }

        const createdCoupon =
            (await response.json()) as CreateCouponTypeResponse;

        return createdCoupon;
    } catch (error) {
        return { error: 'Failed to create coupon type' };
    }
}
