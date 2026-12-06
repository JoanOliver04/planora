"use client";
import * as Dialog from "@radix-ui/react-dialog";
import { useEffect, useRef, useState, useTransition } from "react";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { completeGuidedOnboarding } from "@/app/actions/domain";
import {
  canUsePrivateClientStorage,
  clientSessionEpoch,
} from "@/lib/security/client-session";
import {
  getOnboardingPreset,
  onboardingPresets,
  type OnboardingGoal,
} from "./presets";

const draftSchema = z.object({
  step: z.union([z.literal(0), z.literal(1), z.literal(2)]),
  goal: z.enum(["studies", "work", "habits", "personal"]),
  name: z.string().max(80),
  weekStart: z.union([z.literal(0), z.literal(1)]),
  accent: z.string().regex(/^#[0-9a-f]{6}$/i),
  tour: z.union([z.literal(0), z.literal(1), z.literal(2)]),
});
type Draft = z.infer<typeof draftSchema>;
const tourIndex = [0, 1, 2] as const;
const storageKey = "planora-onboarding-v1";

export function GuidedOnboarding({ locale }: { locale: "es" | "en" }) {
  const [epoch] = useState(clientSessionEpoch);
  const es = locale === "es";
  const router = useRouter();
  const heading = useRef<HTMLHeadingElement>(null);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();
  const [draft, setDraft] = useState<Draft>({
    step: 0,
    goal: "personal",
    name: onboardingPresets.personal.schedule[locale],
    weekStart: 1,
    accent: onboardingPresets.personal.accent,
    tour: 0,
  });
  useEffect(() => {
    queueMicrotask(() => {
      if (!canUsePrivateClientStorage(epoch)) return;
      try {
        const stored = localStorage.getItem(storageKey);
        if (stored && stored.length <= 4096) {
          const saved = draftSchema.safeParse(JSON.parse(stored));
          if (saved.success) setDraft(saved.data);
        }
      } catch {
        /* Invalid drafts and unavailable browser storage fall back to defaults. */
      }
      setReady(true);
    });
  }, [epoch]);
  useEffect(() => {
    if (ready && canUsePrivateClientStorage(epoch)) {
      try {
        localStorage.setItem(storageKey, JSON.stringify(draft));
      } catch {
        /* Private mode. */
      }
    }
  }, [draft, ready, epoch]);

  useEffect(() => {
    if (ready && visible) heading.current?.focus();
  }, [ready, visible, draft.step, draft.tour]);

  function choose(goal: OnboardingGoal) {
    const preset = getOnboardingPreset(goal);
    setDraft((value) => ({
      ...value,
      goal,
      name: preset.schedule[locale],
      accent: preset.accent,
    }));
  }
  function complete(skip = false) {
    setError("");
    startTransition(async () => {
      try {
        await completeGuidedOnboarding({
          goal: draft.goal,
          scheduleName: skip ? (es ? "Mi horario" : "My schedule") : draft.name,
          timezone:
            Intl.DateTimeFormat().resolvedOptions().timeZone || "Europe/Madrid",
          weekStart: draft.weekStart,
          accent: draft.accent,
          skip,
        });
      } catch {
        setError(
          es
            ? "No se pudo guardar. Tus elecciones siguen aquí para reintentarlo."
            : "Could not save. Your choices are still here so you can retry.",
        );
        return;
      }
      if (!canUsePrivateClientStorage(epoch)) return;
      try {
        localStorage.removeItem(storageKey);
      } catch {
        /* The workspace was saved even if the draft cannot be removed. */
      }
      setVisible(false);
      router.refresh();
    });
  }
  if (!ready || !visible) return null;

  const preset = getOnboardingPreset(draft.goal);
  const tour = es
    ? [
        [
          "Captura tu primera tarea",
          "En Hoy, escribe «Leer mañana a las 18:00» en Captura rápida. Revisa la fecha y guarda la tarea.",
          "✓",
        ],
        [
          "Planifica tu semana",
          "Abre Semana para ver tareas y eventos juntos. En Mes puedes revisar fechas más lejanas.",
          "▦",
        ],
        [
          "Reserva tiempo para concentrarte",
          "Abre Enfoque y elige una duración para trabajar en tu tarea. Puedes volver a esta guía desde Hoy o abrir Ayuda en Más.",
          "⏱",
        ],
      ]
    : [
        [
          "Capture your first task",
          "On Today, enter “Read tomorrow at 6 pm” in Quick capture. Check the date and save the task.",
          "✓",
        ],
        [
          "Plan your week",
          "Open Week to see tasks and events together. Use Month to see dates further ahead.",
          "▦",
        ],
        [
          "Set aside time to focus",
          "Open Focus and choose a duration to work on your task. Reopen the guide from Today or find Help in More.",
          "⏱",
        ],
      ];
  return (
    <Dialog.Root open>
      <Dialog.Portal>
        <Dialog.Overlay asChild>
          <div className="guided-backdrop">
            <Dialog.Content
              className="guided-card"
              aria-modal="true"
              aria-describedby={undefined}
              onEscapeKeyDown={(event) => event.preventDefault()}
              onInteractOutside={(event) => event.preventDefault()}
              onOpenAutoFocus={(event) => {
                event.preventDefault();
                heading.current?.focus();
              }}
              onCloseAutoFocus={(event) => {
                event.preventDefault();
                document.getElementById("main-content")?.focus();
              }}
            >
              <div
                className="guided-steps"
                aria-label={es ? "Progreso" : "Progress"}
              >
                {[0, 1, 2].map((step) => (
                  <span key={step} data-active={draft.step === step} />
                ))}
              </div>
              <button
                className="guided-skip"
                onClick={() => complete(true)}
                disabled={pending}
              >
                {es ? "Omitir" : "Skip"}
              </button>
              {draft.step === 0 && (
                <>
                  <p className="eyebrow">
                    {es ? "Empecemos por ti" : "Let's start with you"}
                  </p>
                  <Dialog.Title asChild>
                    <h1 ref={heading} tabIndex={-1}>
                      {es
                        ? "¿Qué quieres organizar?"
                        : "What do you want to organize?"}
                    </h1>
                  </Dialog.Title>
                  <p className="muted">
                    {es
                      ? "Te recomendaremos un punto de partida que podrás cambiar cuando quieras."
                      : "We'll recommend a starting point you can change at any time."}
                  </p>
                  <div className="guided-goals">
                    {Object.values(onboardingPresets).map((option) => (
                      <button
                        key={option.goal}
                        data-selected={draft.goal === option.goal}
                        onClick={() => choose(option.goal)}
                      >
                        <span>{option.emoji}</span>
                        <strong>{option.schedule[locale]}</strong>
                        <small>{option.description[locale]}</small>
                      </button>
                    ))}
                  </div>
                  <button
                    className="primary guided-next"
                    onClick={() => setDraft((v) => ({ ...v, step: 1 }))}
                  >
                    {es ? "Personalizar mi espacio" : "Customize my space"} →
                  </button>
                </>
              )}
              {draft.step === 1 && (
                <>
                  <p className="eyebrow">
                    {es ? "Plantilla recomendada" : "Recommended template"}
                  </p>
                  <Dialog.Title asChild>
                    <h1 ref={heading} tabIndex={-1}>
                      {preset.emoji} {es ? "Hazlo tuyo" : "Make it yours"}
                    </h1>
                  </Dialog.Title>
                  <div className="guided-fields">
                    <label>
                      {es ? "Nombre del horario" : "Schedule name"}
                      <input
                        value={draft.name}
                        maxLength={80}
                        onChange={(e) =>
                          setDraft((v) => ({ ...v, name: e.target.value }))
                        }
                      />
                    </label>
                    <label>
                      {es ? "La semana empieza el" : "Week starts on"}
                      <select
                        value={draft.weekStart}
                        onChange={(e) =>
                          setDraft((v) => ({
                            ...v,
                            weekStart: Number(e.target.value) as 0 | 1,
                          }))
                        }
                      >
                        <option value={1}>{es ? "Lunes" : "Monday"}</option>
                        <option value={0}>{es ? "Domingo" : "Sunday"}</option>
                      </select>
                    </label>
                    <label>
                      {es ? "Color principal" : "Accent color"}
                      <input
                        type="color"
                        value={draft.accent}
                        onChange={(e) =>
                          setDraft((v) => ({ ...v, accent: e.target.value }))
                        }
                      />
                    </label>
                  </div>
                  <div className="guided-recommendation">
                    <span>{preset.emoji}</span>
                    <div>
                      <strong>{preset.schedule[locale]}</strong>
                      <p>{preset.description[locale]}</p>
                    </div>
                  </div>
                  <div className="guided-actions">
                    <button
                      className="secondary"
                      onClick={() => setDraft((v) => ({ ...v, step: 0 }))}
                    >
                      {es ? "Atrás" : "Back"}
                    </button>
                    <button
                      className="primary"
                      disabled={!draft.name.trim()}
                      onClick={() => setDraft((v) => ({ ...v, step: 2 }))}
                    >
                      {es ? "Ver guía rápida" : "See quick tour"} →
                    </button>
                  </div>
                </>
              )}
              {draft.step === 2 && (
                <>
                  <p className="eyebrow">
                    {es ? "Consejo " : "Tip "}
                    {draft.tour + 1} / 3
                  </p>
                  <div className="guided-tour-icon" aria-hidden="true">
                    {tour[draft.tour][2]}
                  </div>
                  <Dialog.Title asChild>
                    <h1 ref={heading} tabIndex={-1}>
                      {tour[draft.tour][0]}
                    </h1>
                  </Dialog.Title>
                  <p className="guided-tour-copy">{tour[draft.tour][1]}</p>
                  <div className="guided-actions">
                    <button
                      className="secondary"
                      onClick={() =>
                        setDraft((v) => ({
                          ...v,
                          step: v.tour === 0 ? 1 : 2,
                          tour: tourIndex[v.tour - 1] ?? 0,
                        }))
                      }
                    >
                      {es ? "Atrás" : "Back"}
                    </button>
                    {draft.tour < 2 ? (
                      <button
                        className="primary"
                        onClick={() =>
                          setDraft((v) => ({
                            ...v,
                            tour: tourIndex[v.tour + 1] ?? v.tour,
                          }))
                        }
                      >
                        {es ? "Siguiente" : "Next"} →
                      </button>
                    ) : (
                      <button
                        className="primary"
                        disabled={pending}
                        onClick={() => complete()}
                      >
                        {pending
                          ? es
                            ? "Preparando…"
                            : "Preparing…"
                          : es
                            ? "Entrar en Planora"
                            : "Enter Planora"}
                      </button>
                    )}
                  </div>
                </>
              )}
              {error && (
                <p className="error" role="alert">
                  {error}
                </p>
              )}
            </Dialog.Content>
          </div>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
