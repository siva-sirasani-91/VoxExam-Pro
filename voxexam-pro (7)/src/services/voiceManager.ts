import { normalizeText } from '../utils/commandParser';

export type VoiceManagerState =
  | 'idle'
  | 'listening'
  | 'error'
  | 'unsupported'
  | 'permission-denied';

export interface VoiceManagerEvents {
  onStatusChange?: (status: VoiceManagerState) => void;
  onResult?: (transcript: string, isFinal: boolean) => void;
  onCommand?: (command: string) => void;
  onError?: (error: string) => void;
}

class VoiceManager {
  private static instance: VoiceManager;

  private recognition: any = null;

  private status: VoiceManagerState = 'idle';

  private events: VoiceManagerEvents = {};

  private manuallyStopped = true;

  private isRestarting = false;

  private isSpeaking = false;

  private language = 'en-IN';

  private lastTranscript = '';

  private synth: SpeechSynthesis | null =
    typeof window !== 'undefined'
      ? window.speechSynthesis
      : null;

  private constructor() {
    this.initRecognition();
  }

  public static getInstance(): VoiceManager {
    if (!VoiceManager.instance) {
      VoiceManager.instance = new VoiceManager();
    }

    return VoiceManager.instance;
  }

  // =========================
  // INIT RECOGNITION
  // =========================

  private initRecognition() {
    if (typeof window === 'undefined') return;

    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      this.status = 'unsupported';

      console.error(
        'Speech Recognition not supported'
      );

      return;
    }

    this.recognition = new SpeechRecognition();

    // MORE STABLE
   // FAST + BETTER DETECTION
this.recognition.continuous = true;

this.recognition.interimResults = false;

this.recognition.lang = this.language;

this.recognition.maxAlternatives = 5;

// AUDIO EVENTS
this.recognition.onaudiostart = () => {
  console.log('Mic active');
};

this.recognition.onspeechstart = () => {
  console.log('Speech detected');
};

    // =========================
    // START
    // =========================

    this.recognition.onstart = () => {
      console.log(
        'VoiceManager: Recognition started'
      );

      this.status = 'listening';

      this.events.onStatusChange?.(this.status);
    };

    // =========================
    // END
    // =========================

    this.recognition.onend = () => {
      console.log(
        'VoiceManager: Recognition ended'
      );

      this.status = 'idle';

      this.events.onStatusChange?.(this.status);

      // Restart only if needed
      if (
        !this.manuallyStopped &&
        !this.isSpeaking
      ) {
        this.safeRestart();
      }
    };

    // =========================
    // ERROR
    // =========================

    this.recognition.onerror = (event: any) => {

  if (
    event.error !== 'aborted' &&
    event.error !== 'no-speech'
  ) {

    console.error(
      'VoiceManager Error:',
      event.error
    );
  }
      switch (event.error) {
        case 'not-allowed':
        case 'service-not-allowed':
          this.status = 'permission-denied';
          this.manuallyStopped = true;
          break;

        case 'aborted':
        case 'no-speech':
          return;

        default:
          this.status = 'error';
      }

      this.events.onStatusChange?.(this.status);

      this.events.onError?.(event.error);
    };

    // =========================
    // RESULT
    // =========================

