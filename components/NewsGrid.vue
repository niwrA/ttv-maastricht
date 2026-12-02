<script setup lang="ts">
type NewsEvent = {
  typeLabel?: string
  typeIcon?: 'calendar'
  dateTime: string
  dateLabel: string
  tournamentTime: string
  receptionTime: string
  location: string
  calendarUrl: string
}

type FeaturedArticle = {
  greeting: string
  paragraphs: string[]
  registrationEmail?: string
  signOff: string[]
}

type NewsItem = {
  date: string
  category: string
  title: string
  excerpt: string
  url: string
  internal?: boolean
  image?: string
  alt?: string
  event?: NewsEvent
  featuredArticle?: FeaturedArticle
}

const props = defineProps<{ items: NewsItem[]; locale?: 'nl' | 'en' }>()
const locale = computed(() => props.locale || 'nl')
const presentation = (item: NewsItem) => item.event ? 'event' : item.image ? 'image' : 'editorial'
const columns = computed(() => [
  { featured: true, items: props.items.slice(0, 1) },
  { featured: false, items: props.items.slice(1) }
].filter(column => column.items.length))
</script>

<template>
  <div class="news-grid">
    <div v-for="column in columns" :key="String(column.featured)" class="news-column">
    <article
      v-for="item in column.items"
      :key="item.url"
      class="news-card"
      :class="[
        { 'news-card-featured': column.featured },
        `news-card--${presentation(item)}`
      ]"
    >
      <template v-if="item.event">
        <div class="news-event-date">
          <div v-if="item.event.typeIcon === 'calendar'" class="news-event-icon-column" aria-hidden="true">
            <span class="news-event-type-icon"></span>
          </div>
          <div class="news-event-banner-labels">
            <strong v-if="item.event.typeLabel">{{ item.event.typeLabel }}</strong>
            <span>{{ locale === 'en' ? 'SAVE THE DATE' : 'ZET IN JE AGENDA' }}</span>
          </div>
          <div class="news-event-date-and-time">
            <time :datetime="item.event.dateTime">{{ item.event.dateLabel }}</time>
            <strong>{{ item.event.tournamentTime }}</strong>
          </div>
        </div>
        <div class="news-event-content">
          <div class="news-meta"><span>{{ item.category }}</span><time>{{ item.date }}</time></div>
          <h3><NuxtLink :to="item.url">{{ item.title }}</NuxtLink></h3>
          <p>{{ item.excerpt }}</p>
          <div class="news-event-details">
            <div><span>{{ locale === 'en' ? 'Tournament starts' : 'Toernooi start' }}</span><strong>{{ item.event.tournamentTime }}</strong></div>
            <div><span>{{ locale === 'en' ? 'Reception starts' : 'Receptie start' }}</span><strong>{{ item.event.receptionTime }}</strong></div>
            <div><span>{{ locale === 'en' ? 'Location' : 'Locatie' }}</span><strong>{{ item.event.location }}</strong></div>
          </div>
          <div v-if="column.featured && item.featuredArticle" class="news-event-full-article">
            <p class="news-event-greeting">{{ item.featuredArticle.greeting }}</p>
            <p v-for="(paragraph, paragraphIndex) in item.featuredArticle.paragraphs" :key="paragraphIndex">{{ paragraph }}</p>
            <p v-if="item.featuredArticle.registrationEmail">
              {{ locale === 'en' ? 'You can also register by email at' : 'Je kunt je ook aanmelden per e-mail via' }}
              <a :href="`mailto:${item.featuredArticle.registrationEmail}`">{{ item.featuredArticle.registrationEmail }}</a>.
            </p>
            <div class="news-event-signoff"><p v-for="(line, lineIndex) in item.featuredArticle.signOff" :key="`signoff-${lineIndex}`">{{ line }}</p></div>
          </div>
          <div class="news-event-actions">
            <NuxtLink :to="item.url" class="news-read">{{ locale === 'en' ? 'Read article' : 'Lees bericht' }} <b aria-hidden="true">&#8599;</b></NuxtLink>
            <a class="news-calendar-link" :href="item.event.calendarUrl" download>{{ locale === 'en' ? 'Add to calendar' : 'Voeg toe aan agenda' }} <span aria-hidden="true">&#8595;</span></a>
          </div>
        </div>
      </template>
      <NuxtLink
        v-else
        class="news-card-link"
        :to="item.url"
        :external="!item.internal"
        :target="item.internal ? undefined : '_blank'"
        :rel="item.internal ? undefined : 'noopener noreferrer'"
        :aria-label="`${item.title}: ${locale === 'en' ? 'read the article' : 'lees het bericht'}`"
      >
        <div v-if="item.image" class="news-image"><img :src="item.image" :alt="item.alt || ''" loading="lazy"><span>{{ item.category }}</span></div>
        <div class="news-card-content">
          <div class="news-meta"><span>{{ item.category }}</span><time>{{ item.date }}</time></div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.excerpt }}</p>
          <span class="news-read">{{ item.image ? (locale === 'en' ? 'Read article' : 'Lees bericht') : (locale === 'en' ? 'Read more' : 'Lees meer') }} <b aria-hidden="true">&#8599;</b></span>
        </div>
      </NuxtLink>
    </article>
    </div>
  </div>
</template>
