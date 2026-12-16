<template>
  <main ref="rootEl" class="v6-manual">
    <div class="v6man-layout">
      <!-- SCRIM (mobile sidebar) -->
      <div v-if="sidebarOpen" class="v6man-scrim" @click="sidebarOpen = false"></div>

      <!-- SIDEBAR -->
      <aside class="v6man-side" :class="{ open: sidebarOpen }">
        <div class="v6man-search">
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
            <circle cx="9" cy="9" r="5.5" />
            <path d="m13.2 13.2 3.6 3.6" />
          </svg>
          <input
            v-model="searchQuery"
            type="search"
            :placeholder="t('manualPage.search.placeholder')"
            @keydown.esc="searchQuery = ''"
          />
        </div>

        <button
          type="button"
          class="v6man-overview-link"
          :class="{ active: !activeTopic }"
          @click="goOverview(); sidebarOpen = false"
        >
          {{ t('manualPage.nav.overview') }}
        </button>

        <nav class="v6man-topics" :aria-label="t('manualPage.nav.overview')">
          <div v-for="(topic, ti) in visibleTopics" :key="topic.id" class="v6man-topic">
            <button
              type="button"
              class="v6man-topic-btn"
              :class="{ active: activeTopic?.id === topic.id }"
              :aria-expanded="isExpanded(topic)"
              @click="selectTopic(topic); sidebarOpen = false"
            >
              <span class="v6man-idx">{{ pad(topicIndex(topic) + 1) }}</span>
              <span>{{ topic.title }}</span>
              <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" :class="{ open: isExpanded(topic) }" aria-hidden="true">
                <path d="m3 4.5 3 3 3-3" />
              </svg>
            </button>
            <div v-if="isExpanded(topic)" class="v6man-articles">
              <button
                v-for="article in matchingArticles(topic)"
                :key="article.id"
                type="button"
                :class="{ active: activeArticle?.id === article.id && activeTopic?.id === topic.id }"
                @click="selectTopic(topic, article); sidebarOpen = false"
              >
                {{ article.title }}
              </button>
            </div>
          </div>
          <p v-if="query && visibleTopics.length === 0" class="v6man-noresults">{{ t('manualPage.search.noResults') }}</p>
        </nav>
      </aside>

      <!-- CONTENT -->
      <div class="v6man-content">
        <!-- OVERVIEW -->
        <template v-if="!activeTopic">
          <section :key="'overview'" class="v6man-view">
            <p class="v6-eyebrow"><i></i>{{ t('manualPage.hero.eyebrow') }}</p>
            <h1 class="v6-h1 v6man-title">{{ t('manualPage.hero.heading') }}<b class="v6-dot">.</b></h1>
            <p class="v6man-sub">{{ t('manualPage.hero.description') }}</p>

            <div class="v6man-cards">
              <button
                v-for="(topic, ti) in topics"
                :key="topic.id"
                type="button"
                class="v6man-card"
                @click="selectTopic(topic)"
              >
                <span class="v6man-idx">{{ pad(ti + 1) }}</span>
                <h2>{{ topic.title }}</h2>
                <p>{{ topic.description }}</p>
                <span class="v6man-card-foot">
                  <span>{{ topic.articles.length }} {{ topic.articles.length === 1 ? t('manualPage.article') : t('manualPage.articles') }}</span>
                  <span aria-hidden="true">→</span>
                </span>
              </button>
            </div>
          </section>
        </template>

        <!-- ARTICLE -->
        <template v-else>
          <section :key="articleViewKey" class="v6man-view v6man-article">
            <nav class="v6man-crumb" :aria-label="t('manualPage.aria.breadcrumb')">
              <button type="button" @click="goOverview">{{ t('manualPage.nav.overview') }}</button>
              <span aria-hidden="true">/</span>
              <button type="button" @click="selectTopic(activeTopic)">{{ activeTopic.title }}</button>
              <template v-if="activeArticle">
                <span aria-hidden="true">/</span>
                <span class="v6man-crumb-here" aria-current="page">{{ activeArticle.title }}</span>
              </template>
            </nav>

            <article v-if="activeArticle">
              <p class="v6-eyebrow"><i></i>{{ activeTopic.title }} — {{ pad(currentIndex + 1) }} / {{ pad(activeTopic.articles.length) }}</p>
              <h1 class="v6-h2 v6man-article-title">{{ activeArticle.title }}</h1>
              <div class="v6man-body">
                <template v-for="(block, i) in activeArticle.body" :key="i">
                  <p v-if="typeof block === 'string'">
                    <component :is="part.strong ? 'strong' : 'span'" v-for="(part, j) in parts(block)" :key="j">{{ part.text }}</component>
                  </p>
                  <h2 v-else-if="block.h">{{ block.h }}</h2>
                  <component :is="block.ol ? 'ol' : 'ul'" v-else-if="block.ul || block.ol">
                    <li v-for="(item, k) in block.ul || block.ol" :key="k">
                      <component :is="part.strong ? 'strong' : 'span'" v-for="(part, j) in parts(item)" :key="j">{{ part.text }}</component>
                    </li>
                  </component>
                  <aside v-else-if="block.note">{{ block.note }}</aside>
                  <figure v-else-if="block.img">
                    <img
                      v-zoom
                      :src="media(`Screenshots/opt/manual/${block.img}`, 'webp')"
                      :alt="block.alt"
                      width="1600" height="1000"
                      loading="lazy" decoding="async"
                    />
                    <figcaption>{{ block.alt }}</figcaption>
                  </figure>
                  <figure v-else-if="block.video">
                    <video
                      :key="media(`Videos/manual/${block.video}`, 'mp4')"
                      :src="media(`Videos/manual/${block.video}`, 'mp4')"
                      :poster="media(`Videos/manual/${block.video}`, 'webp')"
                      :autoplay="autoplay"
                      :aria-label="block.alt"
                      width="1360" height="850"
                      loop muted playsinline controls preload="metadata"
                    ></video>
                    <figcaption>{{ block.alt }}</figcaption>
                  </figure>
                </template>
              </div>
            </article>

            <!-- prev / next -->
            <nav class="v6man-pager" :aria-label="t('manualPage.aria.articleNav')">
              <button v-if="prevArticle" type="button" @click="selectTopic(activeTopic, prevArticle)">
                <span class="v6man-pager-label"><span aria-hidden="true">←</span> {{ t('manualPage.prev') }}</span>
                <span class="v6man-pager-title">{{ prevArticle.title }}</span>
              </button>
              <button v-else type="button" class="v6man-pager-home" @click="goOverview">
                <span class="v6man-pager-label"><span aria-hidden="true">←</span> {{ t('manualPage.backToOverview') }}</span>
              </button>
              <button v-if="nextArticle" type="button" class="v6man-pager-next" @click="selectTopic(activeTopic, nextArticle)">
                <span class="v6man-pager-label">{{ t('manualPage.next') }} <span aria-hidden="true">→</span></span>
                <span class="v6man-pager-title">{{ nextArticle.title }}</span>
              </button>
            </nav>
          </section>
        </template>
      </div>
    </div>

    <!-- MOBILE FAB -->
    <button type="button" class="v6man-fab" :class="{ 'is-hidden': fabHidden }" @click="sidebarOpen = !sidebarOpen">
      <svg v-if="sidebarOpen" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">
        <path d="m4 4 8 8M12 4l-8 8" />
      </svg>
      <svg v-else viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">
        <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" />
      </svg>
      {{ sidebarOpen ? t('manualPage.mobile.closeTopics') : t('manualPage.mobile.openTopics') }}
    </button>
  </main>
