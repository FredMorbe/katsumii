<template>
  <V6LegalPage prefix="downloadPage">
    <template v-if="DEMO_DOWNLOAD_URL" #hero>
      <p class="dl-demo"><a :href="DEMO_DOWNLOAD_URL" class="v6-btn">{{ t('pricingPage.launch.demo') }}</a></p>
    </template>
  </V6LegalPage>
</template>

<script setup>
/* the app's update window links here (download_url in public/updates/latest.json) */
import { useI18n } from "vue-i18n"
import V6LegalPage from "./v6/V6LegalPage.vue"
import { DEMO_DOWNLOAD_URL } from "../data/checkout.js"

const { t } = useI18n()
</script>

<style scoped>
.dl-demo { margin-top: 1.8rem; }
</style>
