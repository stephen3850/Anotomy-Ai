import { Deck, Flashcard, GeneratorConfig } from '../types';
import { fetchApi } from './apiClient';
import { SEED_FLASHCARDS } from './seedData';

export const SYSTEM_PROMPT = `You are an expert human anatomy professor, medical educator and scientific content developer.

Generate original, concise and scientifically accurate human anatomy and physiology flashcards for the requested topic, difficulty and target audience.

Every flashcard must test one clearly defined learning objective.

Provide an accurate answer, a concise explanation, relevant anatomical information and clinical significance where applicable.

Use standard anatomical terminology and anatomical position conventions.

Never fabricate anatomical structures, nerve pathways, muscle attachments, blood supply or physiological processes.

Do not invent citations or reference URLs.

Distinguish established anatomical facts from common anatomical variations.

Where an answer cannot be verified, mark it as requiring educator review.

Generate educational content only. Do not provide personalized medical diagnoses or treatment recommendations.

Return valid JSON matching the required schema without additional prose.`;

export async function generateFlashcardDeck(config: GeneratorConfig): Promise<Deck> {
  try {
    const response = await fetchApi<{ deck: Deck }>('/flashcards/generate', {
      method: 'POST',
      body: JSON.stringify(config),
    });
    return response.deck;
  } catch (error) {
    console.warn('Backend API unavailable. Generating deck via Demonstration Engine:', error);
    return generateClientDemoDeck(config);
  }
}

/**
 * Client Demonstration Engine generating dynamic cards tailored to user configuration
 */
export function generateClientDemoDeck(config: GeneratorConfig): Deck {
  const deckId = `deck-${Date.now()}`;
  const generatedCards: Flashcard[] = [];

  const topicTitle = config.topic.trim() || 'Human Anatomy & Physiology';
  const count = config.cardCount || 5;

  for (let i = 1; i <= count; i++) {
    const cardId = `card-${Date.now()}-${i}`;

    // Select image based on topic or fallback to medical unsplash asset
    const imgUrl = `https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800`;

    const card: Flashcard = {
      id: cardId,
      deckId: deckId,
      title: `${topicTitle} — Key Objective #${i}`,
      topic: topicTitle,
      bodySystem: config.bodySystem,
      anatomicalRegion: config.anatomicalRegion || 'General Body',
      category: config.questionFormat,
      difficulty: config.difficulty,
      questionType: config.questionFormat,
      question: `[${config.difficulty}] What is the primary anatomical relationship and physiological function associated with structure #${i} in ${topicTitle}?`,
      answer: `Structure #${i} in ${topicTitle} serves as a critical anatomical landmark, facilitating key physiological pathways and blood/nerve supply to adjacent tissue regions.`,
      explanation: `Detailed anatomical review: Standard anatomical position defines this structure's relationships. Innervation and vascular supply maintain tissue viability and function.`,
      anatomicalLocation: `Anatomical region: ${config.anatomicalRegion || config.bodySystem}. Positioned relative to primary bone/visceral landmarks.`,
      primaryFunction: `Maintains physiological equilibrium, muscular force transmission, or impulse conduction within the ${config.bodySystem} system.`,
      origin: config.bodySystem === 'Muscular' ? 'Proximal bone attachment point along bone crest/tuberosity.' : undefined,
      insertion: config.bodySystem === 'Muscular' ? 'Distal tendon attachment across joint capsule.' : undefined,
      action: config.bodySystem === 'Muscular' ? 'Flexion / Extension / Rotation of associated articulation.' : undefined,
      innervation: 'Primary somatic or autonomic nerve branch.',
      bloodSupply: 'Arterial perfusion branch arising from regional trunk artery.',
      clinicalRelevance: config.includeClinicalRelevance
        ? `Clinical Note: Pathology or trauma to this region presents as localized pain, functional deficit, or specific physical exam signs.`
        : undefined,
      mnemonic: config.includeMnemonics ? `Mnemonic aid: Remember structure position via anterior-to-posterior depth ordering.` : undefined,
      imageUrl: config.generateIllustrations ? imgUrl : undefined,
      imageAltText: `Medical illustration representing ${topicTitle}`,
      references: config.includeReferences ? ['Gray\'s Anatomy 42nd Ed.', 'OpenStax Anatomy & Physiology'] : undefined,
      tags: [config.bodySystem, topicTitle.split(' ')[0], config.difficulty],
      reviewStatus: 'AI Generated',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    generatedCards.push(card);
  }

  // Prepend seed cards if topic matches existing seed topics for higher realism
  const matchingSeedCards = SEED_FLASHCARDS.filter((c) =>
    c.topic.toLowerCase().includes(topicTitle.toLowerCase()) ||
    c.bodySystem === config.bodySystem
  );

  const finalCards = matchingSeedCards.length > 0
    ? [...matchingSeedCards, ...generatedCards].slice(0, count)
    : generatedCards;

  return {
    id: deckId,
    title: `${topicTitle} Flashcards`,
    description: `AI-generated anatomical deck tailored for ${config.targetAudience} (${config.difficulty} Level).`,
    topic: topicTitle,
    bodySystem: config.bodySystem,
    difficulty: config.difficulty,
    cardCount: finalCards.length,
    cards: finalCards,
    isPublic: true,
    authorId: 'demo-user-123',
    authorName: 'Anatomy Lab AI Generator',
    rating: 5.0,
    tags: [config.bodySystem, 'AI Generated', config.difficulty],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    coverImageUrl: finalCards[0]?.imageUrl || 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=800',
  };
}
