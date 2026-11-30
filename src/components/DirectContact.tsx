import { Avatar } from "@nextui-org/react"
import { useTranslations } from "next-intl"
import { LuMail, LuPhone, LuUser } from "react-icons/lu"

import { COMPANY } from "@/data/company"

// BO-1558: telefon i e-mail widoczne od razu (wcześniej przycisk „Pokaż numer”).
export const DirectContact = () => {
  const t = useTranslations("Form")

  return (
    <div className="mx-auto mb-10 mt-2 max-w-4xl px-6 text-center">
      <p className="text-default-500 my-6 text-xl font-medium">{t("OrContactDirectly")}</p>
      <div className="flex flex-col items-center justify-center gap-8 sm:flex-row sm:items-center sm:justify-center">
        <Avatar
          size="lg"
          src="/images/zespol/szymon-rewilak.webp"
          alt="Szymon Rewilak"
          showFallback
          fallback={<LuUser className="text-6xl text-white" />}
          classNames={{
            base: "bg-primary-600 text-white w-32 h-32 shrink-0",
          }}
        />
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
