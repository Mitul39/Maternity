"use client"

import { useState } from "react"
import { Bell, Calendar, FileText, Heart, Home, MapPin, MessageCircle, Phone, Plus, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import translations from "./translations";
import { useState } from "react";

export default function MaternityApp() {
  const [language, setLanguage] = useState("en"); // Default language

  return (
    <div>
      <button onClick={() => setLanguage("gu")}>ગુજરાતી</button>
      <button onClick={() => setLanguage("en")}>English</button>

      <h1>{translations[language].app_name}</h1>
      <p>{translations[language].welcome_message}</p>
      <button>{translations[language].done}</button>
    </div>
  );
}


export default function MaternityApp() {
  const [currentTab, setCurrentTab] = useState("home")

  return (
    <div className="flex flex-col h-[667px] max-w-md mx-auto overflow-hidden bg-pink-50 text-slate-800 relative">
      {/* Header */}
      <header className="bg-rose-600 text-white p-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Heart className="h-6 w-6" />
          <h1 className="text-xl font-bold">MaaCare</h1>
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
                    <h2 className="text-lg font-bold">Namaste, Sunita!</h2>
                    <p className="text-sm text-slate-500">How are you feeling today?</p>
                  </div>
                  <Badge className="bg-rose-500 hover:bg-rose-600">Week 24</Badge>
                </div>

                <div className="mt-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Second Trimester</span>
                    <span>6 months</span>
                  </div>
                  <Progress value={60} className="h-2 bg-slate-100"/>
                </div>
              </CardContent>
            </Card>

            {/* Today's Tasks */}
            <div>
              <h3 className="font-bold text-slate-700 mb-3">Today's Tasks</h3>
              <div className="space-y-3">
                <Card className="bg-white border-none shadow-sm">
                  <CardContent className="p-3 flex items-center gap-3">
                    <div className="bg-rose-100 p-2 rounded-full">
                      <FileText className="h-5 w-5 text-rose-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">Take Iron Supplement</h4>
                      <p className="text-xs text-slate-500">After breakfast</p>
                    </div>
                    <Button variant="outline" size="sm" className="rounded-full h-7 border-rose-200">
                      Done
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-white border-none shadow-sm">
                  <CardContent className="p-3 flex items-center gap-3">
                    <div className="bg-green-100 p-2 rounded-full">
                      <Heart className="h-5 w-5 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">Eat Leafy Vegetables</h4>
                      <p className="text-xs text-slate-500">For lunch</p>
                    </div>
                    <Button variant="outline" size="sm" className="rounded-full h-7 border-rose-200">
                      Done
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-white border-none shadow-sm">
                  <CardContent className="p-3 flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded-full">
                      <Calendar className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">Doctor Appointment</h4>
                      <p className="text-xs text-slate-500">2:00 PM - PHC Clinic</p>
                    </div>
                    <Button variant="outline" size="sm" className="rounded-full h-7 border-rose-200">
                      View
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Diet Recommendations */}
            <div>
              <h3 className="font-bold text-slate-700 mb-3">Today's Diet Plan</h3>
              <Card className="bg-white border-none shadow-sm">
                <CardContent className="p-4">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-amber-50 p-3 rounded-lg text-center">
                      <div className="bg-amber-100 mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-2">
                        <img src="/placeholder.svg?height=24&width=24" alt="Milk" className="h-6 w-6" />
                      </div>
                      <span className="text-xs font-medium">Milk</span>
                    </div>
                    <div className="bg-green-50 p-3 rounded-lg text-center">
                      <div className="bg-green-100 mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-2">
                        <img src="/placeholder.svg?height=24&width=24" alt="Vegetables" className="h-6 w-6" />
                      </div>
                      <span className="text-xs font-medium">Vegetables</span>
                    </div>
                    <div className="bg-orange-50 p-3 rounded-lg text-center">
                      <div className="bg-orange-100 mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-2">
                        <img src="/placeholder.svg?height=24&width=24" alt="Fruits" className="h-6 w-6" />
                      </div>
                      <span className="text-xs font-medium">Fruits</span>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full mt-3 text-rose-600 border-rose-200">
                    View Full Diet Plan
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Government Schemes */}
            <div>
              <h3 className="font-bold text-slate-700 mb-3">Government Schemes</h3>
              <Card className="bg-gradient-to-r from-rose-500 to-rose-600 text-white border-none shadow-sm">
                <CardContent className="p-4">
                  <h4 className="font-bold">Janani Suraksha Yojana</h4>
                  <p className="text-sm mt-1 text-white/90">Financial assistance for safe delivery</p>
                  <Button variant="secondary" size="sm" className="mt-3 bg-white text-rose-600 hover:bg-white/90">
                    Apply Now
                  </Button>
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
                  <h3 className="font-bold">Health Tracker</h3>
                  <p className="text-xs text-slate-500 mt-1">Monitor your vitals</p>
                </CardContent>
              </Card>

              <Card className="bg-white border-none shadow-sm">
                <CardContent className="p-4 text-center">
                  <div className="bg-green-100 mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-2">
                    <FileText className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="font-bold">Prescriptions</h3>
                  <p className="text-xs text-slate-500 mt-1">View & manage medicines</p>
                </CardContent>
              </Card>

              <Card className="bg-white border-none shadow-sm">
                <CardContent className="p-4 text-center">
                  <div className="bg-blue-100 mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-2">
                    <Calendar className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="font-bold">Appointments</h3>
                  <p className="text-xs text-slate-500 mt-1">Schedule checkups</p>
                </CardContent>
              </Card>

              <Card className="bg-white border-none shadow-sm">
                <CardContent className="p-4 text-center">
                  <div className="bg-amber-100 mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-2">
                    <MessageCircle className="h-6 w-6 text-amber-600" />
                  </div>
                  <h3 className="font-bold">Telemedicine</h3>
                  <p className="text-xs text-slate-500 mt-1">Consult with doctors</p>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-white border-none shadow-sm">
              <CardContent className="p-4">
                <h3 className="font-bold mb-3">Nearby Hospitals</h3>
                <div className="space-y-3">
                  <div className="flex gap-3 items-center">
                    <div className="bg-slate-100 p-2 rounded-full">
                      <MapPin className="h-5 w-5 text-slate-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">Primary Health Center</h4>
                      <p className="text-xs text-slate-500">2.5 km away</p>
                    </div>
                    <Button variant="outline" size="sm" className="rounded-full h-7 border-rose-200">
                      <Phone className="h-4 w-4 mr-1" /> Call
                    </Button>
                  </div>

                  <div className="flex gap-3 items-center">
                    <div className="bg-slate-100 p-2 rounded-full">
                      <MapPin className="h-5 w-5 text-slate-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">District Hospital</h4>
                      <p className="text-xs text-slate-500">8 km away</p>
                    </div>
                    <Button variant="outline" size="sm" className="rounded-full h-7 border-rose-200">
                      <Phone className="h-4 w-4 mr-1" /> Call
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3">SOS EMERGENCY</Button>
          </TabsContent>

          <TabsContent value="community" className="m-0 p-4 space-y-4">
            <Card className="bg-white border-none shadow-sm">
              <CardContent className="p-4">
                <h3 className="font-bold mb-3">Community Support</h3>
                <div className="space-y-3">
                  <div className="flex gap-3 items-start">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src="/placeholder.svg?height=40&width=40" alt="ASHA Worker" />
                      <AvatarFallback>AW</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h4 className="font-medium">Meena - ASHA Worker</h4>
                      <p className="text-xs text-slate-500 mt-1">Available for home visits and guidance</p>
                      <Button variant="outline" size="sm" className="mt-2 rounded-full h-7 border-rose-200">
                        <Phone className="h-4 w-4 mr-1" /> Contact
                      </Button>
                    </div>
                  </div>

                  <div className="flex gap-3 items-start">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src="/placeholder.svg?height=40&width=40" alt="Support Group" />
                      <AvatarFallback>SG</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h4 className="font-medium">Village Mothers Group</h4>
                      <p className="text-xs text-slate-500 mt-1">Weekly meetings for sharing experiences</p>
                      <Button variant="outline" size="sm" className="mt-2 rounded-full h-7 border-rose-200">
                        <MessageCircle className="h-4 w-4 mr-1" /> Join Chat
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border-none shadow-sm">
              <CardContent className="p-4">
                <h3 className="font-bold mb-3">Government Benefits</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-rose-50 rounded-lg">
                    <h4 className="font-medium">Pradhan Mantri Matru Vandana Yojana</h4>
                    <p className="text-xs text-slate-600 mt-1">Cash benefits for pregnant women</p>
                    <Badge className="mt-2 bg-rose-500">₹5,000 Benefit</Badge>
                  </div>

                  <div className="p-3 bg-blue-50 rounded-lg">
                    <h4 className="font-medium">Janani Shishu Suraksha Karyakram</h4>
                    <p className="text-xs text-slate-600 mt-1">Free delivery and treatment for newborns</p>
                    <Badge className="mt-2 bg-blue-500">Free Service</Badge>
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
                    <img src="/placeholder.svg?height=24&width=24" alt="Pregnancy" className="h-6 w-6" />
                  </div>
                  <h3 className="font-bold">Pregnancy Care</h3>
                  <p className="text-xs text-slate-500 mt-1">Essential tips</p>
                </CardContent>
              </Card>

              <Card className="bg-white border-none shadow-sm">
                <CardContent className="p-4 text-center">
                  <div className="bg-blue-100 mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-2">
                    <img src="/placeholder.svg?height=24&width=24" alt="Newborn" className="h-6 w-6" />
                  </div>
                  <h3 className="font-bold">Newborn Care</h3>
                  <p className="text-xs text-slate-500 mt-1">Baby health basics</p>
                </CardContent>
              </Card>

              <Card className="bg-white border-none shadow-sm">
                <CardContent className="p-4 text-center">
                  <div className="bg-green-100 mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-2">
                    <img src="/placeholder.svg?height=24&width=24" alt="Breastfeeding" className="h-6 w-6" />
                  </div>
                  <h3 className="font-bold">Breastfeeding</h3>
                  <p className="text-xs text-slate-500 mt-1">Guidance & tips</p>
                </CardContent>
              </Card>

              <Card className="bg-white border-none shadow-sm">
                <CardContent className="p-4 text-center">
                  <div className="bg-amber-100 mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-2">
                    <img src="/placeholder.svg?height=24&width=24" alt="Nutrition" className="h-6 w-6" />
                  </div>
                  <h3 className="font-bold">Nutrition</h3>
                  <p className="text-xs text-slate-500 mt-1">Healthy diet plans</p>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-white border-none shadow-sm">
              <CardContent className="p-4">
                <h3 className="font-bold mb-3">Video Guides</h3>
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
                      <h4 className="text-white font-medium">Preparing for Childbirth</h4>
                      <p className="text-white/80 text-xs">5 min video</p>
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
                <AvatarFallback>SR</AvatarFallback>
              </Avatar>
              <h2 className="font-bold text-lg mt-3">Sunita Rani</h2>
              <p className="text-sm text-slate-500">24 weeks pregnant</p>
              <Button variant="outline" size="sm" className="mt-2 rounded-full border-rose-200">
                Edit Profile
              </Button>
            </div>

            <Card className="bg-white border-none shadow-sm">
              <CardContent className="p-4">
                <h3 className="font-bold mb-3">Personal Information</h3>
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <p className="text-xs text-slate-500">Age</p>
                      <p className="font-medium">26 years</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Blood Group</p>
                      <p className="font-medium">B+</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">Address</p>
                    <p className="font-medium">Village Rampur, District Sitapur</p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">Emergency Contact</p>
                    <p className="font-medium">Rajesh (Husband): 9876543210</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border-none shadow-sm">
              <CardContent className="p-4">
                <h3 className="font-bold mb-3">Health Information</h3>
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <p className="text-xs text-slate-500">Height</p>
                      <p className="font-medium">158 cm</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Weight</p>
                      <p className="font-medium">54 kg</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">Due Date</p>
                    <p className="font-medium">October 15, 2023</p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">Medical Conditions</p>
                    <p className="font-medium">Mild anemia</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button variant="outline" className="w-full border-rose-200 text-rose-600">
              Download Health Records
            </Button>
          </TabsContent>
        </Tabs>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-slate-200 flex justify-around p-2">
        <Button
          variant="ghost"
          className={`flex flex-col items-center gap-1 h-auto py-1 px-3 ${currentTab === "home" ? "text-rose-600" : "text-slate-500"}`}
          onClick={() => setCurrentTab("home")}
        >
          <Home className="h-5 w-5" />
          <span className="text-xs">Home</span>
        </Button>

        <Button
          variant="ghost"
          className={`flex flex-col items-center gap-1 h-auto py-1 px-3 ${currentTab === "health" ? "text-rose-600" : "text-slate-500"}`}
          onClick={() => setCurrentTab("health")}
        >
          <Heart className="h-5 w-5" />
          <span className="text-xs">Health</span>
        </Button>

        <Button
          variant="ghost"
          className="flex flex-col items-center justify-center rounded-full bg-rose-600 text-white h-12 w-12 -mt-5 shadow-md"
          onClick={() => {}}
        >
          <Plus className="h-6 w-6" />
        </Button>

        <Button
          variant="ghost"
          className={`flex flex-col items-center gap-1 h-auto py-1 px-3 ${currentTab === "community" ? "text-rose-600" : "text-slate-500"}`}
          onClick={() => setCurrentTab("community")}
        >
          <MessageCircle className="h-5 w-5" />
          <span className="text-xs">Community</span>
        </Button>

        <Button
          variant="ghost"
          className={`flex flex-col items-center gap-1 h-auto py-1 px-3 ${currentTab === "education" ? "text-rose-600" : "text-slate-500"}`}
          onClick={() => setCurrentTab("education")}
        >
          <FileText className="h-5 w-5" />
          <span className="text-xs">Learn</span>
        </Button>
      </nav>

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

