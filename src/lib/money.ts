// Prices are shown in Caribbean guilders (XCG).
// Mollie cannot charge XCG, so checkout charges MOLLIE_CURRENCY (default USD)
// converted at XCG_PER_UNIT (default 1.79, the fixed XCG–USD peg).

export const xcg = (n: number) =>
  "XCG " + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });

export const checkoutCurrency = () => (process.env.MOLLIE_CURRENCY || "USD").toUpperCase();
export const xcgPerUnit = () => Number(process.env.XCG_PER_UNIT || 1.79);
export const deliveryFeeXcg = () => Number(process.env.DELIVERY_FEE_XCG || 0);

export const toChargeValue = (xcgAmount: number) => (xcgAmount / xcgPerUnit()).toFixed(2);
