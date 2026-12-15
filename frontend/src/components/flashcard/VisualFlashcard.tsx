import React, { useState } from 'react';
import { RotateCw, Volume2, Bookmark, Heart, ShieldCheck, AlertTriangle, Image as ImageIcon } from 'lucide-react';
import { Flashcard } from '../../types';

interface VisualFlashcardProps {
  card: Flashcard;
  isFlipped: boolean;
  onFlip: () => void;
  cardNumber?: number;
  totalCards?: number;
  onReportIssue?: () => void;
}

export const VisualFlashcard: React.FC<VisualFlashcardProps> = ({
  card,
  isFlipped,
  onFlip,
  cardNumber,
  totalCards,
  onReportIssue,
}) => {
  const [imageError, setImageError] = useState(false);

  return (
    <div
      onClick={onFlip}
      className={`min-h-[440px] w-full rounded-3xl p-6 sm:p-8 border transition-all duration-300 cursor-pointer bg-white shadow-card-hover flex flex-col justify-between relative overflow-hidden ${
        isFlipped ? 'border-teal-600 shadow-teal-glow' : 'border-borderLight hover:border-teal-400'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between text-xs text-textSecondary z-10 border-b border-borderLight pb-3">
        <div className="flex items-center space-x-2">
          <span className="bg-teal-50 border border-teal-200 text-teal-700 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
            {card.bodySystem} System
          </span>
          <span className="text-[10px] font-bold text-textSecondary uppercase tracking-widest">
            {card.difficulty}
          </span>
        </div>

        <div className="flex items-center space-x-2 text-xs font-semibold">
          {cardNumber && totalCards && (
            <span>Card {cardNumber} of {totalCards}</span>
          )}
          <span className="bg-mutedBg text-textSecondary px-2 py-0.5 rounded text-[10px]">
            {card.reviewStatus}
          </span>
        </div>
      </div>

      {/* Main Content Body */}
      <div className="py-6 space-y-4 z-10">
        {!isFlipped ? (
          /* FRONT SIDE */
          <div className="space-y-4 text-center">
            {card.imageUrl && !imageError ? (
              <div className="w-full max-w-sm h-52 mx-auto rounded-2xl overflow-hidden border border-borderLight shadow-sm relative group bg-white p-3 flex items-center justify-center">
                <img
                  src={card.imageUrl}
                  alt={card.imageAltText || card.title}
                  onError={() => setImageError(true)}
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition duration-300"
                />
                <div className="absolute top-2 right-2 bg-white/95 backdrop-blur-md text-teal-800 text-[10px] font-extrabold px-2.5 py-1 rounded-md border border-teal-200 shadow-xs">
                  Target: {card.title}
                </div>
              </div>
            ) : (
              <div className="w-full max-w-sm h-36 mx-auto rounded-2xl border border-dashed border-amber-300 bg-amber-50/40 p-4 flex flex-col items-center justify-center space-y-1 text-amber-900 text-xs">
                <ImageIcon className="w-6 h-6 text-amber-600" />
                <span className="font-bold">Anatomical Diagram: {card.title}</span>
                <span className="text-[10px] text-amber-700">Medical Atlas Illustration</span>
              </div>
            )}

            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-textSecondary">
                Question (Front)
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-textPrimary leading-snug">
                {card.question}
              </h2>
            </div>
          </div>
        ) : (
          /* BACK SIDE */
          <div className="space-y-4 text-left">
            <div className="flex items-center justify-between border-b border-borderLight pb-2">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-teal-700">Correct Anatomical Name</span>
                <h2 className="text-2xl font-extrabold text-textPrimary">{card.title}</h2>
              </div>
            </div>

            <div className="space-y-2.5 text-xs text-textSecondary">
              <div className="bg-pageBg border border-borderLight p-3.5 rounded-xl space-y-1">
                <strong className="text-textPrimary block font-bold">Answer & Explanation:</strong>
                <p className="text-textPrimary font-semibold">{card.answer}</p>
                <p className="text-textSecondary leading-relaxed">{card.explanation}</p>
              </div>

              {card.anatomicalLocation && (
                <p><strong className="text-teal-700 font-bold">Location:</strong> {card.anatomicalLocation}</p>
              )}
              {card.primaryFunction && (
                <p><strong className="text-teal-700 font-bold">Primary Function:</strong> {card.primaryFunction}</p>
              )}
              {card.origin && (
                <p><strong className="text-amber-600 font-bold">Origin:</strong> {card.origin} | <strong className="text-amber-600 font-bold">Insertion:</strong> {card.insertion}</p>
              )}
              {card.innervation && (
                <p><strong className="text-purple-600 font-bold">Innervation:</strong> {card.innervation} | <strong className="text-purple-600 font-bold">Blood Supply:</strong> {card.bloodSupply}</p>
              )}
              {card.clinicalRelevance && (
                <div className="bg-rose-50 border border-rose-200 text-rose-800 p-3 rounded-xl">
                  <strong className="font-bold">Clinical Significance:</strong> {card.clinicalRelevance}
                </div>
              )}
              {card.mnemonic && (
                <div className="bg-purple-50 border border-purple-200 text-purple-900 p-3 rounded-xl font-medium">
                  <strong className="font-bold">Mnemonic Aid:</strong> {card.mnemonic}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Footer Controls */}
      <div className="flex items-center justify-between text-xs text-textSecondary pt-3 border-t border-borderLight z-10">
        {onReportIssue && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onReportIssue();
            }}
            className="flex items-center space-x-1 text-textSecondary hover:text-red-600 transition"
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Report Inaccuracy</span>
          </button>
        )}

        <div className="flex items-center space-x-1 text-teal-700 font-bold ml-auto">
          <RotateCw className="w-3.5 h-3.5" />
          <span>{isFlipped ? 'Side B (Back)' : 'Side A (Front - Click to Flip)'}</span>
        </div>
      </div>
    </div>
  );
};
