import {
  useState,
  useEffect,
  useCallback,
  useRef
} from 'react';

import {
  voiceManager,
  VoiceManagerState
} from '../services/voiceManager';

interface UseVoiceCommandsOptions {

  onCommandMatch?: (
    command: string
  ) => void;

  onResult?: (
    text: string,
    isFinal: boolean
  ) => void;

  autoStart?: boolean;
}

export function useVoiceCommands(
  options: UseVoiceCommandsOptions = {}
) {

  // =========================
  // STATUS
  // =========================

  const [status, setStatus] =
    useState<VoiceManagerState>(
      voiceManager.getStatus()
    );

  // =========================
  // TRANSCRIPT
  // =========================

  const [transcript, setTranscript] =
    useState('');

  // =========================
  // SINGLE SOURCE OF TRUTH
  // =========================

  const isListening =
    status === 'listening';

  // =========================
  // CALLBACK REFS
  // =========================

  const onCommandMatchRef =
    useRef(options.onCommandMatch);

  const onResultRef =
    useRef(options.onResult);

  // =========================
  // UPDATE CALLBACKS
  // =========================

  useEffect(() => {

    onCommandMatchRef.current =
      options.onCommandMatch;

    onResultRef.current =
      options.onResult;

  }, [
    options.onCommandMatch,
    options.onResult
  ]);

  // =========================
  // VOICE EVENTS
  // =========================

  useEffect(() => {

    voiceManager.setEvents({

      // =========================
      // STATUS CHANGE
      // =========================

      onStatusChange: (
        newStatus
      ) => {

        console.log(
          'Voice Status:',
          newStatus
        );

        setStatus(newStatus);
      },

      // =========================
      // RESULT
      // =========================

      onResult: (
        text,
        isFinal
      ) => {

        console.log(
          'Voice Result:',
          text,
          isFinal
        );

        // ALWAYS UPDATE
        setTranscript(text);

        // CALLBACK
        onResultRef.current?.(
          text,
          isFinal
        );
      },

      // =========================
      // COMMAND
      // =========================

      onCommand: (
        rawCommand
      ) => {

        console.log(
          'Raw Command:',
          rawCommand
        );

        // NORMALIZE
        const normalizedCommand =
          rawCommand
            .toLowerCase()
            .trim()
            .replace(
              /[.,!?]/g,
              ''
            )
            .replace(
              /\s+/g,
              ' '
            );

        console.log(
          'Normalized Command:',
          normalizedCommand
        );

        // SEND TO EXAM PAGE
        onCommandMatchRef.current?.(
          normalizedCommand
        );
      },

      // =========================
      // ERROR
      // =========================

      onError: (
        error
      ) => {

        console.error(
          'Voice Error:',
          error
        );
      }
    });

    // =========================
    // AUTO START
    // =========================

    if (options.autoStart) {

      voiceManager.start();
    }

  }, [options.autoStart]);

  // =========================
  // START
  // =========================

  const start =
    useCallback(() => {

      voiceManager.start();

    }, []);

  // =========================
  // STOP
  // =========================

  const stop =
    useCallback(() => {

      voiceManager.stop();

    }, []);

  // =========================
  // SPEAK
  // =========================

  const speak =
    useCallback((
      text: string,
      opts?: any
    ) => {

      voiceManager.speak(
        text,
        opts
      );

    }, []);

  // =========================
  // CANCEL SPEAK
  // =========================

  const cancelSpeak =
    useCallback(() => {

      voiceManager.cancelSpeak();

    }, []);

  // =========================
  // RESET TRANSCRIPT
  // =========================

  const resetTranscript =
    useCallback(() => {

      setTranscript('');

    }, []);

  // =========================
  // RETURN
  // =========================

  return {

    status,

    transcript,

    isListening,

    start,

    stop,

    speak,

    cancelSpeak,

    resetTranscript
  };
}