<script setup>
import TheHeader from "@/components/TheHeader.vue";
import ProductCard from "@/components/ProductCard.vue";
import { useProductStore } from "@/stores/useProductStore.js";
import { storeToRefs } from "pinia";
import { useCartStore } from "./stores/useCartStore";
const productStore = useProductStore();
const cartStore = useCartStore();

const { productsRef } = storeToRefs(useProductStore());
productStore.fill();
const addProductToCart = (p, cantidad) => {
  cartStore.addToCart(p, cantidad);
};
</script>

<template>
  <div class="container">
    <TheHeader />
    <ul class="sm:flex flex-wrap lg:flex-nowrap gap-5">
      <ProductCard
        v-for="product in productsRef"
        :key="product.name"
        :product="product"
        @addToCart="addProductToCart(product, $event)"
      />
    </ul>
  </div>
</template>
