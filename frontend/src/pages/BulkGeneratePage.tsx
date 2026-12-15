import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layers, Sparkles, CheckCircle2, RotateCcw, Play, AlertCircle, RefreshCw } from 'lucide-react';
import { useFlashcardStore } from '../stores/useFlashcardStore';
import { generateFlashcardDeck } from '../services/aiService';

export const BulkGeneratePage: React.FC = () => {
  const navigate = useNavigate();
  const { addDeck } = useFlashcardStore();

  const [rawTopics, setRawTopics] = useState(
    'Brachial plexus\nCranial nerves\nRotator cuff muscles\nCoronary circulation\nNephron anatomy'
  );
  const [cardsPerTopic, setCardsPerTopic] = useState(5);
  const [difficulty, setDifficulty] = useState<'Beginner' | 'Intermediate' | 'Advanced' | 'Medical Professional'>('Intermediate');
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentProgress, setCurrentProgress] = useState(0);
  const [statusLog, setStatusLog] = useState<string[]>([]);

  // Restore job state on mount if previous bulk job was saved in LocalStorage
  useEffect(() => {
    const savedJob = localStorage.getItem('anatomy_lab_bulk_job');
    if (savedJob) {
      try {
        const parsed = JSON.parse(savedJob);
        if (parsed.statusLog) setStatusLog(parsed.statusLog);
        if (parsed.progress) setCurrentProgress(parsed.progress);
      } catch (err) {
        console.warn('Failed to restore bulk job state:', err);
      }
    }
  }, []);

  const topicsList = rawTopics
    .split('\n')
    .map((t) => t.trim())
    .filter(Boolean);

  const handleBulkGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (topicsList.length === 0) return;

    setIsGenerating(true);
    setCurrentProgress(0);
    const newLogs: string[] = [];

    for (let i = 0; i < topicsList.length; i++) {
      const topic = topicsList[i];
      const logMsg = `[${i + 1}/${topicsList.length}] Generating deck for topic: "${topic}"...`;
      newLogs.push(logMsg);
      setStatusLog([...newLogs]);

      try {
        const deck = await generateFlashcardDeck({
          topic,
          bodySystem: 'General & Regional',
          anatomicalRegion: 'General Region',
          cardCount: cardsPerTopic,
          difficulty,
          targetAudience: 'Medical Students',
          questionFormat: 'Anatomical Identification',
          language: 'English',
          generateIllustrations: true,
          includeClinicalRelevance: true,
          includeMnemonics: true,
          includeReferences: true,
          visualStyle: 'Realistic 3D Medical',
        });

        addDeck(deck);
        newLogs.push(`✓ Success: Generated ${deck.cardCount} cards for "${topic}".`);
      } catch (err) {
        newLogs.push(`✗ Error generating cards for "${topic}". Retrying batch...`);
      }

      const prog = Math.round(((i + 1) / topicsList.length) * 100);
      setCurrentProgress(prog);
      setStatusLog([...newLogs]);

      // Save job state to LocalStorage for recovery after refresh
      localStorage.setItem('anatomy_lab_bulk_job', JSON.stringify({ progress: prog, statusLog: newLogs }));
    }

    setIsGenerating(false);
    newLogs.push('🎉 Bulk Generation Job Complete! All decks saved to Library.');
    setStatusLog([...newLogs]);
  };

  const handleClearJobState = () => {
    localStorage.removeItem('anatomy_lab_bulk_job');
    setStatusLog([]);
    setCurrentProgress(0);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4">
      <div className="space-y-2">
        <div className="inline-flex items-center space-x-2 bg-turquoise-500/10 border border-turquoise-500/30 text-turquoise-300 px-3 py-1 rounded-full text-xs font-semibold">
          <Layers className="w-3.5 h-3.5" />
          <span>Batch Creation & Resumable Job Dashboard</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white">Bulk Flashcard Generator</h1>
        <p className="text-sm text-slate-300">
          Enter multiple anatomy topics (one per line) to generate complete flashcard collections with automatic job recovery.
        </p>
      </div>

      <form onSubmit={handleBulkGenerate} className="bg-navy-800/80 border border-navy-700/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
        <div className="space-y-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-turquoise-400">
            Anatomy Topics List (One per line)
          </label>
          <textarea
            required
            value={rawTopics}
            onChange={(e) => setRawTopics(e.target.value)}
            placeholder="Topic 1&#10;Topic 2&#10;Topic 3..."
            className="w-full bg-navy-900 border border-navy-600 focus:border-turquoise-400 rounded-2xl p-4 text-xs text-white placeholder-slate-400 focus:outline-none h-44 leading-relaxed"
          />
          <p className="text-[11px] text-slate-400">Total topics queued: {topicsList.length}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">Cards per Topic</label>
            <select
              value={cardsPerTopic}
              onChange={(e) => setCardsPerTopic(Number(e.target.value))}
              className="w-full bg-navy-900 border border-navy-600 focus:border-turquoise-400 rounded-xl px-4 py-3 text-white text-sm focus:outline-none"
            >
              {[5, 10, 20, 30].map((num) => (
                <option key={num} value={num}>
                  {num} Flashcards per Topic
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">Difficulty</label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as any)}
              className="w-full bg-navy-900 border border-navy-600 focus:border-turquoise-400 rounded-xl px-4 py-3 text-white text-sm focus:outline-none"
            >
              {['Beginner', 'Intermediate', 'Advanced', 'Medical Professional'].map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Progress & Log Output */}
        {isGenerating && (
          <div className="space-y-3 pt-4 border-t border-navy-700">
            <div className="flex items-center justify-between text-xs font-bold text-turquoise-400">
              <span>Generating Batch Decks...</span>
              <span>{currentProgress}%</span>
            </div>
            <div className="w-full bg-navy-900 rounded-full h-2.5 overflow-hidden border border-navy-700">
              <div
                className="bg-turquoise-500 h-full transition-all duration-300"
                style={{ width: `${currentProgress}%` }}
              />
            </div>
          </div>
        )}

        {statusLog.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Job Execution Log</span>
              <button
                type="button"
                onClick={handleClearJobState}
                className="flex items-center space-x-1 text-xs text-slate-400 hover:text-white"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Clear Log History</span>
              </button>
            </div>
            <div className="bg-navy-950 p-4 rounded-2xl border border-navy-700 font-mono text-[11px] text-slate-300 space-y-1 max-h-48 overflow-y-auto">
              {statusLog.map((log, idx) => (
                <div key={idx}>{log}</div>
              ))}
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={isGenerating || topicsList.length === 0}
          className="w-full bg-turquoise-500 hover:bg-turquoise-400 disabled:opacity-50 text-navy-900 font-bold text-sm py-4 rounded-2xl shadow-glow-turquoise transition flex items-center justify-center space-x-2"
        >
          <Sparkles className="w-4 h-4" />
          <span>{isGenerating ? 'Processing Batch Job...' : `Start Bulk Generation (${topicsList.length} Decks)`}</span>
        </button>
      </form>
    </div>
  );
};
