"use client"

import { LanguageProvider, useLanguage } from "@/app/context/LanguageContext"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { Activity, Bell, Building, Building2, Calendar, FileText, Heart, Home, MessageCircle, Phone, Pill, User, Users, Video } from "lucide-react"
import { useEffect, useState } from "react"
import OnboardingScreen from "./onboarding"
import translations from "./translations"

type Language = "en" | "gu"

export default function MaternityApp() {
  const [currentTab, setCurrentTab] = useState("home")
  const [isLoading, setIsLoading] = useState(true)
  const [showOnboarding, setShowOnboarding] = useState(true)

  useEffect(() => {
    // Simulate loading time
    setTimeout(() => {
      setIsLoading(false)
    }, 2000)
  }, [])

  if (isLoading) {
    return (
      <LanguageProvider>
        <div className="flex flex-col h-[667px] max-w-md mx-auto overflow-hidden bg-rose-50 items-center justify-center">
          <Heart className="h-16 w-16 text-rose-600 animate-pulse" />
          <h1 className="text-2xl font-bold text-rose-600 mt-4">{translations["gu"].app_name}</h1>
          <p className="text-rose-500 mt-2">{translations["gu"].loading}</p>
        </div>
      </LanguageProvider>
    )
  }

  if (showOnboarding) {
    return (
      <LanguageProvider>
        <OnboardingScreen onComplete={() => setShowOnboarding(false)} />
      </LanguageProvider>
    )
  }

  return (
    <LanguageProvider>
      <MaternityAppContent currentTab={currentTab} setCurrentTab={setCurrentTab} />
    </LanguageProvider>
  )
}

