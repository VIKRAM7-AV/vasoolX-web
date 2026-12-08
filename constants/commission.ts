/** Fixed commission/interest rate applied to Vasool payments and bookings (15%). */
export const FIXED_COMMISSION_RATE = 0.15;

/** Portion of loan amount disbursed upfront after deducting the fixed commission (85%). */
export const DISBURSEMENT_RATE = 1 - FIXED_COMMISSION_RATE;