</template>

<script setup>
import { computed, inject, onBeforeUnmount, onMounted, ref, shallowRef, watch } from "vue"
import { useI18n } from "vue-i18n"
import { useConsent } from "../composables/useConsent.js"
import { loadManual, loadedManual } from "../data/manual.js"

const { t, locale } = useI18n()
const { bannerVisible } = useConsent()
const isDark = inject("isDark")

/* screenshots and clips exist once per theme: name_d / name_l */
const media = (path, ext) => `${import.meta.env.BASE_URL}${path}_${isDark.value ? "d" : "l"}.${ext}`
const autoplay = !window.matchMedia("(prefers-reduced-motion: reduce)").matches

/* "a **label** b" → plain and bold runs */
const parts = (text) => text.split("**").map((run, i) => ({ text: run, strong: i % 2 === 1 }))

const blockText = (block) => {
  if (typeof block === "string") return block
  return [block.h, block.note, block.alt, ...(block.ul || []), ...(block.ol || [])].filter(Boolean).join(" ")
}

// ---------- Content (one file per locale) ----------
const topics = shallowRef(loadedManual(locale.value) ?? [])
const searchIndex = computed(() => new Map(topics.value.flatMap((topic) => topic.articles.map((article) =>
  [article, [article.title, ...article.body.map(blockText)].join(" ").replaceAll("**", "").toLowerCase()],
))))

