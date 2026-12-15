<?php
/**
 * Unified Interface for AI Text & Flashcard Generation Providers
 */
interface AIProviderInterface {
    public function generateFlashcards(array $config): array;
    public function testConnection(): bool;
    public function getProviderName(): string;
}
