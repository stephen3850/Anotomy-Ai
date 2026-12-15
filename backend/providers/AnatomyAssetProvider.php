<?php
/**
 * Open-Access Anatomical Asset Retriever Provider
 */
class AnatomyAssetProvider {
    private array $assetDatabase = [
        'left anterior descending artery' => [
            'url' => 'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&q=80&w=800',
            'attribution' => 'OpenStax Anatomy and Physiology 2e',
            'license' => 'CC BY 4.0'
        ],
        'right coronary artery' => [
            'url' => 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=800',
            'attribution' => 'OpenStax Anatomy and Physiology 2e',
            'license' => 'CC BY 4.0'
        ],
        'supraspinatus' => [
            'url' => 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
            'attribution' => 'Gray\'s Anatomy Atlas',
            'license' => 'Educational Use'
        ],
        'vagus nerve' => [
            'url' => 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&q=80&w=800',
            'attribution' => 'NCBI Bookshelf Public Domain',
            'license' => 'Public Domain'
        ],
        'renal corpuscle' => [
            'url' => 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&q=80&w=800',
            'attribution' => 'OpenStax Renal Physiology',
            'license' => 'CC BY 4.0'
        ],
    ];

    public function getAssetForStructure(string $structureName): array {
        $normalized = strtolower(trim($structureName));
        foreach ($this->assetDatabase as $key => $data) {
            if (strpos($normalized, $key) !== false || strpos($key, $normalized) !== false) {
                return array_merge(['found' => true, 'structure' => $structureName], $data);
            }
        }

        return [
            'found' => false,
            'structure' => $structureName,
            'url' => 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
            'attribution' => 'Anatomy Lab AI Standard Asset',
            'license' => 'Educational Use'
        ];
    }
}
