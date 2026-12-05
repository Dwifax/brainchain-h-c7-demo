// Tiny demo change for the BrainChain H-C7 double-pay test (testnet only).
export function add(a, b) {
  if (!Number.isInteger(a) || !Number.isInteger(b)) {
    throw new TypeError("add expects integers");
  }
  return a + b;
}





