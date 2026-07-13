"use client";

import type { ReactNode } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  IconBrightnessDown,
  IconBrightnessUp,
  IconCaretDownFilled,
  IconCaretLeftFilled,
  IconCaretRightFilled,
  IconCaretUpFilled,
  IconChevronUp,
  IconCommand,
  IconMicrophone,
  IconMoon,
  IconPlayerSkipForward,
  IconPlayerTrackNext,
  IconPlayerTrackPrev,
  IconSearch,
  IconTable,
  IconVolume,
  IconVolume2,
  IconVolume3,
  IconWorld,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";

type KeySpec = {
  align?: "start" | "center" | "end";
  bottom?: ReactNode;
  code?: string;
  icon?: ReactNode;
  label?: ReactNode;
  span?: number;
  top?: ReactNode;
};

const iconClassName = "size-[clamp(12px,1.25vw,23px)]";

const KEY_ROWS: KeySpec[][] = [
  [
    { code: "Escape", label: "esc", span: 1.65, align: "start" },
    { code: "F1", icon: <IconBrightnessDown className={iconClassName} />, bottom: "F1" },
    { code: "F2", icon: <IconBrightnessUp className={iconClassName} />, bottom: "F2" },
    { code: "F3", icon: <IconTable className={iconClassName} />, bottom: "F3" },
    { code: "F4", icon: <IconSearch className={iconClassName} />, bottom: "F4" },
    { code: "F5", icon: <IconMicrophone className={iconClassName} />, bottom: "F5" },
    { code: "F6", icon: <IconMoon className={iconClassName} />, bottom: "F6" },
    { code: "F7", icon: <IconPlayerTrackPrev className={iconClassName} />, bottom: "F7" },
    { code: "F8", icon: <IconPlayerSkipForward className={iconClassName} />, bottom: "F8" },
    { code: "F9", icon: <IconPlayerTrackNext className={iconClassName} />, bottom: "F9" },
    { code: "F10", icon: <IconVolume3 className={iconClassName} />, bottom: "F10" },
    { code: "F11", icon: <IconVolume2 className={iconClassName} />, bottom: "F11" },
    { code: "F12", icon: <IconVolume className={iconClassName} />, bottom: "F12" },
    {
      label: (
        <span className="block size-[clamp(28px,3.5vw,58px)] rounded-full border-[clamp(2px,0.25vw,4px)] border-neutral-300" />
      ),
      span: 1,
    },
  ],
  [
    { code: "Backquote", top: "~", bottom: "`" },
    { code: "Digit1", top: "!", bottom: "1" },
    { code: "Digit2", top: "@", bottom: "2" },
    { code: "Digit3", top: "#", bottom: "3" },
    { code: "Digit4", top: "$", bottom: "4" },
    { code: "Digit5", top: "%", bottom: "5" },
    { code: "Digit6", top: "^", bottom: "6" },
    { code: "Digit7", top: "&", bottom: "7" },
    { code: "Digit8", top: "*", bottom: "8" },
    { code: "Digit9", top: "(", bottom: "9" },
    { code: "Digit0", top: ")", bottom: "0" },
    { code: "Minus", top: "-", bottom: "_" },
    { code: "Equal", top: "+", bottom: "=" },
    { code: "Backspace", label: "delete", span: 1.65, align: "end" },
  ],
  [
    { code: "Tab", label: "tab", span: 1.65, align: "start" },
    ...letters("QWERTYUIOP"),
    { code: "BracketLeft", top: "{", bottom: "[" },
    { code: "BracketRight", top: "}", bottom: "]" },
    { code: "Backslash", top: "|", bottom: "\\", span: 1.05 },
  ],
  [
    { code: "CapsLock", label: "caps lock", span: 1.85, align: "start" },
    ...letters("ASDFGHJKL"),
    { code: "Semicolon", top: ":", bottom: ";" },
    { code: "Quote", top: '"', bottom: "'" },
    { code: "Enter", label: "return", span: 1.9, align: "end" },
  ],
  [
    { code: "ShiftLeft", label: "shift", span: 2.35, align: "start" },
    ...letters("ZXCVBNM"),
    { code: "Comma", top: "<", bottom: "," },
    { code: "Period", top: ">", bottom: "." },
    { code: "Slash", top: "?", bottom: "/" },
    { code: "ShiftRight", label: "shift", span: 2.35, align: "end" },
  ],
  [
    {
      code: "Fn",
      top: "fn",
      bottom: <IconWorld className={iconClassName} />,
      span: 1,
      align: "start",
    },
    {
      code: "ControlLeft",
      top: <IconChevronUp className={iconClassName} />,
      bottom: "control",
      span: 1,
    },
    {
      code: "AltLeft",
      top: <OptionIcon className={iconClassName} />,
      bottom: "option",
      span: 1,
      align: "start",
    },
    {
      code: "MetaLeft",
      top: <IconCommand className={iconClassName} />,
      bottom: "command",
      span: 1.35,
      align: "start",
    },
    { code: "Space", span: 5.6 },
    {
      code: "MetaRight",
      top: <IconCommand className={iconClassName} />,
      bottom: "command",
      span: 1.35,
      align: "start",
    },
    {
      code: "AltRight",
      top: <OptionIcon className={iconClassName} />,
      bottom: "option",
      span: 1,
      align: "start",
    },
    { code: "ArrowLeft", label: <IconCaretLeftFilled className={iconClassName} />, span: 1 },
    { code: "ArrowUp", label: <IconCaretUpFilled className={iconClassName} />, span: 1 },
    { code: "ArrowDown", label: <IconCaretDownFilled className={iconClassName} />, span: 1 },
    { code: "ArrowRight", label: <IconCaretRightFilled className={iconClassName} />, span: 1 },
  ],
];