// ---------- State ----------
/* ids, not objects: they stay valid when the language — and with it the content — changes */
const deepLink = new URLSearchParams(window.location.search)
const rootEl = ref(null)
const activeTopicId = ref(deepLink.get("topic"))
const activeArticleId = ref(deepLink.get("article"))
const activeTopic = computed(() => topics.value.find((tp) => tp.id === activeTopicId.value) ?? null)
const activeArticle = computed(() => {
  const list = activeTopic.value?.articles
  return list ? list.find((a) => a.id === activeArticleId.value) ?? list[0] : null
})
const sidebarOpen = ref(false)
const searchQuery = ref("")

/* The FAB floats over the viewport, so it lands on top of the footer links once the
   document runs out — and the consent banner covers it on a first visit. Hide it for
   both instead of nudging it around: the offsets differ per locale and banner height. */
const footerVisible = ref(false)
const fabHidden = computed(() => footerVisible.value || bannerVisible.value)
let footerObserver = null

const pad = (n) => String(n).padStart(2, "0")
const topicIndex = (topic) => topics.value.findIndex((tp) => tp.id === topic.id)
const articleViewKey = computed(() => `${activeTopic.value?.id}:${activeArticle.value?.id}`)

// ---------- Search (sidebar) ----------
const query = computed(() => searchQuery.value.trim().toLowerCase())

const topicMatches = (topic) => topic.title.toLowerCase().includes(query.value)

const matchingArticles = (topic) => {
  if (!query.value || topicMatches(topic)) return topic.articles
  return topic.articles.filter((a) => searchIndex.value.get(a).includes(query.value))
}

const visibleTopics = computed(() => {
  if (!query.value) return topics.value
  return topics.value.filter((tp) => topicMatches(tp) || matchingArticles(tp).length > 0)
})

/* topics expand when active or while a search narrows them down */
const isExpanded = (topic) => activeTopic.value?.id === topic.id || (!!query.value && matchingArticles(topic).length > 0)

// ---------- Article context ----------
const currentIndex = computed(() =>
  (activeTopic.value?.articles ?? []).findIndex((a) => a.id === activeArticle.value?.id)
)

const prevArticle = computed(() => {
  const i = currentIndex.value
  return i > 0 ? activeTopic.value.articles[i - 1] : null
})

const nextArticle = computed(() => {
  const i = currentIndex.value
  const list = activeTopic.value?.articles ?? []
  return i >= 0 && i < list.length - 1 ? list[i + 1] : null
})

// ---------- Actions / deep-link ----------
const syncUrl = () => {
  const url = new URL(window.location.href)
  if (activeTopic.value) {
    url.searchParams.set("topic", activeTopic.value.id)
    if (activeArticle.value) url.searchParams.set("article", activeArticle.value.id)
    else url.searchParams.delete("article")
  } else {
    url.searchParams.delete("topic")
    url.searchParams.delete("article")
  }
  history.replaceState(null, "", url.toString())
}

const selectTopic = (topic, article) => {
  activeTopicId.value = topic.id
  activeArticleId.value = (article || topic.articles[0]).id
  syncUrl()
  window.scrollTo({ top: 0, behavior: "smooth" })
}

const goOverview = () => {
  activeTopicId.value = null
  activeArticleId.value = null
  syncUrl()
  window.scrollTo({ top: 0, behavior: "smooth" })
}

