import { defineStore } from "pinia";
import products from "@/data/products.json";
import { ref } from "vue";
export const useProductStore = defineStore("productStore", () => {
  const productsRef = ref([]);
  function fill() {
    productsRef.value = products;
  }
  return { fill, productsRef };
});
