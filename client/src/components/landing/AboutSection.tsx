import { useTranslation } from 'react-i18next';
import { BookOpen, GraduationCap, Hammer, Megaphone } from 'lucide-react';

const STEPS = [
  { key: 'education', icon: BookOpen },
  { key: 'training', icon: GraduationCap },
  { key: 'production', icon: Hammer },
  { key: 'marketing', icon: Megaphone },
] as const;

export function AboutSection() {
  const { t } = useTranslation();

  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-16">
      {/* Text */}
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-display text-3xl font-semibold text-neutral-900">{t('about.title')}</h2>
        <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-gold-500" />
        <p className="mt-6 text-lg leading-relaxed text-neutral-700">{t('about.paragraph1')}</p>
        <p className="mt-4 leading-relaxed text-neutral-600">{t('about.paragraph2')}</p>
      </div>

      {/* The path: education → training → production → marketing (flows right-to-left in Arabic) */}
      <ol className="mx-auto mt-12 flex max-w-4xl rounded-3xl bg-primary-900 px-4 py-8 sm:px-10 sm:py-10">
        {STEPS.map((step, i) => {
          const isLast = i === STEPS.length - 1;
          return (
            <li key={step.key} className="relative flex flex-1 flex-col items-center text-center">
              {/* Connector: runs from this circle's center to the next one's */}
              {!isLast && (
                <span aria-hidden="true" className="absolute start-1/2 top-5 h-px w-full bg-gold-500/40 sm:top-6" />
              )}

              <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-gold-500 text-primary-900 transition-transform duration-300 hover:scale-110 motion-reduce:transition-none motion-reduce:hover:scale-100 sm:h-12 sm:w-12">
                <step.icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2} />
              </span>

              <p className="mt-3 break-words px-1 font-display text-[11px] font-semibold leading-tight text-white [hyphens:auto] sm:text-base">
                {t(`about.step.${step.key}`)}
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}