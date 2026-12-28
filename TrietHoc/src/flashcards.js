import { essays, questions } from './course'
import { conceptCards } from './flashcard-content'

const concepts = essays.flatMap((topic, index) =>
  conceptCards[index].map(([section, title, answer, slide], position) => ({
    id: 'k' + topic.n + '-' + (position + 1),
    topic: topic.n,
    chapter: topic.chapter,
    title,
    answer,
    section: topic.source.sections[section - 1].heading.replace(/^(?:\*\s*|[a-z]\)\s*)|:$/g, ''),
    slide,
  })),
)
const questionCards = questions.map((question) => {
  if (question.n === 6) {
    const definition = essays[1].source.sections[1].paragraphs[0].match(/“([^”]+)”/)
    if (definition) return { ...question, answer: definition[0], answerSource: 2 }
  }
  if (question.n === 58) {
    return {
      ...question,
      answer:
        'Tồn tại xã hội là toàn bộ sinh hoạt vật chất và các điều kiện sinh hoạt vật chất của xã hội.',
      slide: 338,
    }
  }
  return question
})

export const flashcards = [...concepts, ...questionCards]
export const cardsById = Object.fromEntries(flashcards.map((card) => [card.id, card]))
export const conceptCount = concepts.length

const day = 24 * 60 * 60 * 1000
const intervals = [1, 3, 7, 14, 30]
const roundLimit = 16
const newLimit = 8

export function cardStatus(entry, now) {
  if (!entry) return 'new'
  if (entry.due <= now) return 'due'
  return 'later'
}

export function dueCount({ schedule }, now = Date.now()) {
  return flashcards.filter((card) => cardStatus(schedule[card.id], now) === 'due').length
}

export function selectCards({ mode, topic, schedule, saved }, now) {
  const candidates = flashcards.filter((card) => !topic || card.topic === Number(topic))
  const due = candidates
    .filter((card) => cardStatus(schedule[card.id], now) === 'due')
    .sort(
      (a, b) =>
        schedule[a.id].level - schedule[b.id].level || schedule[a.id].due - schedule[b.id].due,
    )
  const fresh = candidates.filter((card) => !schedule[card.id])

  switch (mode) {
    case 'guided':
      return [
        ...due.slice(0, roundLimit),
        ...fresh.slice(0, Math.min(newLimit, Math.max(0, roundLimit - due.length))),
      ]
    case 'due':
      return due
    case 'new':
      return fresh
    case 'concepts':
      return candidates.filter((card) => !card.n)
    case 'word':
      return candidates.filter((card) => card.n)
    case 'extra':
      return candidates.filter((card) => !card.topic)
    case 'saved':
      return candidates.filter((card) => saved.includes(card.id))
    default:
      return candidates
  }
}

export function startRound(mode, topic, cards) {
  return {
    mode,
    topic,
    ids: cards.map((card) => card.id),
    pending: cards.map((card) => card.id),
    results: {},
    retried: [],
  }
}

export function cardRating(entry, rating, now) {
  if (rating === 'again') return { level: -1, due: now }

  const level = entry?.level ?? -1
  if (rating === 'partial') {
    return {
      level: Math.max(-1, level - 1),
      due: Math.min(entry?.due > now ? entry.due : Infinity, now + day),
    }
  }
  // An early successful review keeps its existing due date.
  if (entry?.due > now) return entry
  const next = Math.min(intervals.length - 1, level + 1)
  return { level: next, due: now + intervals[next] * day }
}

export function advanceRound(round, rating) {
  const [id, ...pending] = round.pending
  const retry = rating === 'again' && !round.retried.includes(id) && pending.length > 0
  if (retry) pending.splice(3, 0, id)
  return {
    ...round,
    pending,
    results: { ...round.results, [id]: rating },
    retried: retry ? [...round.retried, id] : round.retried,
  }
}

export function daysUntil(entry, now) {
  return Math.max(1, Math.ceil((entry.due - now) / day))
}
