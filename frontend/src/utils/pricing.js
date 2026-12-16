import { useState, useEffect } from 'react';
import { apiUrl } from '../config/api';

export const DEFAULT_PRICING = {
  singlePriceInr: 19,
  pack5PriceInr: 79,
  pack10PriceInr: 149,
  currency: 'INR'
};

let cachedPricing = null;
let inflightPromise = null;

export const fetchPricing = async () => {
  if (cachedPricing) return cachedPricing;
  if (!inflightPromise) {
    inflightPromise = fetch(apiUrl('/api/public/gathers/pricing'))
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.singlePriceInr === 'number') {
          cachedPricing = {
            singlePriceInr: data.singlePriceInr,
            pack5PriceInr: data.pack5PriceInr ?? data.singlePriceInr * 5,
            pack10PriceInr: data.pack10PriceInr ?? data.singlePriceInr * 10,
            currency: data.currency || 'INR'
          };
          return cachedPricing;
        }
        return DEFAULT_PRICING;
      })
      .catch(() => DEFAULT_PRICING)
      .finally(() => {
        inflightPromise = null;
      });
  }
  return inflightPromise;
};

export const calculateBundlePrice = (qty, pricing = DEFAULT_PRICING) => {
  const { singlePriceInr, pack5PriceInr, pack10PriceInr } = pricing || DEFAULT_PRICING;
  if (qty === 1) return singlePriceInr;
  if (qty === 5) return pack5PriceInr;
  if (qty === 10) return pack10PriceInr;
  if (qty >= 10) return Math.round(qty * (pack10PriceInr / 10));
  if (qty >= 5) return Math.round(qty * (pack5PriceInr / 5));
  return qty * singlePriceInr;
};

export const usePricing = () => {
  const [pricing, setPricing] = useState(cachedPricing || DEFAULT_PRICING);

  useEffect(() => {
    let active = true;
    if (!cachedPricing) {
      fetchPricing().then((data) => {
        if (active && data) setPricing(data);
      });
    }
    return () => {
      active = false;
    };
  }, []);

  return pricing;
};
