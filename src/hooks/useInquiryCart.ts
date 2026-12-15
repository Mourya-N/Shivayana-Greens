import { useState, useEffect, useCallback, useMemo } from 'react';
import { type CartItem, type PackSize, calculateOrderPricing } from '../utils/pricing';
import { type MicrogreenProduct } from '../data/products';

const STORAGE_KEY = 'shivayana_greens_inquiry_cart_v1';

export function useInquiryCart() {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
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
            quantity: next[existingIdx].quantity + quantity,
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
            quantity,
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
      if (quantity <= 0) {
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
            ? { ...item, quantity }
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
