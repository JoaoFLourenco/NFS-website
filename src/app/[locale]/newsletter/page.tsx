import { useTranslations } from "next-intl";
import Image from "next/image";
import { PageHeader } from "@/components/sections/page-header";
import { FadeIn } from "@/components/sections/fade-in";
import { getNewsletterImageUrl } from "@/lib/services/storage.service";

export default function NewsletterPage() {
  const t = useTranslations("newsletter");
  const onboardingImages = ["N1-1.jpg", "N1-2.jpg", "N1-3.JPG", "N1-4.JPG"];

  return (
    <div>
      <PageHeader title={t("title")} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 space-y-16">
        <article className="space-y-16">
          <section aria-labelledby="newsletter-onboarding">
            <FadeIn className="space-y-8">
              <h2
                id="newsletter-onboarding"
                className="font-heading text-2xl sm:text-3xl font-bold tracking-wide text-gradient"
              >
                {t("onboarding_title")}
              </h2>

              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {onboardingImages.slice(0, 2).map((filename, index) => (
                  <div
                    key={filename}
                    className="relative aspect-square overflow-hidden rounded-[4px]"
                  >
                    <Image
                      src={getNewsletterImageUrl(filename)}
                      alt={t("onboarding_image_alt", { number: index + 1 })}
                      fill
                      sizes="(max-width: 640px) 50vw, 400px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>

              <div className="space-y-4 text-justify text-muted-foreground leading-relaxed">
                <p>{t("onboarding_intro_1")}</p>
                <p>{t("onboarding_intro_2")}</p>
                <p>{t("onboarding_intro_3")}</p>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {onboardingImages.slice(2).map((filename, index) => (
                  <div
                    key={filename}
                    className="relative aspect-square overflow-hidden rounded-[4px]"
                  >
                    <Image
                      src={getNewsletterImageUrl(filename)}
                      alt={t("onboarding_image_alt", { number: index + 3 })}
                      fill
                      sizes="(max-width: 640px) 50vw, 400px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>

              <p className="text-justify text-muted-foreground leading-relaxed">
                {t("onboarding_recruitment")}
              </p>
            </FadeIn>
          </section>

          <section aria-labelledby="newsletter-board" className="space-y-8">
            <FadeIn className="space-y-8">
              <h2
                id="newsletter-board"
                className="font-heading text-2xl sm:text-3xl font-bold tracking-wide text-gradient"
              >
                {t("board_title")}
              </h2>

              <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] sm:aspect-[16/9]">
                <Image
                  src={getNewsletterImageUrl("N1-board.jpg")}
                  alt={t("board_image_alt")}
                  fill
                  sizes="(max-width: 640px) 100vw, 800px"
                  className="object-contain"
                />
              </div>

              <p className="text-justify text-muted-foreground leading-relaxed">
                {t("board_intro")}
              </p>

              <p className="text-justify text-muted-foreground leading-relaxed">
                {t("board_roles_intro")}
              </p>

              <div className="space-y-6">
                {[
                  "maria",
                  "lucia",
                  "sara",
                  "bernardo",
                  "martim",
                ].map((member) => (
                  <section key={member} aria-labelledby={`board-${member}`}>
                    <h3
                      id={`board-${member}`}
                      className="font-heading text-lg font-semibold text-foreground"
                    >
                      {t(`${member}_role`)}
                    </h3>
                    <p className="mt-2 text-justify text-muted-foreground leading-relaxed">
                      {t(`${member}_bio`)}
                    </p>
                  </section>
                ))}
              </div>
            </FadeIn>
          </section>
        </article>

        <FadeIn>
          <div className="max-w-3xl mx-auto rounded-[4px] border border-border bg-card p-6 sm:p-8">
            <p className="text-muted-foreground mb-6">{t("description")}</p>

            <form className="space-y-5">
              <div className="space-y-2">
                <label
                  htmlFor="newsletter-name"
                  className="text-xs font-medium text-muted-foreground uppercase tracking-widest"
                >
                  {t("name")}
                </label>
                <input
                  id="newsletter-name"
                  name="name"
                  autoComplete="name"
                  className="w-full px-4 py-3 rounded-[4px] bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#19a3ff]/50 focus:border-[#19a3ff]/50 transition-colors text-sm"
                  placeholder={t("name_placeholder")}
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="newsletter-email"
                  className="text-xs font-medium text-muted-foreground uppercase tracking-widest"
                >
                  {t("email")}
                </label>
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="w-full px-4 py-3 rounded-[4px] bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#19a3ff]/50 focus:border-[#19a3ff]/50 transition-colors text-sm"
                  placeholder={t("email_placeholder")}
                />
              </div>

              <p className="text-sm text-muted-foreground">
                {t("not_connected")}
              </p>

              <button
                type="button"
                disabled
                className="w-full px-6 py-3 rounded-[4px] bg-[#19a3ff]/50 text-white font-medium cursor-not-allowed"
              >
                {t("subscribe")}
              </button>
            </form>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
