import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { Flashcard } from '../types';

/**
 * Download a DOM element as PNG image
 */
export async function exportElementAsPNG(element: HTMLElement, filename: string = 'anatomy-flashcard.png'): Promise<void> {
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    backgroundColor: null,
  });
  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  link.click();
}

/**
 * Export Flashcard Deck as Anki-compatible CSV file
 */
export function exportDeckAsAnkiCSV(cards: Flashcard[], deckTitle: string): void {
  let csvContent = '#separator:Tab\n#html:true\n#tags column:5\n';
  csvContent += 'Front\tBack\tExplanation\tClinicalNote\tTags\n';

  cards.forEach((card) => {
    const front = card.question.replace(/\t/g, ' ').replace(/\n/g, '<br>');
    const back = card.answer.replace(/\t/g, ' ').replace(/\n/g, '<br>');
    const exp = (card.explanation || '').replace(/\t/g, ' ').replace(/\n/g, '<br>');
    const clin = (card.clinicalRelevance || '').replace(/\t/g, ' ').replace(/\n/g, '<br>');
    const tags = card.tags.join(' ');

    csvContent += `${front}\t${back}\t${exp}\t${clin}\t${tags}\n`;
  });

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `${deckTitle.toLowerCase().replace(/\s+/g, '-')}-anki.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Export Flashcard Deck as Quizlet-compatible TSV file
 */
export function exportDeckAsQuizletTSV(cards: Flashcard[], deckTitle: string): void {
  let tsvContent = '';

  cards.forEach((card) => {
    const term = card.question.replace(/\t/g, ' ').replace(/\n/g, ' ');
    const definition = `${card.answer} (Explanation: ${card.explanation})`.replace(/\t/g, ' ').replace(/\n/g, ' ');
    tsvContent += `${term}\t${definition}\n`;
  });

  const blob = new Blob([tsvContent], { type: 'text/tab-separated-values;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `${deckTitle.toLowerCase().replace(/\s+/g, '-')}-quizlet.tsv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Export deck as printable PDF sheet
 */
export async function exportDeckAsPDF(cards: Flashcard[], deckTitle: string): Promise<void> {
  const doc = new jsPDF('portrait', 'mm', 'a4');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text(`Anatomy Lab AI — ${deckTitle}`, 15, 20);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(`Total Flashcards: ${cards.length} | Generated for Medical Study`, 15, 27);

  let y = 35;

  cards.forEach((card, index) => {
    if (y > 250) {
      doc.addPage();
      y = 20;
    }

    // Card Container Box
    doc.setDrawColor(20, 184, 166);
    doc.setFillColor(248, 250, 252);
    doc.rect(15, y, 180, 42, 'FD');

    // Header
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(15, 118, 110);
    doc.text(`[${index + 1}] ${card.topic} (${card.difficulty})`, 18, y + 7);

    // Question
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    const qLines = doc.splitTextToSize(`Q: ${card.question}`, 174);
    doc.text(qLines, 18, y + 14);

    // Answer
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(30, 41, 59);
    const aLines = doc.splitTextToSize(`A: ${card.answer}`, 174);
    doc.text(aLines, 18, y + 24);

    y += 48;
  });

  doc.save(`${deckTitle.toLowerCase().replace(/\s+/g, '-')}-printable.pdf`);
}
