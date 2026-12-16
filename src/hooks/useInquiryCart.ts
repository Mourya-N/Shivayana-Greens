import { useState, useEffect, useCallback, useMemo } from 'react';
import { type CartItem, type PackSize, calculateOrderPricing } from '../utils/pricing';
import { type MicrogreenProduct } from '../data/products';

const STORAGE_KEY = 'shivayana_greens_inquiry_cart_v1';

function isValidCartItem(item: unknown): item is CartItem {
  if (!item || typeof item !== 'object') return false;
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.productId === 'string' &&
    candidate.productId.length > 0 &&
    typeof candidate.name === 'string' &&
    candidate.name.length > 0 &&
    (candidate.packSize === '100g' || candidate.packSize === '250g') &&
    typeof candidate.unitPrice === 'number' &&
    Number.isFinite(candidate.unitPrice) &&
    candidate.unitPrice > 0 &&
    typeof candidate.quantity === 'number' &&
    Number.isInteger(candidate.quantity) &&
    candidate.quantity > 0 &&
    typeof candidate.image === 'string'
  );
}

export function parseStoredCart(raw: string | null): CartItem[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidCartItem);
  } catch {
    return [];
  }
}

export function useInquiryCart() {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      return parseStoredCart(localStorage.getItem(STORAGE_KEY));
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota or privacy mode errors
    }
  }, [items]);

  const addItem = useCallback(
    (product: MicrogreenProduct, packSize: PackSize, quantity = 1) => {
      const safeQty = Math.max(1, Math.floor(Number.isFinite(quantity) ? quantity : 1));
      const unitPrice =
        packSize === '100g' ? product.punnet100gPrice : product.bulk250gPrice;

      setItems((prev) => {
        const existingIdx = prev.findIndex(
          (item) => item.productId === product.id && item.packSize === packSize
        );
        if (existingIdx >= 0) {
          const next = [...prev];
          next[existingIdx] = {
            ...next[existingIdx],
            quantity: next[existingIdx].quantity + safeQty,
          };
          return next;
        }
        return [
          ...prev,
          {
            productId: product.id,
            name: product.name,
            packSize,
            unitPrice,
            quantity: safeQty,
            image: product.image,
          },
        ];
      });
      setIsCartOpen(true);
    },
    []
  );

  const updateQuantity = useCallback(
    (productId: string, packSize: PackSize, quantity: number) => {
      const safeQty = Number.isFinite(quantity) ? Math.floor(quantity) : 0;
      if (safeQty <= 0) {
        setItems((prev) =>
          prev.filter(
            (item) => !(item.productId === productId && item.packSize === packSize)
          )
        );
        return;
      }
      setItems((prev) =>
        prev.map((item) =>
          item.productId === productId && item.packSize === packSize
            ? { ...item, quantity: safeQty }
            : item
        )
      );
    },
    []
  );

  const removeItem = useCallback((productId: string, packSize: PackSize) => {
    setItems((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.packSize === packSize)
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const pricing = useMemo(() => calculateOrderPricing(items), [items]);
  const totalItemCount = useMemo(
    () => items.reduce((acc, item) => acc + item.quantity, 0),
    [items]
  );

  return {
    items,
    pricing,
    totalItemCount,
    isCartOpen,
    setIsCartOpen,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  };
}
