<?php
/**
 * AI Provider Abstraction Interface
 */

interface AIProviderInterface {
    public function generateFlashcards(array $config): array;
}