// ---------- Language switch ----------
let unmounted = false
watch(locale, async (lang) => {
  const content = await loadManual(lang)
  if (unmounted || lang !== locale.value) return
  topics.value = content
  syncUrl() // the switcher navigates with the router's query, which misses the article
})

// ---------- Keyboard: ← / → between articles ----------
const onKeydown = (e) => {
  if (!activeTopic.value || e.ctrlKey || e.metaKey || e.altKey) return
  const tag = document.activeElement?.tagName
  if (tag === "INPUT" || tag === "TEXTAREA") return
  if (e.key === "ArrowLeft" && prevArticle.value) selectTopic(activeTopic.value, prevArticle.value)
  if (e.key === "ArrowRight" && nextArticle.value) selectTopic(activeTopic.value, nextArticle.value)
}

onMounted(() => {
  window.addEventListener("keydown", onKeydown)

  /* the footer lives in V6Shell, one level above this page */
  const footer = document.querySelector(".v6-footer")
  if (footer) {
    footerObserver = new IntersectionObserver(([entry]) => { footerVisible.value = entry.isIntersecting })
    footerObserver.observe(footer)
  }
})

onBeforeUnmount(() => {
  unmounted = true
  window.removeEventListener("keydown", onKeydown)
  footerObserver?.disconnect()
})
</script>

<style scoped>
/* Manual layout — shared tokens/chrome live in src/styles/v6.css */
.v6-manual { position: relative; z-index: 1; }

.v6man-layout {
  max-width: var(--v6-container);
  margin: 0 auto;
  padding: var(--v6-document-top) var(--v6-gutter) var(--v6-document-bottom);
  display: grid;
  grid-template-columns: 264px 1fr;
  gap: clamp(2rem, 4vw, 4rem);
  align-items: start;
}

/* ── sidebar ── */
.v6man-side {
  position: sticky;
  top: 6rem;
  max-height: calc(100vh - 8rem);
  overflow-y: auto;
  scrollbar-width: thin;
}
.v6man-search {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.6rem 0.8rem;
  margin-bottom: 1.1rem;
  border: 1px solid var(--v6-line);
  border-radius: 10px;
  background: var(--v6-panel);
  transition: border-color 0.25s ease;
}
.v6man-search:focus-within { border-color: var(--v6-line-strong); }
.v6man-search svg { flex: none; width: 15px; height: 15px; color: var(--v6-faint); }
.v6man-search:focus-within svg { color: var(--v6-gold); }
.v6man-search input {
  width: 100%;
  background: transparent;
  border: 0;
  outline: none;
  color: var(--v6-ink);
  font-size: 0.85rem;
}
.v6man-search input::placeholder { color: var(--v6-faint); }
.v6man-search input::-webkit-search-cancel-button { display: none; }

.v6man-overview-link {
  display: block;
  width: 100%;
  padding: 0.7rem 0.2rem;
  border: 0;
  border-bottom: 1px solid var(--v6-line);
  background: transparent;
  cursor: pointer;
  text-align: left;
  font-family: var(--v6-mono);
  font-size: 0.7rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--v6-muted);
  transition: color 0.2s ease;
}
.v6man-overview-link:hover { color: var(--v6-ink); }
.v6man-overview-link.active { color: var(--v6-gold); }

.v6man-topic { border-bottom: 1px solid var(--v6-line); }
.v6man-topic-btn {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  width: 100%;
  padding: 0.75rem 0.2rem;
  border: 0;
  background: transparent;
  cursor: pointer;
  text-align: left;
  font-family: var(--v6-mono);
  font-size: 0.7rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--v6-muted);
  transition: color 0.2s ease;
}
.v6man-topic-btn:hover { color: var(--v6-ink); }
.v6man-topic-btn.active { color: var(--v6-gold); }
.v6man-topic-btn svg {
  width: 12px;
  height: 12px;
  margin-left: auto;
  transition: transform 0.3s ease;
}
.v6man-topic-btn svg.open { transform: rotate(180deg); }
.v6man-idx {
  font-family: var(--v6-mono);
  font-size: 0.64rem;
  color: var(--v6-faint);
  font-variant-numeric: tabular-nums;
}
.v6man-topic-btn.active .v6man-idx { color: var(--v6-gold); }

