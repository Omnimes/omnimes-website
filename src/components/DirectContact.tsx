import { COMPANY } from "@/data/company"
import { useTranslations } from "next-intl"
import Image from "next/image"
import { LuMail, LuPhone } from "react-icons/lu"

// BO-1558: telefon i e-mail widoczne od razu (wcześniej przycisk „Pokaż numer”).
export const DirectContact = () => {
  const t = useTranslations("Form")

  return (
    <div className="mx-auto mb-10 mt-2 max-w-4xl px-6 text-center">
      <p className="text-default-500 my-6 text-xl font-medium">{t("OrContactDirectly")}</p>
      <div className="flex flex-col items-center justify-center gap-8 sm:flex-row sm:items-center sm:justify-center">
        {/* Zdjęcie od razu przy pierwszym renderze: next/image z priority (preload),
            zamiast Avatara NextUI, który pokazywał ikonę do czasu hydratacji i wczytania
            obrazka, a potem wprowadzał zdjęcie animacją przezroczystości. */}
        <div className="bg-primary-600 relative size-32 shrink-0 overflow-hidden rounded-full">
          <Image
            src="/images/zespol/szymon-rewilak.webp"
            alt="Szymon Rewilak"
            width={128}
            height={128}
            sizes="128px"
            priority
            className="size-full object-cover"
          />
        </div>
        <div className="text-left">
          <p className="text-primary-600 dark:text-primary-400 text-2xl font-bold">
            Szymon Rewilak
          </p>
          <p className="text-default-500 mb-4 mt-1 text-lg">{t("role")}</p>
          <div className="flex flex-col gap-2 text-lg font-medium text-gray-900 dark:text-gray-100">
            <a href={COMPANY.phoneHref} className="inline-flex items-center gap-3 hover:underline">
              <LuPhone className="text-xl" aria-hidden />
              <span className="sr-only">{t("phoneLabel")}: </span>
              {COMPANY.phone}
            </a>
            <a
              href={`mailto:${COMPANY.email}`}
              className="inline-flex items-center gap-3 hover:underline"
            >
              <LuMail className="text-xl" aria-hidden />
              <span className="sr-only">{t("emailLabel")}: </span>
              {COMPANY.email}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
