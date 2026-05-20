import React from 'react';

import {
  Mic,
  MicOff,
  AlertCircle
} from 'lucide-react';

import {
  motion,
  AnimatePresence
} from 'motion/react';

import {
  VoiceManagerState
} from '../services/voiceManager';

interface VoiceControllerProps {
  status: VoiceManagerState;
  onStart: () => void;
  onStop: () => void;
  transcript?: string;
  className?: string;
}

export const VoiceController: React.FC<
  VoiceControllerProps
> = ({
  status,
  onStart,
  onStop,
  transcript,
  className = ''
}) => {

  // =========================
  // SINGLE SOURCE OF TRUTH
  // =========================

  const isListening =
    status === 'listening';

  // =========================
  // STATUS DISPLAY
  // =========================

  const getStatusDisplay = () => {

    switch (status) {

      case 'listening':
        return {
          label: 'Listening...',
          color: 'text-emerald-500',
          icon: Mic,
          bg: 'bg-emerald-50',
          border: 'border-emerald-200'
        };

      case 'error':
        return {
          label: 'Voice Error',
          color: 'text-red-500',
          icon: AlertCircle,
          bg: 'bg-red-50',
          border: 'border-red-200'
        };

      case 'permission-denied':
        return {
          label: 'Mic Blocked',
          color: 'text-red-600',
          icon: MicOff,
          bg: 'bg-red-100',
          border: 'border-red-300'
        };

      case 'unsupported':
        return {
          label: 'Voice Not Supported',
          color: 'text-slate-400',
          icon: AlertCircle,
          bg: 'bg-slate-100',
          border: 'border-slate-200'
        };

      default:
        return {
          label: 'Voice Ready',
          color: 'text-slate-500',
          icon: MicOff,
          bg: 'bg-slate-50',
          border: 'border-slate-200'
        };
    }
  };

  const display =
    getStatusDisplay();

  const Icon =
    display.icon;

  // =========================
  // BUTTON CLICK
  // =========================

  const handleMicClick = () => {

    if (status === 'listening') {
      onStop();
    } else {
      onStart();
    }
  };

  return (
    <div
      className={`space-y-4 ${className}`}
    >

      {/* ========================= */}
      {/* VOICE CARD */}
      {/* ========================= */}

      <div
        className={`
          flex
          items-center
          justify-between
          p-4
          rounded-2xl
          border
          transition-all
          duration-300
          ${display.bg}
          ${display.border}
        `}
      >

        {/* LEFT SIDE */}
        <div className="flex items-center gap-3">

          {/* ICON */}
          <div className="relative">

            {/* PULSE */}
            {isListening && (
              <motion.div
                initial={{
                  scale: 0.8,
                  opacity: 0.5
                }}
                animate={{
                  scale: 1.6,
                  opacity: 0
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity
                }}
                className="
                  absolute
                  inset-0
                  rounded-full
                  bg-emerald-400
                "
              />
            )}

            {/* MAIN ICON */}
            <div
              className={`
                relative
                z-10
                w-10
                h-10
                rounded-full
                flex
                items-center
                justify-center
                ${
                  isListening
                    ? 'bg-emerald-500 text-white'
                    : 'bg-slate-200 text-slate-500'
                }
              `}
            >
              <Icon className="w-5 h-5" />
            </div>
          </div>

          {/* STATUS TEXT */}
          <div>

            <p
              className={`
                text-sm
                font-bold
                uppercase
                tracking-wider
                ${display.color}
              `}
            >
              {display.label}
            </p>

            {isListening && (
              <p
                className="
                  text-xs
                  text-emerald-600
                  font-medium
                "
              >
                Say:
                Option A,
                Option B,
                Next,
                Previous
              </p>
            )}
          </div>
        </div>

        {/* BUTTON */}
        <button
          onClick={handleMicClick}
          disabled={
            status === 'unsupported'
          }
          className={`
            px-4
            py-2
            rounded-xl
            text-sm
            font-bold
            transition-all
            ${
              isListening
                ? `
                  bg-red-50
                  text-red-600
                  hover:bg-red-100
                `
                : `
                  bg-blue-600
                  text-white
                  hover:bg-blue-700
                  shadow-sm
                  shadow-blue-200
                `
            }
          `}
        >
          {isListening
            ? 'Stop Mic'
            : 'Start Voice'}
        </button>
      </div>

      {/* ========================= */}
      {/* LIVE TRANSCRIPT */}
      {/* ========================= */}

      <AnimatePresence>

        {transcript && (

          <motion.div
            initial={{
              opacity: 0,
              y: 10
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              scale: 0.95
            }}
            className="
              p-4
              bg-white
              border
              border-slate-100
              rounded-2xl
              shadow-sm
            "
          >

            {/* HEADER */}
            <div
              className="
                flex
                items-center
                gap-2
                mb-2
              "
            >

              <span
                className="
                  w-1.5
                  h-1.5
                  rounded-full
                  bg-emerald-500
                  animate-pulse
                "
              />

              <span
                className="
                  text-[10px]
                  font-bold
                  uppercase
                  tracking-widest
                  text-slate-400
                "
              >
                Live Voice Input
              </span>
            </div>

            {/* TRANSCRIPT */}
            <p
              className="
                text-sm
                italic
                text-slate-600
                break-words
              "
            >
              "{transcript}"
            </p>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};