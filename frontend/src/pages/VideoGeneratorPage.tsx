import React, { useState, useEffect, useRef } from 'react';
import { Video, Play, Pause, Download, Sparkles, Clock, Film, CheckCircle2, Volume2 } from 'lucide-react';
import { useFlashcardStore } from '../stores/useFlashcardStore';

export const VideoGeneratorPage: React.FC = () => {
  const { currentDeck, decks } = useFlashcardStore();
  const activeDeck = currentDeck || decks[0];
  const card = activeDeck?.cards[0];

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [currentFramePhase, setCurrentFramePhase] = useState<'question' | 'countdown' | 'answer'>('question');
  const [countdown, setCountdown] = useState(3);
  const [duration, setDuration] = useState<number>(15);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [supportedCodec, setSupportedCodec] = useState<string>('Detecting...');

  // Detect supported MediaRecorder MIME types/codecs
  useEffect(() => {
    if (typeof window !== 'undefined' && 'MediaRecorder' in window) {
      if (MediaRecorder.isTypeSupported('video/webm;codecs=vp9')) {
        setSupportedCodec('video/webm;codecs=vp9 (WebM High Quality)');
      } else if (MediaRecorder.isTypeSupported('video/webm;codecs=vp8')) {
        setSupportedCodec('video/webm;codecs=vp8 (WebM Standard)');
      } else if (MediaRecorder.isTypeSupported('video/mp4')) {
        setSupportedCodec('video/mp4 (MP4 Native)');
      } else {
        setSupportedCodec('video/webm (WebM Fallback)');
      }
    } else {
      setSupportedCodec('Browser MediaRecorder API unavailable');
    }
  }, []);

  // Animation Timeline
  useEffect(() => {
    let timer: any;
    if (isPlaying) {
      if (currentFramePhase === 'question') {
        timer = setTimeout(() => setCurrentFramePhase('countdown'), 2500);
      } else if (currentFramePhase === 'countdown') {
        if (countdown > 1) {
          timer = setTimeout(() => setCountdown(countdown - 1), 1000);
        } else {
          setCurrentFramePhase('answer');
        }
      }
    }
    return () => clearTimeout(timer);
  }, [isPlaying, currentFramePhase, countdown]);

  // Render 9:16 Canvas Stream
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear background
    ctx.fillStyle = '#0B1120';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Border
    ctx.strokeStyle = '#14B8A6';
    ctx.lineWidth = 6;
    ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);

    // Header Text
    ctx.fillStyle = '#14B8A6';
    ctx.font = 'bold 20px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ANATOMY LAB AI', canvas.width / 2, 50);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '14px Inter, sans-serif';
    ctx.fillText(card?.bodySystem ? `${card.bodySystem} System` : 'Anatomy Flashcard', canvas.width / 2, 75);

    // Main Phase Content
    if (currentFramePhase === 'question') {
      ctx.fillStyle = '#2DD4BF';
      ctx.font = 'bold 16px Inter, sans-serif';
      ctx.fillText('QUESTION', canvas.width / 2, 160);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 22px Inter, sans-serif';
      const qText = card?.question || 'What is the function of the Sinoatrial node?';
      wrapText(ctx, qText, canvas.width / 2, 210, canvas.width - 60, 30);
    } else if (currentFramePhase === 'countdown') {
      ctx.fillStyle = '#F59E0B';
      ctx.font = 'bold 18px Inter, sans-serif';
      ctx.fillText('ANSWER REVEAL IN', canvas.width / 2, 220);

      ctx.fillStyle = '#FBBF24';
      ctx.font = 'extrabold 90px Inter, sans-serif';
      ctx.fillText(countdown.toString(), canvas.width / 2, 320);
    } else if (currentFramePhase === 'answer') {
      ctx.fillStyle = '#2DD4BF';
      ctx.font = 'bold 16px Inter, sans-serif';
      ctx.fillText('CORRECT ANSWER', canvas.width / 2, 150);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 24px Inter, sans-serif';
      const aText = card?.answer || 'Primary cardiac pacemaker.';
      wrapText(ctx, aText, canvas.width / 2, 190, canvas.width - 60, 30);

      ctx.fillStyle = '#CBD5E1';
      ctx.font = '14px Inter, sans-serif';
      const expText = card?.explanation || 'Generates spontaneous cardiac action potentials.';
      wrapText(ctx, expText, canvas.width / 2, 310, canvas.width - 60, 22);
    }

    // Hashtags Footer
    ctx.fillStyle = '#64748B';
    ctx.font = '12px Inter, sans-serif';
    ctx.fillText('#AnatomyLabAI #MedicalStudent #Flashcards', canvas.width / 2, canvas.height - 30);
  }, [currentFramePhase, countdown, card]);

  // Helper function to wrap text on Canvas
  const wrapText = (ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, lineHeight: number) => {
    const words = text.split(' ');
    let line = '';
    let currentY = y;

    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = ctx.measureText(testLine);
      const testWidth = metrics.width;
      if (testWidth > maxWidth && n > 0) {
        ctx.fillText(line, x, currentY);
        line = words[n] + ' ';
        currentY += lineHeight;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, x, currentY);
  };

  // Start Real Canvas Recording to File
  const handleStartRecording = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    setIsRecording(true);
    setIsPlaying(true);
    setCurrentFramePhase('question');
    setCountdown(3);
    setDownloadUrl(null);
    recordedChunksRef.current = [];

    const stream = canvas.captureStream(30); // 30 FPS
    const options = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
      ? { mimeType: 'video/webm;codecs=vp9' }
      : { mimeType: 'video/webm' };

    const recorder = new MediaRecorder(stream, options);
    mediaRecorderRef.current = recorder;

    recorder.ondataavailable = (event) => {
      if (event.data && event.data.size > 0) {
        recordedChunksRef.current.push(event.data);
      }
    };

    recorder.onstop = () => {
      const blob = new Blob(recordedChunksRef.current, { type: options.mimeType });
      const url = URL.createObjectURL(blob);
      setDownloadUrl(url);
      setIsRecording(false);
    };

    recorder.start();

    // Auto stop after duration
    setTimeout(() => {
      if (recorder.state === 'recording') {
        recorder.stop();
        setIsPlaying(false);
      }
    }, duration * 1000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center space-x-2 bg-pink-500/10 border border-pink-500/30 text-pink-300 px-3 py-1 rounded-full text-xs font-semibold">
          <Film className="w-3.5 h-3.5 text-pink-400" />
          <span>Short-Form Video Engine (MediaRecorder API)</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white">Social Media Flashcard Video Generator</h1>
        <p className="text-sm text-slate-300">
          Render 9:16 vertical short videos with animated countdowns, text reveals, and real video file exports.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* 9:16 Renderable Canvas (5 cols) */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="bg-navy-950 border-4 border-navy-700 rounded-3xl p-2 shadow-2xl overflow-hidden">
            <canvas
              ref={canvasRef}
              width={360}
              height={640}
              className="w-[270px] h-[480px] rounded-2xl block"
            />
          </div>

          {/* Controls */}
          <div className="flex items-center space-x-3 mt-4">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="bg-turquoise-500 hover:bg-turquoise-400 text-navy-900 font-bold text-xs px-4 py-2.5 rounded-xl flex items-center space-x-1.5"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isPlaying ? 'Pause' : 'Play Preview'}</span>
            </button>

            <button
              onClick={handleStartRecording}
              disabled={isRecording}
              className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500 disabled:opacity-50 text-white font-extrabold text-xs px-5 py-2.5 rounded-xl shadow-lg transition flex items-center space-x-1.5"
            >
              <Video className="w-4 h-4" />
              <span>{isRecording ? 'Recording Clip...' : 'Record Video'}</span>
            </button>
          </div>

          {downloadUrl && (
            <a
              href={downloadUrl}
              download="anatomy-flashcard-video.webm"
              className="mt-3 bg-emerald-500 hover:bg-emerald-400 text-navy-900 font-bold text-xs px-6 py-2.5 rounded-xl shadow-lg transition flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Download WebM Video File</span>
            </a>
          )}
        </div>

        {/* Video Settings Form (7 cols) */}
        <div className="lg:col-span-7 bg-navy-800/80 border border-navy-700/80 rounded-3xl p-6 space-y-6">
          <h2 className="text-lg font-bold text-white">Video Settings & Codec Info</h2>

          <div className="bg-navy-900 p-4 rounded-2xl border border-navy-700 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-widest text-turquoise-400">Detected Browser Codec</span>
            <p className="text-xs font-mono text-white">{supportedCodec}</p>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">Target Clip Duration</label>
            <div className="grid grid-cols-4 gap-2">
              {[15, 30, 45, 60].map((d) => (
                <button
                  key={d}
                  onClick={() => setDuration(d)}
                  className={`py-2 rounded-xl text-xs font-bold border transition ${
                    duration === d ? 'bg-turquoise-500/20 border-turquoise-400 text-turquoise-300' : 'bg-navy-900 border-navy-700 text-slate-300'
                  }`}
                >
                  {d} Seconds
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
