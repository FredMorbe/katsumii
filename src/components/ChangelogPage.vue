<template>
  <V6LegalPage prefix="changelogPage" :items="releases" />
</template>

<script setup>
import V6LegalPage from "./v6/V6LegalPage.vue"
/* snapshot of the app's src-v2/data/changelog.json, beta releases only, internal
   notes removed — update it together with public/updates/latest.json */
import appChangelog from "../data/appChangelog.json"

const releases = appChangelog.map((release) => ({
  title: `${release.version} · ${release.date}`,
  list: release.changes,
}))
</script>