type KeyboardProps = {
  className?: string;
  enableSound?: boolean;
  showPreview?: boolean;
};

export function Keyboard({ className, enableSound = false }: KeyboardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [pressedKeys, setPressedKeys] = useState<Set<string>>(() => new Set());

  const playKeySound = useCallback(() => {
    if (!enableSound || typeof window === "undefined") return;

    const browserWindow = window as Window &
      typeof globalThis & { webkitAudioContext?: typeof AudioContext };
    const AudioContextConstructor = browserWindow.AudioContext ?? browserWindow.webkitAudioContext;
    if (!AudioContextConstructor) return;

    const context = audioContextRef.current ?? new AudioContextConstructor();
    audioContextRef.current = context;

    if (context.state === "suspended") {
      void context.resume();
    }

    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const now = context.currentTime;

    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(155, now);
    oscillator.frequency.exponentialRampToValueAtTime(78, now + 0.05);
    gain.gain.setValueAtTime(0.04, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);

    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.06);
  }, [enableSound]);

  const setPressed = useCallback(
    (code: string) => {
      setPressedKeys((current) => {
        const next = new Set(current);
        next.add(code);
        return next;
      });
      playKeySound();
    },
    [playKeySound],
  );

  const setReleased = useCallback((code: string) => {
    setPressedKeys((current) => {
      const next = new Set(current);
      next.delete(code);
      return next;
    });
  }, []);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.12 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || !event.code) return;
      setPressed(event.code);
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      if (!event.code) return;
      setReleased(event.code);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("keyup", handleKeyUp);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("keyup", handleKeyUp);
    };
  }, [isVisible, setPressed, setReleased]);

  useEffect(() => {
    return () => {
      void audioContextRef.current?.close();
    };
  }, []);

  return (
    <div ref={containerRef} className={cn("w-full max-w-[1600px]", className)}>
      <div className="rounded-[clamp(28px,4vw,64px)] bg-neutral-200 p-[clamp(10px,1.2vw,18px)] shadow-[0_35px_100px_rgba(0,0,0,0.55)] ring-1 ring-white/40">
        <div className="flex flex-col gap-[clamp(6px,0.8vw,13px)]">
          {KEY_ROWS.map((row, rowIndex) => (
            <div key={rowIndex} className="flex w-full gap-[clamp(6px,0.8vw,13px)]">
              {row.map((key, keyIndex) => (
                <KeyboardKey
                  key={`${rowIndex}-${key.code ?? keyIndex}`}
                  keySpec={key}
                  active={key.code ? pressedKeys.has(key.code) : false}
                  onPressEnd={setReleased}
                  onPressStart={setPressed}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

type KeyboardKeyProps = {
  active: boolean;
  keySpec: KeySpec;
  onPressEnd: (code: string) => void;
  onPressStart: (code: string) => void;
};

function KeyboardKey({ active, keySpec, onPressEnd, onPressStart }: KeyboardKeyProps) {
  const justifyClass = {
    center: "items-center justify-center text-center",
    end: "items-end justify-end text-right",
    start: "items-start justify-end text-left",
  }[keySpec.align ?? "center"];

  const release = () => {
    if (keySpec.code) {
      onPressEnd(keySpec.code);
    }
  };

  const press = () => {
    if (keySpec.code) {
      onPressStart(keySpec.code);
    }
  };

  return (
    <button
      type="button"
      aria-label={keySpec.code ? `Keyboard key ${keySpec.code}` : "Keyboard key"}
      data-active={active}
      data-key-code={keySpec.code}
      onPointerCancel={release}
      onPointerDown={press}
      onPointerLeave={release}
      onPointerUp={release}
      style={{ flexBasis: 0, flexGrow: keySpec.span ?? 1 }}
      className="flex h-[clamp(48px,5.5vw,96px)] min-w-0 rounded-[clamp(9px,1vw,16px)] bg-[#f1f2f4] p-[clamp(9px,1vw,17px)] text-[#3f4147] shadow-[0_1px_0_rgba(255,255,255,0.98)_inset,0_1px_2px_rgba(0,0,0,0.42),0_3px_8px_rgba(0,0,0,0.22)] ring-1 ring-black/20 transition duration-100 hover:bg-white data-[active=true]:translate-y-1 data-[active=true]:bg-[#ffeb76] data-[active=true]:shadow-inner"
    >
      <span
        className={cn(
          "flex h-full w-full flex-col gap-1 text-[clamp(12px,1.18vw,22px)] leading-none",
          justifyClass,
        )}
      >
        {keySpec.icon ? (
          <>
            <span className="flex justify-center">{keySpec.icon}</span>
            <span>{keySpec.bottom}</span>
          </>
        ) : keySpec.top || keySpec.bottom ? (
          <>
            <span>{keySpec.top}</span>
            <span>{keySpec.bottom}</span>
          </>
        ) : (
          <span>{keySpec.label}</span>
        )}
      </span>
    </button>
  );
}

function letters(value: string): KeySpec[] {
  return value.split("").map((letter) => ({ code: `Key${letter}`, label: letter }));
}

function OptionIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="18" y="5" width="10" height="2" stroke="currentColor" strokeWidth="2" />
      <path d="M4 6h6l9 20h9" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
