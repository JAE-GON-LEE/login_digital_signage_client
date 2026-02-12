<template></template>

<script setup lang="ts">
interface Module {
  id: number;
  installation_type: number;
  name: string;
  price: number;
  cob_price: number;
  both_price: number;
  image_path: string;
  module_width_mm: number;
  module_height_mm: number;
  pixel_pitch_mm: number;
  resolution_width: number;
  resolution_height: number;
  min_viewing_distance_m: number;
  max_viewing_distance_m: number;
}
</script>

<style scoped></style>