function MaternityAppContent({ 
  currentTab, 
  setCurrentTab 
}: { 
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}) {
  const { language, setLanguage } = useLanguage()

  return (
    <div className="flex flex-col h-[667px] max-w-md mx-auto overflow-hidden bg-pink-50 text-slate-800 relative">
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

      {/* Header */}
      <header className="bg-rose-600 text-white p-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Heart className="h-6 w-6" />
          <h1 className="text-xl font-bold">{translations[language as Language].app_name}</h1>
        </div>
        <div className="flex items-center gap-3">
          <Bell className="h-5 w-5" />
          <Avatar className="h-8 w-8 border-2 border-white">
            <AvatarImage src="/placeholder.svg?height=32&width=32" alt="User" />
            <AvatarFallback>SR</AvatarFallback>
          </Avatar>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-auto pb-16">
        <Tabs value={currentTab} onValueChange={setCurrentTab} className="w-full">
          <TabsContent value="home" className="m-0 p-4 space-y-4">
            {/* Welcome Card */}
            <Card className="bg-white border-none shadow-sm">
              <CardContent className="p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-lg font-bold">{translations[language as Language]["namaste,_sunita!"]}</h2>
                    <p className="text-sm text-slate-500">{translations[language as Language]["how_are_you_feeling_today?"]}</p>
                  </div>
                  <Badge className="bg-rose-500 hover:bg-rose-600">{translations[language as Language].week_24}</Badge>
                </div>

                <div className="mt-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span>{translations[language as Language].second_trimester}</span>
                    <span>{translations[language as Language]["6_months"]}</span>
                  </div>
                  <Progress value={60} className="h-2 bg-slate-100"/>
                </div>
              </CardContent>
            </Card>

            {/* Today's Tasks */}
            <div>
              <h3 className="font-bold text-slate-700 mb-3">{translations[language as Language].todays_tasks}</h3>
              <div className="space-y-3">
                <Card className="bg-white border-none shadow-sm">
                  <CardContent className="p-3 flex items-center gap-3">
                    <div className="bg-rose-100 p-2 rounded-full">
                      <FileText className="h-5 w-5 text-rose-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">{translations[language as Language].take_iron_supplement}</h4>
                      <p className="text-xs text-slate-500">{translations[language as Language].after_breakfast}</p>
                    </div>
                    <Button variant="outline" size="sm" className="rounded-full h-7 border-rose-200">
                      {translations[language as Language].done}
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-white border-none shadow-sm">
                  <CardContent className="p-3 flex items-center gap-3">
                    <div className="bg-green-100 p-2 rounded-full">
                      <Heart className="h-5 w-5 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">{translations[language as Language].eat_leafy_vegetables}</h4>
                      <p className="text-xs text-slate-500">{translations[language as Language].for_lunch}</p>
                    </div>
                    <Button variant="outline" size="sm" className="rounded-full h-7 border-rose-200">
                      {translations[language as Language].done}
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-white border-none shadow-sm">
                  <CardContent className="p-3 flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded-full">
                      <Calendar className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">{translations[language as Language].doctor_appointment}</h4>
                      <p className="text-xs text-slate-500">{translations[language as Language]["2:00_pm_-_phc_clinic"]}</p>
                    </div>
                    <Button variant="outline" size="sm" className="rounded-full h-7 border-rose-200">
                      {translations[language as Language].done}
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Diet Recommendations */}
            <div>
              <h3 className="font-bold text-slate-700 mb-3">{translations[language as Language].todays_diet_plan}</h3>
              <Card className="bg-white border-none shadow-sm">
                <CardContent className="p-4">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-amber-50 p-3 rounded-lg text-center">
                      <div className="bg-amber-100 mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-2">
                        <img src="https://img.icons8.com/fluency/96/milk-bottle.png" alt="Milk" className="h-6 w-6" />
                      </div>
                      <span className="text-xs font-medium">{translations[language as Language].milk}</span>
                    </div>
                    <div className="bg-green-50 p-3 rounded-lg text-center">
                      <div className="bg-green-100 mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-2">
                        <img src="https://img.icons8.com/fluency/96/lettuce.png" alt="Vegetables" className="h-6 w-6" />
                      </div>
                      <span className="text-xs font-medium">{translations[language as Language].vegetables}</span>
                    </div>
                    <div className="bg-orange-50 p-3 rounded-lg text-center">
                      <div className="bg-orange-100 mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-2">
                        <img src="https://img.icons8.com/fluency/96/apple.png" alt="Fruits" className="h-6 w-6" />
                      </div>
                      <span className="text-xs font-medium">{translations[language as Language].fruits}</span>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full mt-3 text-rose-600 border-rose-200">
                    {translations[language as Language].learn}
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Government Schemes */}
            <div>
              <h3 className="font-bold text-slate-700 mb-3">{translations[language as Language].government_schemes}</h3>
              <Card className="bg-white border-none shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded-full">
                      <Building2 className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">{translations[language as Language].janani_suraksha_yojana}</h4>
                      <p className="text-xs text-slate-500">{translations[language as Language]["financial_assistance_for_safe_"]}</p>
                    </div>
                    <Button variant="outline" size="sm" className="rounded-full h-7 border-rose-200">
                      {translations[language as Language].learn}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="health" className="m-0 p-4 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Card className="bg-white border-none shadow-sm">
                <CardContent className="p-4 text-center">
                  <div className="bg-rose-100 mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-2">
                    <Heart className="h-6 w-6 text-rose-600" />
                  </div>
                  <h3 className="font-bold">{translations[language as Language].health_tracker}</h3>
                  <p className="text-xs text-slate-500 mt-1">{translations[language as Language].monitor_your_vitals}</p>
                </CardContent>
              </Card>

              <Card className="bg-white border-none shadow-sm">
                <CardContent className="p-4 text-center">
                  <div className="bg-purple-100 mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-2">
                    <Pill className="h-6 w-6 text-purple-600" />
                  </div>
                  <h3 className="font-bold">{translations[language as Language].prescriptions}</h3>
                  <p className="text-xs text-slate-500 mt-1">{translations[language as Language]["view_&_manage_medicines"]}</p>
                </CardContent>
              </Card>

              <Card className="bg-white border-none shadow-sm">
                <CardContent className="p-4 text-center">
                  <div className="bg-blue-100 mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-2">
                    <Calendar className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="font-bold">{translations[language as Language].appointments}</h3>
                  <p className="text-xs text-slate-500 mt-1">{translations[language as Language].schedule_checkups}</p>
                </CardContent>
              </Card>

              <Card className="bg-white border-none shadow-sm">
                <CardContent className="p-4 text-center">
                  <div className="bg-green-100 mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-2">
                    <Video className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="font-bold">{translations[language as Language].telemedicine}</h3>
                  <p className="text-xs text-slate-500 mt-1">{translations[language as Language].consult_with_doctors}</p>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-white border-none shadow-sm">
              <CardContent className="p-4">
                <h3 className="font-bold mb-3">{translations[language as Language].nearby_hospitals}</h3>
                <div className="space-y-3">
                  <div className="flex gap-3 items-center">
                    <div className="bg-blue-100 p-2 rounded-full">
                      <Building className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">{translations[language as Language].primary_health_center}</h4>
                      <p className="text-xs text-slate-500">{translations[language as Language]["2.5_km_away"]}</p>
                    </div>
                    <Button variant="outline" size="sm" className="rounded-full h-7 border-rose-200">
                      {translations[language as Language].learn}
                    </Button>
                  </div>

                  <div className="flex gap-3 items-center">
                    <div className="bg-blue-100 p-2 rounded-full">
                      <Building2 className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">{translations[language as Language].district_hospital}</h4>
                      <p className="text-xs text-slate-500">{translations[language as Language]["8_km_away"]}</p>
                    </div>
                    <Button variant="outline" size="sm" className="rounded-full h-7 border-rose-200">
                      {translations[language as Language].learn}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3">
              {translations[language as Language].sos_emergency}
            </Button>
          </TabsContent>

          <TabsContent value="community" className="m-0 p-4 space-y-4">
            <Card className="bg-white border-none shadow-sm">
              <CardContent className="p-4">
                <h3 className="font-bold mb-3">{translations[language as Language].community_support}</h3>
                <div className="space-y-3">
                  <div className="flex gap-3 items-start">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src="/placeholder.svg?height=40&width=40" alt="ASHA Worker" />
                      <AvatarFallback>{translations[language as Language].aw}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h4 className="font-medium">{translations[language as Language]["meena_-_asha_worker"]}</h4>
                      <p className="text-xs text-slate-500 mt-1">{translations[language as Language]["available_for_home_visits_and_"]}</p>
                      <Button variant="outline" size="sm" className="mt-2 rounded-full h-7 border-rose-200">
                        <Phone className="h-4 w-4 mr-1" /> {translations[language as Language].learn}
                      </Button>
                    </div>
                  </div>

                  <div className="flex gap-3 items-start">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src="/placeholder.svg?height=40&width=40" alt="Support Group" />
                      <AvatarFallback>{translations[language as Language].sg}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h4 className="font-medium">{translations[language as Language].village_mothers_group}</h4>
                      <p className="text-xs text-slate-500 mt-1">{translations[language as Language]["weekly_meetings_for_sharing_ex"]}</p>
                      <Button variant="outline" size="sm" className="mt-2 rounded-full h-7 border-rose-200">
                        <MessageCircle className="h-4 w-4 mr-1" /> {translations[language as Language].learn}
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border-none shadow-sm">
              <CardContent className="p-4">
                <h3 className="font-bold mb-3">{translations[language as Language].government_benefits}</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-rose-50 rounded-lg">
                    <h4 className="font-medium">{translations[language as Language].pradhan_mantri_matru_vandana_y}</h4>
                    <p className="text-xs text-slate-600 mt-1">{translations[language as Language].cash_benefits_for_pregnant_wom}</p>
                    <Badge className="mt-2 bg-rose-500">{translations[language as Language]["₹5,000_benefit"]}</Badge>
                  </div>

                  <div className="p-3 bg-blue-50 rounded-lg">
                    <h4 className="font-medium">{translations[language as Language].janani_shishu_suraksha_karyakr}</h4>
                    <p className="text-xs text-slate-600 mt-1">{translations[language as Language].free_delivery_and_treatment_fo}</p>
                    <Badge className="mt-2 bg-blue-500">{translations[language as Language].free_service}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="education" className="m-0 p-4 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Card className="bg-white border-none shadow-sm">
                <CardContent className="p-4 text-center">
                  <div className="bg-purple-100 mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-2">
                    <Heart className="h-8 w-8 text-purple-600" />
                  </div>
                  <h3 className="font-bold">{translations[language as Language].pregnancy_care}</h3>
                  <p className="text-xs text-slate-500 mt-1">{translations[language as Language].essential_tips}</p>
                </CardContent>
              </Card>

              <Card className="bg-white border-none shadow-sm">
                <CardContent className="p-4 text-center">
                  <div className="bg-blue-100 mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-2">
                    <img src="https://img.icons8.com/doodle/48/baby.png" alt="Newborn" className="h-8 w-8" />
                  </div>
                  <h3 className="font-bold">{translations[language as Language].newborn_care}</h3>
                  <p className="text-xs text-slate-500 mt-1">{translations[language as Language].baby_health_basics}</p>
                </CardContent>
              </Card>

              <Card className="bg-white border-none shadow-sm">
                <CardContent className="p-4 text-center">
                  <div className="bg-green-100 mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-2">
                    <img src="https://img.icons8.com/color/96/breastfeeding.png" alt="Breastfeeding" className="h-8 w-8" />
                  </div>
                  <h3 className="font-bold">{translations[language as Language].breastfeeding}</h3>
                  <p className="text-xs text-slate-500 mt-1">{translations[language as Language]["guidance_&_tips"]}</p>
                </CardContent>
              </Card>

              <Card className="bg-white border-none shadow-sm">
                <CardContent className="p-4 text-center">
                  <div className="bg-amber-100 mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-2">
                    <img src="https://img.icons8.com/doodle/48/healthy-food.png" alt="Nutrition" className="h-8 w-8" />
                  </div>
                  <h3 className="font-bold">{translations[language as Language].nutrition}</h3>
                  <p className="text-xs text-slate-500 mt-1">{translations[language as Language].healthy_diet_plans}</p>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-white border-none shadow-sm">
              <CardContent className="p-4">
                <h3 className="font-bold mb-3">{translations[language as Language].video_guides}</h3>
                <div className="space-y-3">
                  <div className="relative rounded-lg overflow-hidden">
                    <img
                      src="/placeholder.svg?height=150&width=320"
                      alt="Video thumbnail"
                      className="w-full h-[150px] object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="bg-white/80 rounded-full p-3">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M8 5V19L19 12L8 5Z" fill="#E11D48" />
                        </svg>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/70 to-transparent">
                      <h4 className="text-white font-medium">{translations[language as Language].preparing_for_childbirth}</h4>
                      <p className="text-white/80 text-xs">{translations[language as Language]["5_min_video"]}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="profile" className="m-0 p-4 space-y-4">
            <div className="flex flex-col items-center">
              <Avatar className="h-20 w-20 border-4 border-white shadow-md">
                <AvatarImage src="/placeholder.svg?height=80&width=80" alt="User" />
                <AvatarFallback>{translations[language as Language].sr}</AvatarFallback>
              </Avatar>
              <h2 className="font-bold text-lg mt-3">{translations[language as Language].sunita_rani}</h2>
              <p className="text-sm text-slate-500">{translations[language as Language]["24_weeks_pregnant"]}</p>
              <Button variant="outline" size="sm" className="mt-2 rounded-full border-rose-200">
                {translations[language as Language].edit_profile}
              </Button>
            </div>

            <Card className="bg-white border-none shadow-sm">
              <CardContent className="p-4">
                <h3 className="font-bold mb-3">{translations[language as Language].personal_information}</h3>
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <p className="text-xs text-slate-500">{translations[language as Language].age}</p>
                      <p className="font-medium">{translations[language as Language]["26_years"]}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">{translations[language as Language].blood_group}</p>
                      <p className="font-medium">{translations[language as Language]["b+"]}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">{translations[language as Language].address}</p>
                    <p className="font-medium">{translations[language as Language]["village_rampur,_district_sitap"]}</p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">{translations[language as Language].emergency_contact}</p>
                    <p className="font-medium">{translations[language as Language]["rajesh_(husband):_9876543210"]}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border-none shadow-sm">
              <CardContent className="p-4">
                <h3 className="font-bold mb-3">{translations[language as Language].health_information}</h3>
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <p className="text-xs text-slate-500">{translations[language as Language].height}</p>
                      <p className="font-medium">{translations[language as Language]["158_cm"]}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">{translations[language as Language].weight}</p>
                      <p className="font-medium">{translations[language as Language]["54_kg"]}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">{translations[language as Language].due_date}</p>
                    <p className="font-medium">{translations[language as Language]["october_15,_2023"]}</p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">{translations[language as Language].medical_conditions}</p>
                    <p className="font-medium">{translations[language as Language].mild_anemia}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button variant="outline" className="w-full border-rose-200 text-rose-600">
              {translations[language as Language].download_health_records}
            </Button>
          </TabsContent>
        </Tabs>
      </main>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t py-2 px-6">
        <nav className="flex justify-between items-center max-w-md mx-auto">
          <button
            onClick={() => setCurrentTab("home")}
            className={`flex flex-col items-center space-y-1 ${
              currentTab === "home" ? "text-rose-600" : "text-gray-500"
            }`}
          >
            <Home className="h-6 w-6" />
            <span className="text-xs">{translations[language as Language].home}</span>
          </button>

          <button
            onClick={() => setCurrentTab("health")}
            className={`flex flex-col items-center space-y-1 ${
              currentTab === "health" ? "text-rose-600" : "text-gray-500"
            }`}
          >
            <Activity className="h-6 w-6" />
            <span className="text-xs">{translations[language as Language].health}</span>
          </button>

          <button
            onClick={() => setCurrentTab("community")}
            className={`flex flex-col items-center space-y-1 ${
              currentTab === "community" ? "text-rose-600" : "text-gray-500"
            }`}
          >
            <Users className="h-6 w-6" />
            <span className="text-xs">{translations[language as Language].community}</span>
          </button>

          <button 
            onClick={() => setCurrentTab("education")}
            className="flex flex-col items-center gap-1"
          >
            <FileText className={`h-5 w-5 ${currentTab === "education" ? "text-rose-600" : "text-slate-400"}`} />
            <span className={`text-xs font-medium ${currentTab === "education" ? "text-rose-600" : "text-slate-400"}`}>
              {translations[language as Language].learn}
            </span>
          </button>
        </nav>
      </div>

      {/* Profile Button */}
      <Button
        variant="ghost"
        className={`fixed bottom-[72px] right-4 flex items-center justify-center rounded-full ${currentTab === "profile" ? "bg-rose-600 text-white" : "bg-white text-slate-500 border border-slate-200"} h-10 w-10 shadow-md`}
        onClick={() => setCurrentTab("profile")}
      >
        <User className="h-5 w-5" />
      </Button>
    </div>
  )
}

