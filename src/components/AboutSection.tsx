import { Flame, Utensils, Users } from 'lucide-react';

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-[#181512] py-20 sm:py-24 lg:py-28 border-t border-[#2a241e]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Photograph */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-[#302923] shadow-2xl">
              <img
                src="/images/about-restaurant.jpg"
                alt="Warm modern dining ambiance at FRYDRO Restaurant"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover object-center"
              />
            </div>
          </div>

          {/* Story Content */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e05a2b] mb-3">
              About FRYDRO
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#fbf8f3] leading-[1.16]">
              More Than Food, It&apos;s a Flavour Experience.
            </h2>

            <p className="mt-6 text-base text-[#e0d4be] leading-relaxed">
              At FRYDRO, we believe great food brings people together. Our goal
              is to serve delicious meals with quality ingredients, satisfying
              flavours, and a welcoming experience. Whether you&apos;re stopping
              by for a quick bite or enjoying a meal with friends, FRYDRO is
              ready to make it special.
            </p>

            {/* Values Grid (no invented awards/years/certifications) */}
            <div className="mt-9 grid grid-cols-1 sm:grid-cols-3 gap-5 pt-8 border-t border-[#2f2922]">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#27201a] text-[#e05a2b] mb-3">
                  <Flame className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-sm font-semibold text-[#fbf8f3]">
                  Freshly Prepared
                </h3>
                <p className="mt-1 text-xs text-[#b6a38c] leading-relaxed">
                  Cooked to order so every plate arrives warm and flavourful.
                </p>
              </div>

              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#27201a] text-[#e05a2b] mb-3">
                  <Utensils className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-sm font-semibold text-[#fbf8f3]">
                  Quality Ingredients
                </h3>
                <p className="mt-1 text-xs text-[#b6a38c] leading-relaxed">
                  Thoughtfully selected spices and fresh kitchen produce.
                </p>
              </div>

              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#27201a] text-[#e05a2b] mb-3">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-sm font-semibold text-[#fbf8f3]">
                  Welcoming Vibe
                </h3>
                <p className="mt-1 text-xs text-[#b6a38c] leading-relaxed">
                  Made for quick bites, family dinners, and nights out with
                  friends.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
