import { Marquee } from '@/components/ui/marquee';
import { marqueeTechIcons } from '@/content/portfolio';

interface SkillsMarqueeProps {
  basePrefix: string;
}

export function SkillsMarquee({ basePrefix }: SkillsMarqueeProps) {
  return (
    <div
      data-skills-marquee
      className="rounded-xl border border-[var(--border-grid)] bg-[var(--bg-subtle)]/80 py-2.5"
    >
      <Marquee pauseOnHover className="[--duration:34s] [--gap:1.65rem]">
        {marqueeTechIcons.map((item) => (
          <span
            key={item.name}
            title={item.name}
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center"
          >
            {item.darkIcon ? (
              <>
                <img
                  src={`${basePrefix}${item.icon}`}
                  alt=""
                  width={20}
                  height={20}
                  loading="lazy"
                  className="theme-img-light h-5 w-5 object-contain"
                />
                <img
                  src={`${basePrefix}${item.darkIcon}`}
                  alt=""
                  width={20}
                  height={20}
                  loading="lazy"
                  className="theme-img-dark h-5 w-5 object-contain"
                />
              </>
            ) : (
              <img
                src={`${basePrefix}${item.icon}`}
                alt=""
                width={20}
                height={20}
                loading="lazy"
                className={
                  item.darkPlate
                    ? 'icon-dark-plate h-5 w-5 object-contain'
                    : 'h-5 w-5 object-contain'
                }
              />
            )}
          </span>
        ))}
      </Marquee>
    </div>
  );
}