.v6man-articles {
  display: flex;
  flex-direction: column;
  padding: 0 0 0.7rem;
  border-left: 1px solid var(--v6-line);
  margin-left: 0.55rem;
}
.v6man-articles button {
  padding: 0.42rem 0 0.42rem 1rem;
  border: 0;
  background: transparent;
  cursor: pointer;
  text-align: left;
  font-size: 0.86rem;
  color: var(--v6-muted);
  transition: color 0.2s ease;
  position: relative;
}
.v6man-articles button:hover { color: var(--v6-ink); }
.v6man-articles button.active { color: var(--v6-gold); }
.v6man-articles button.active::before {
  content: "";
  position: absolute;
  left: -1px;
  top: 20%;
  bottom: 20%;
  width: 2px;
  background: var(--v6-gold);
}
.v6man-noresults {
  margin: 1rem 0 0;
  font-family: var(--v6-mono);
  font-size: 0.68rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--v6-faint);
}

/* ── content views ── */
.v6man-view { animation: v6man-in 0.45s cubic-bezier(0.22, 1, 0.36, 1); }
@keyframes v6man-in {
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: translateY(0); }
}
@media (prefers-reduced-motion: reduce) {
  .v6man-view { animation: none; }
}
.v6man-title { font-size: clamp(2.2rem, 4.6vw, 3.6rem); }
.v6man-sub { max-width: 34rem; color: var(--v6-muted); margin: 0; }

/* overview cards */
.v6man-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.1rem;
  margin-top: 2.6rem;
}
.v6man-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 1.4rem 1.4rem 1.2rem;
  border: 1px solid var(--v6-line);
  border-radius: 16px;
  background: linear-gradient(165deg, var(--v6-panel), rgba(12, 21, 18, 0.22));
  cursor: pointer;
  text-align: left;
  transition: border-color 0.3s ease, transform 0.3s ease;
}
.v6.light .v6man-card {
  background: linear-gradient(165deg, rgba(255, 255, 255, 0.72), rgba(238, 244, 240, 0.4));
}
.v6man-card:hover { border-color: var(--v6-line-strong); transform: translateY(-3px); }
.v6man-card h2 {
  margin: 0.8rem 0 0.4rem;
  font-family: var(--v6-display);
  font-weight: 700;
  font-size: 1.08rem;
  letter-spacing: -0.01em;
  color: var(--v6-ink);
}
.v6man-card p {
  margin: 0;
  color: var(--v6-muted);
  font-size: 0.88rem;
  line-height: 1.55;
}
.v6man-card-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  margin-top: 1.1rem;
  padding-top: 0.8rem;
  border-top: 1px solid var(--v6-line);
  font-family: var(--v6-mono);
  font-size: 0.62rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--v6-faint);
}
.v6man-card:hover .v6man-card-foot { color: var(--v6-gold); }

/* article view */
.v6man-crumb {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-bottom: 2rem;
  font-family: var(--v6-mono);
  font-size: 0.66rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--v6-faint);
}
.v6man-crumb button {
  border: 0;
  background: transparent;
  cursor: pointer;
  font: inherit;
  letter-spacing: inherit;
  text-transform: inherit;
  color: var(--v6-muted);
  padding: 0;
  transition: color 0.2s ease;
}
.v6man-crumb button:hover { color: var(--v6-gold-hi); }
.v6man-crumb-here { color: var(--v6-gold); }
.v6man-article-title { margin: 1.2rem 0 0; }
.v6man-body { margin-top: 2rem; max-width: 60rem; }
.v6man-body p,
.v6man-body ul,
.v6man-body ol,
.v6man-body aside {
  max-width: 44rem;
  margin: 0 0 1.2rem;
  color: var(--v6-muted);
  font-size: 1rem;
  line-height: 1.75;
}
.v6man-body > p:first-child { color: var(--v6-ink); }
.v6man-body strong { color: var(--v6-ink); font-weight: 600; }
.v6man-body h2 {
  margin: 2.2rem 0 0.8rem;
  font-family: var(--v6-display);
  font-weight: 700;
  font-size: 1.15rem;
  color: var(--v6-ink);
}
.v6man-body ul,
.v6man-body ol { padding-left: 1.3rem; }
.v6man-body ul { list-style: disc; }
.v6man-body ol { list-style: decimal; }
.v6man-body li { margin-bottom: 0.45rem; }
.v6man-body li::marker { color: var(--v6-gold); }
.v6man-body aside {
  padding: 0.8rem 1.1rem;
  border-left: 2px solid var(--v6-gold);
  background: var(--v6-panel);
  font-size: 0.92rem;
}
.v6man-body figure { margin: 1.8rem 0 2rem; }
.v6man-body img,
.v6man-body video {
  display: block;
  width: 100%;
  height: auto;
  border: 1px solid var(--v6-line);
  border-radius: 12px;
}
.v6man-body figcaption {
  margin-top: 0.6rem;
  font-family: var(--v6-mono);
  font-size: 0.62rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--v6-faint);
}

