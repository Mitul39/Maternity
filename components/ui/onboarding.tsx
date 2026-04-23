import { useLanguage } from "@/app/context/LanguageContext"
import { useState } from "react"
import { Button } from "./button"
import translations from "./translations"

type Language = "en" | "gu"

const onboardingPages = [
  {
    title: "app_title",
    description: "welcome_description",
    image: "https://img.freepik.com/free-vector/hand-drawn-pregnant-woman-illustration_23-2149537410.jpg"
  },
  {
    title: "health_tracker",
    description: "monitor_your_vitals",
    image: "https://img.freepik.com/free-vector/telemedicine-abstract-concept-vector-illustration_107173-25034.jpg"
  },
  {
    title: "community_support",
    description: "available_for_home_visits_and_",
    image: "https://img.freepik.com/free-vector/family-doctor-abstract-concept-vector-illustration_107173-25972.jpg"
  }
]

export default function OnboardingScreen({ onComplete }: { onComplete: () => void }) {
  const { language, setLanguage } = useLanguage()
  const [currentPage, setCurrentPage] = useState(0)

  const handleNext = () => {
    if (currentPage < onboardingPages.length - 1) {
      setCurrentPage(currentPage + 1)
    } else {
      onComplete()
    }
  }

  return (
    <div className="flex flex-col h-[667px] max-w-md mx-auto overflow-hidden bg-rose-50 relative">
      {/* Language Switcher */}
      <div className="absolute top-4 right-4 z-50 flex gap-2">
        <button
          onClick={() => setLanguage("gu")}
          className={`px-3 py-1 rounded-full text-sm ${
            language === "gu" ? "bg-rose-600 text-white" : "bg-white text-rose-600"
          }`}
        >
          ગુજરાતી
        </button>
        <button
          onClick={() => setLanguage("en")}
          className={`px-3 py-1 rounded-full text-sm ${
            language === "en" ? "bg-rose-600 text-white" : "bg-white text-rose-600"
          }`}
        >
          English
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center px-6 pt-16 pb-8">
        <h1 className="text-2xl font-bold text-slate-800 mb-2">
          {translations[language as Language][onboardingPages[currentPage].title]}
        </h1>
        
        {/* Illustration */}
        <div className="w-full aspect-square max-w-[280px] bg-white rounded-3xl p-4 my-8 shadow-sm">
          <img
            src={onboardingPages[currentPage].image}
            alt="Illustration"
            className="w-full h-full object-contain"
          />
        </div>

        {/* Text Content */}
        <p className="text-slate-600 text-center leading-relaxed">
          {translations[language as Language][onboardingPages[currentPage].description]}
        </p>
      </div>

      {/* Navigation Dots */}
      <div className="flex justify-center gap-2 mb-4">
        {onboardingPages.map((_, index) => (
          <div
            key={index}
            className={`w-2 h-2 rounded-full ${
              index === currentPage ? "bg-rose-600" : "bg-rose-200"
            }`}
          />
        ))}
      </div>

      {/* Bottom Navigation */}
      <div className="flex justify-between items-center px-6 py-4 bg-white">
        <Button
          variant="ghost"
          className="text-rose-600"
          onClick={onComplete}
        >
          {translations[language as Language].skip}
        </Button>
        <Button
          className="bg-rose-600 text-white"
          onClick={handleNext}
        >
          {translations[language as Language].next}
        </Button>
      </div>
    </div>
  )
} 