    this.recognition.onresult = (event: any) => {

  const result =
    event.results[
      event.results.length - 1
    ];

  const transcript =
    result[0].transcript
      .toLowerCase()
      .trim();

  console.log(
    'FINAL TRANSCRIPT:',
    transcript
  );

  if (result.isFinal) {

    this.events.onResult?.(
      transcript,
      true
    );

    this.events.onCommand?.(
      transcript
    );
  }
  
};
}

  // =========================
  // FULL RECREATE
  // =========================

  private recreateRecognition() {
    if (!this.recognition) return;

    try {
      this.recognition.onstart = null;
      this.recognition.onend = null;
      this.recognition.onerror = null;
      this.recognition.onresult = null;

      this.recognition.abort();
    } catch (error) {
      console.warn(
        'VoiceManager recreate error',
        error
      );
    }

    this.recognition = null;

    this.initRecognition();
  }

  // =========================
  // SAFE RESTART
  // =========================

  private safeRestart() {
    if (
      this.isRestarting ||
      this.manuallyStopped ||
      this.isSpeaking
    ) {
      return;
    }

    this.isRestarting = true;

    console.log(
      'VoiceManager: Safe restart'
    );

    setTimeout(() => {
      try {
        // FULL RESET
        this.recreateRecognition();

        if (
          this.recognition &&
          !this.manuallyStopped &&
          !this.isSpeaking
        ) {
          this.recognition.start();
        }
      } catch (error) {
        console.warn(
          'VoiceManager restart failed',
          error
        );
      } finally {
        this.isRestarting = false;
      }
    }, 500);
  }

  // =========================
  // EVENTS
  // =========================

  public setEvents(
    events: VoiceManagerEvents
  ) {
    this.events = events;
  }

  // =========================
  // START
  // =========================

  public start() {
    if (!this.recognition) return;

    if (this.status === 'listening') {
      return;
    }

    this.manuallyStopped = false;

    try {
      this.recognition.start();
    } catch (error) {
      console.warn(
        'VoiceManager start failed',
        error
      );
    }
  }

  // =========================
  // STOP
  // =========================

  public stop() {
    this.manuallyStopped = true;

    if (!this.recognition) return;

    try {
      // IMPORTANT
      // abort is more stable
      this.recognition.abort();
    } catch (error) {
      console.warn(
        'VoiceManager stop failed',
        error
      );
    }
  }

  // =========================
  // SPEAK
  // =========================

  public speak(
    text: string,
    options?: {
      onEnd?: () => void;
      rate?: number;
      pitch?: number;
    }
  ) {
    if (!this.synth || !text) return;

    // Cancel previous speech safely
    if (this.synth.speaking) {
      this.synth.cancel();
    }

    this.isSpeaking = true;

    // STOP LISTENING
    if (
      this.recognition &&
      this.status === 'listening'
    ) {
      try {
        // IMPORTANT
        this.recognition.abort();
      } catch (error) {
        console.warn(
          'VoiceManager abort before speak failed',
          error
        );
      }
    }

    const utterance =
      new SpeechSynthesisUtterance(text);

    utterance.lang = this.language;

    utterance.rate =
      options?.rate ?? 1;

    utterance.pitch =
      options?.pitch ?? 1;

    // =========================
    // SPEAK START
    // =========================

    utterance.onstart = () => {
      console.log(
        'VoiceManager: Speaking started'
      );
    };

    // =========================
    // SPEAK END
    // =========================

    utterance.onend = () => {
      console.log(
        'VoiceManager: Speaking ended'
      );

      this.isSpeaking = false;

      // RESET DUPLICATE CACHE
      this.lastTranscript = '';

      options?.onEnd?.();

      // RESTART MIC
      if (!this.manuallyStopped) {
        this.safeRestart();
      }
    };

    // =========================
    // SPEAK ERROR
    // =========================

   utterance.onerror = () => {

  console.warn(
    'Speech cancelled or interrupted'
  );

  this.isSpeaking = false;

  if (!this.manuallyStopped) {

    setTimeout(() => {

      this.safeRestart();

    }, 100);
  }
};
    this.synth.speak(utterance);
  }

  // =========================
  // CANCEL SPEAK
  // =========================

  public cancelSpeak() {
    if (this.synth?.speaking) {
      this.synth.cancel();
    }

    this.isSpeaking = false;
  }

  // =========================
  // LANGUAGE
  // =========================

  public setLanguage(lang: string) {
    this.language = lang;

    if (this.recognition) {
      this.recognition.lang = lang;
    }
  }

  // =========================
  // STATUS
  // =========================

  public getStatus(): VoiceManagerState {
    return this.status;
  }
}

export const voiceManager =
  VoiceManager.getInstance();