/* prev / next */
.v6man-pager {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.1rem;
  margin-top: 3.2rem;
  padding-top: 1.6rem;
  border-top: 1px solid var(--v6-line);
  max-width: 60rem;
}
.v6man-pager button {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 0.95rem 1.1rem;
  border: 1px solid var(--v6-line);
  border-radius: 12px;
  background: transparent;
  cursor: pointer;
  text-align: left;
  transition: border-color 0.25s ease;
}
.v6man-pager button:hover { border-color: var(--v6-line-strong); }
.v6man-pager-next { align-items: flex-end; text-align: right; grid-column: 2; }
.v6man-pager-label {
  font-family: var(--v6-mono);
  font-size: 0.6rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--v6-faint);
}
.v6man-pager button:hover .v6man-pager-label { color: var(--v6-gold); }
.v6man-pager-title {
  font-family: var(--v6-display);
  font-weight: 700;
  font-size: 0.94rem;
  color: var(--v6-ink);
}
.v6man-pager-home { justify-content: center; }

/* ── mobile ── */
.v6man-scrim { display: none; }
.v6man-fab { display: none; }

@media (max-width: 900px) {
  .v6man-layout { grid-template-columns: 1fr; }
  .v6man-cards { grid-template-columns: 1fr; }
  .v6man-pager { grid-template-columns: 1fr; }
  .v6man-pager-next { grid-column: auto; }
  .v6man-search input { font-size: 1rem; }

  .v6man-scrim {
    display: block;
    position: fixed;
    inset: 0;
    z-index: 40;
    background: rgba(2, 8, 14, 0.55);
    backdrop-filter: blur(4px);
  }
  .v6man-side {
    position: fixed;
    top: 0;
    left: 0;
    bottom: 0;
    z-index: 41;
    width: min(20rem, 85vw);
    max-height: none;
    padding: 5.5rem 1.2rem 6rem;
    background: rgba(9, 14, 22, 0.97);
    border-right: 1px solid var(--v6-line);
    transform: translateX(-100%);
    transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .v6.light .v6man-side { background: rgba(250, 252, 253, 0.98); }
  .v6man-side.open { transform: translateX(0); }

  .v6man-fab {
    position: fixed;
    bottom: calc(1.4rem + env(safe-area-inset-bottom));
    left: max(1.4rem, env(safe-area-inset-left));
    z-index: 42;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.55rem;
    min-height: 44px;
    padding: 0.7rem 1.1rem;
    border: 1px solid var(--v6-line-strong);
    border-radius: 999px;
    background: rgba(9, 14, 22, 0.92);
    backdrop-filter: blur(10px);
    cursor: pointer;
    font-family: var(--v6-mono);
    font-size: 0.66rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--v6-gold);
  }
  .v6.light .v6man-fab { background: rgba(250, 252, 253, 0.95); }
  .v6man-fab svg { width: 14px; height: 14px; }
  .v6man-fab {
    transition: opacity 0.25s ease, transform 0.25s ease;
  }
  .v6man-fab.is-hidden {
    opacity: 0;
    transform: translateY(0.5rem);
    pointer-events: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .v6man-fab { transition: none; }
}
</style>
