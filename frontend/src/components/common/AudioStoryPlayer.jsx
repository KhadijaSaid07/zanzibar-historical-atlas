import { useEffect, useState } from 'react';
import { Pause, Play, Square, Volume2 } from 'lucide-react';

/**
 * Accessible audio player supporting real audio files (when uploaded)
 * or an honest browser Read-Aloud preview of the written transcript.
 */
export function AudioStoryPlayer({ title, audioUrl, transcript, recordingStatus }) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const supportsSpeech =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  useEffect(() => {
    return () => {
      if (supportsSpeech) {
        window.speechSynthesis.cancel();
      }
    };
  }, [supportsSpeech]);

  const handleToggleSpeech = () => {
    if (!supportsSpeech) return;

    if (isSpeaking && !isPaused) {
      window.speechSynthesis.pause();
      setIsPaused(true);
      return;
    }

    if (isSpeaking && isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(`${title}. ${transcript}`);
    utterance.lang = 'en-US';
    utterance.rate = 0.96;
    utterance.onend = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };
    utterance.onerror = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };
    setIsSpeaking(true);
    setIsPaused(false);
    window.speechSynthesis.speak(utterance);
  };

  const handleStop = () => {
    if (!supportsSpeech) return;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setIsPaused(false);
  };

  if (audioUrl) {
    return (
      <div className="rounded-2xl bg-ivory p-4 ring-1 ring-border-warm">
        <audio controls src={audioUrl} className="w-full" aria-label={`Play ${title}`}>
          Your browser does not support audio playback.
        </audio>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-ivory p-4 ring-1 ring-border-warm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleToggleSpeech}
            disabled={!supportsSpeech}
            aria-label={isSpeaking && !isPaused ? `Pause ${title}` : `Play read-aloud for ${title}`}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-charcoal px-4.5 py-2 text-xs font-medium text-soft-white transition-colors hover:bg-heritage disabled:opacity-50 cursor-pointer"
          >
            {isSpeaking && !isPaused ? (
              <>
                <Pause className="h-4 w-4" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>{isPaused ? 'Resume' : 'Listen (Read-Aloud Preview)'}</span>
              </>
            )}
          </button>

          {isSpeaking && (
            <button
              type="button"
              onClick={handleStop}
              aria-label="Stop narration"
              className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-full bg-surface-tinted text-charcoal hover:bg-terracotta hover:text-soft-white cursor-pointer"
            >
              <Square className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <span className="inline-flex items-center gap-1.5 text-[11px] text-olive">
          <Volume2 className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
          <span>{recordingStatus}</span>
        </span>
      </div>
    </div>
  );
}
