"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageToggle } from "@/components/language-toggle"
import { useLanguage } from "@/components/language-provider"
import { GraduationCap, ArrowLeft, FileText, Download, Shield, Clock } from "lucide-react"

export default function AcademicRecordsPage() {
  const { t, isRTL } = useLanguage()

  const documentTypes = [
    { id: "transcript", label: "Official Transcript", price: "$15", description: "Complete academic record" },
    { id: "grades", label: "Grade Report", price: "$10", description: "Current semester grades" },
    { id: "enrollment", label: "Enrollment Verification", price: "$5", description: "Proof of enrollment" },
    { id: "degree", label: "Degree Verification", price: "$20", description: "Degree completion proof" },
  ]

  const deliveryOptions = [
    { id: "pickup", label: "Campus Pickup", price: "Free", time: "2-3 business days" },
    { id: "mail", label: "Postal Mail", price: "$5", time: "5-7 business days" },
    { id: "express", label: "Express Delivery", price: "$15", time: "1-2 business days" },
    { id: "digital", label: "Digital Copy", price: "$2", time: "Same day" },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className={`flex items-center space-x-4 ${isRTL ? "space-x-reverse" : ""}`}>
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-foreground">{t("universityName")}</h1>
                <p className="text-xs text-muted-foreground">{t("portalName")}</p>
              </div>
            </Link>
            <div className={`flex items-center space-x-3 ${isRTL ? "space-x-reverse" : ""}`}>
              <LanguageToggle />
              <ThemeToggle />
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className={`w-4 h-4 ${isRTL ? "rotate-180 ml-2" : "mr-2"}`} />
                  {t("backToHome")}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-green-50 text-green-600 dark:bg-green-950 dark:text-green-400 rounded-lg flex items-center justify-center">
              <FileText className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">{t("academicRecords")}</h1>
              <p className="text-muted-foreground">{t("academicDescription")}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Request Academic Records</CardTitle>
                <CardDescription>Select the documents you need and provide delivery information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <form className="space-y-6">
                  {/* Student Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Student Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="studentName">Full Name</Label>
                        <Input id="studentName" placeholder="Enter your full name" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="studentId">Student ID</Label>
                        <Input id="studentId" placeholder="Enter your student ID" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="graduationYear">Graduation Year</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select year" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="2024">2024</SelectItem>
                            <SelectItem value="2023">2023</SelectItem>
                            <SelectItem value="2022">2022</SelectItem>
                            <SelectItem value="current">Current Student</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="program">Program/Major</Label>
                        <Input id="program" placeholder="Enter your program" />
                      </div>
                    </div>
                  </div>

                  {/* Document Selection */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Select Documents</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {documentTypes.map((doc) => (
                        <Card key={doc.id} className="border-2 hover:border-primary/50 transition-colors">
                          <CardContent className="p-4">
                            <div className="flex items-start space-x-3">
                              <Checkbox id={doc.id} className="mt-1" />
                              <div className="flex-1">
                                <Label htmlFor={doc.id} className="font-medium cursor-pointer">
                                  {doc.label}
                                </Label>
                                <p className="text-sm text-muted-foreground">{doc.description}</p>
                                <p className="text-sm font-semibold text-primary mt-1">{doc.price}</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  {/* Delivery Options */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Delivery Method</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {deliveryOptions.map((option) => (
                        <Card key={option.id} className="border-2 hover:border-primary/50 transition-colors">
                          <CardContent className="p-4">
                            <div className="flex items-start space-x-3">
                              <input
                                type="radio"
                                id={option.id}
                                name="delivery"
                                className="mt-1"
                                defaultChecked={option.id === "pickup"}
                              />
                              <div className="flex-1">
                                <Label htmlFor={option.id} className="font-medium cursor-pointer">
                                  {option.label}
                                </Label>
                                <div className="flex justify-between items-center mt-1">
                                  <span className="text-sm text-muted-foreground">{option.time}</span>
                                  <span className="text-sm font-semibold text-primary">{option.price}</span>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Contact Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" placeholder="Enter your email" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" type="tel" placeholder="Enter your phone number" />
                      </div>
                    </div>
                  </div>

                  <Button type="submit" className="w-full">
                    Submit Request & Proceed to Payment
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Security Notice */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Security & Privacy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <p>All academic records are protected and verified with official university seals.</p>
                  <p>Digital copies include security watermarks and verification codes.</p>
                  <p>Your personal information is encrypted and secure.</p>
                </div>
              </CardContent>
            </Card>

            {/* Processing Time */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Processing Time
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Standard Processing</span>
                    <span className="font-semibold">2-3 days</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Rush Processing</span>
                    <span className="font-semibold">Same day</span>
                  </div>
                  <p className="text-muted-foreground mt-3">
                    Rush processing available for additional $10 fee. Contact registrar office for urgent requests.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Links */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Download className="w-4 h-4 mr-2" />
                    Download Sample Transcript
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <FileText className="w-4 h-4 mr-2" />
                    Track Existing Request
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
