import { defineStore } from "pinia";
import { computed, ref } from "vue";
export const useCartStore = defineStore("cartStore", () => {
  const cartItems = ref([]);
  const cartLength = computed(() => cartItems.value.length);
  const addToCart = (p, q) => {
    if (q == 0) {
      return;
    }
    const itemIdx = cartItems.value.findIndex((i) => i.name === p.name);
    if (itemIdx == -1) {
      //Si no existeix l'item al carrito crearlo
      cartItems.value.push({ product: p, quantity: q });
    } else {
      //Si existeix, nomes modificar quantitat
      cartItems.value[itemIdx].quantity = q;
    }
  };
  return { cartItems, cartLength, addToCart };
});
