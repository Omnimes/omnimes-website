import Image from "next/image"
import { useTranslations } from "next-intl"


// BO-1558: strona „O nas” zaczyna się od OmniMES, a nie od nazwy „Multiprojekt”.
export const Company = () => {
  const t = useTranslations("Team")
  const a = useTranslations("About")

  return (
    <div className="mx-auto max-w-screen-xl items-center gap-16 py-8 lg:grid lg:grid-cols-2 lg:py-16">
      <AbstractBackground />
      <div className="text-left">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-[#b249f8]">
          {a("eyebrow")}
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
          {a("title")}
        </h1>
        <p className="mt-6 text-lg leading-8 text-gray-800 dark:text-gray-200">{a("lead")}</p>
        <p className="mt-4 text-base leading-7 text-gray-700 dark:text-gray-300">{a("company")}</p>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-4">
        <Image
          className="z-1 size-full rounded-lg object-cover"
          src="/images/gallery/targi-wia-2024/targi-wia-2024-stoisko-omnimes-08.webp"
          alt={t("photoAlt1")}
          width={600}
          height={800}
        />
        <Image
          className="z-1 mt-4 size-full rounded-lg object-cover lg:mt-10"
          src="/images/gallery/targi-wia-2024/targi-wia-2024-stoisko-multiprojekt-10.webp"
          alt={t("photoAlt2")}
          width={600}
          height={800}
        />
      </div>
    </div>
  )
}

const AbstractBackground = () => {
  return (
    <div
      className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
      aria-hidden="true"
    >
      <div
        className="relative left-1/2 -z-10 aspect-[1155/678] w-[36.125rem] max-w-none -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-40rem)] sm:w-[72.1875rem]"
        style={{
          clipPath:
            "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
        }}
      ></div>
    </div>
  )
}
