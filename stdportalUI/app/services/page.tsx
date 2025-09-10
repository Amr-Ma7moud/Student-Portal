"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageToggle } from "@/components/language-toggle"
import { useLanguage } from "@/components/language-provider"
import Link from "next/link"
import {
  FileText,
  GraduationCap,
  CreditCard,
  Shield,
  Award,
  BookOpen,
  Stamp,
  Search,
  ArrowRight,
  Clock,
  CheckCircle,
} from "lucide-react"

const services = [
  {
    id: "registration-cert",
    icon: FileText,
    titleEn: "Registration Certificate",
    titleAr: "شهادة قيد أو إفادة",
    descriptionEn: "Official registration certificate or statement stamped with university seal",
    descriptionAr: "شهادة قيد أو إفادة مختوم بختم الجامعة",
    price: 150,
    currency: "EGP",
    processingTime: "3-5 days",
    category: "Academic Records",
  },
  {
    id: "grades-statement",
    icon: GraduationCap,
    titleEn: "Statement of Grades",
    titleAr: "بيان درجات",
    descriptionEn: "Official transcript with Eagle stamp verification",
    descriptionAr: "بيان درجات مختوم بختم النسر",
    price: 350,
    currency: "EGP",
    processingTime: "5-7 days",
    category: "Academic Records",
  },
  {
    id: "true-copy",
    icon: Award,
    titleEn: "Certified True Copy",
    titleAr: "أي بيان صورة طبق الأصل",
    descriptionEn: "Any statement of a true copy with official Eagle seal",
    descriptionAr: "أي بيان صورة طبق الأصل مختوم بختم النسر",
    price: 150,
    currency: "EGP",
    processingTime: "3-5 days",
    category: "Document Services",
  },
  {
    id: "university-card",
    icon: CreditCard,
    titleEn: "University Card Replacement",
    titleAr: "بدل فاقد كارت الجامعة",
    descriptionEn: "Replacement of lost or damaged university identification card",
    descriptionAr: "بدل فاقد كارت الجامعة",
    price: 250,
    currency: "EGP",
    processingTime: "7-10 days",
    category: "Card Services",
  },
  {
    id: "health-insurance",
    icon: Shield,
    titleEn: "Health Insurance Card",
    titleAr: "بدل فاقد كارت التأمين الصحي",
    descriptionEn: "Replacement of lost health insurance card",
    descriptionAr: "بدل فاقد كارت التأمين الصحي",
    price: 150,
    currency: "EGP",
    processingTime: "5-7 days",
    category: "Card Services",
  },
  {
    id: "graduation-cert",
    icon: Award,
    titleEn: "Graduation Certificate",
    titleAr: "شهادة تخرج",
    descriptionEn: "Official graduation certificate with university verification",
    descriptionAr: "شهادة تخرج",
    price: 367,
    currency: "EGP",
    processingTime: "10-14 days",
    category: "Graduation Services",
  },
  {
    id: "training-letter",
    icon: FileText,
    titleEn: "Training Letter",
    titleAr: "خطاب تدريب",
    descriptionEn: "Official training recommendation letter",
    descriptionAr: "خطاب تدريب",
    price: 150,
    currency: "EGP",
    processingTime: "3-5 days",
    category: "Letters & Certificates",
  },
  {
    id: "mofa-certification",
    icon: Stamp,
    titleEn: "MOFA Certification",
    titleAr: "توقيع وختم لتوثيق الخارجية",
    descriptionEn: "Signature and stamp for Ministry of Foreign Affairs certification",
    descriptionAr: "توقيع وختم لتوثيق الخارجية",
    price: 100,
    currency: "EGP",
    processingTime: "2-3 days",
    category: "Authentication",
  },
  {
    id: "course-content",
    icon: BookOpen,
    titleEn: "Course Content",
    titleAr: "محتوى علمي",
    descriptionEn: "Detailed course content and curriculum documentation",
    descriptionAr: "محتوى علمي",
    price: 500,
    currency: "EGP",
    processingTime: "7-10 days",
    category: "Academic Records",
  },
]

const categories = [
  "All",
  "Academic Records",
  "Document Services",
  "Card Services",
  "Graduation Services",
  "Letters & Certificates",
  "Authentication",
]

export default function ServicesPage() {
  const { language, translations } = useLanguage()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredServices = services.filter((service) => {
    const matchesSearch =
      language === "ar"
        ? service.titleAr.toLowerCase().includes(searchTerm.toLowerCase()) ||
          service.descriptionAr.toLowerCase().includes(searchTerm.toLowerCase())
        : service.titleEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
          service.descriptionEn.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesCategory = selectedCategory === "All" || service.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center gap-2">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="font-bold text-lg text-primary">E-JUST</h1>
                  <p className="text-xs text-muted-foreground">Student Affairs</p>
                </div>
              </Link>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <LanguageToggle />
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {language === "ar" ? "الخدمات الطلابية" : "Student Services"}
          </h1>
          <p className="text-muted-foreground">
            {language === "ar"
              ? "اختر الخدمة التي تريدها من القائمة أدناه"
              : "Choose the service you need from the list below"}
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder={language === "ar" ? "البحث في الخدمات..." : "Search services..."}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="text-sm"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {filteredServices.map((service) => {
            const Icon = service.icon
            return (
              <Card
                key={service.id}
                className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20"
              >
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <Badge variant="secondary" className="text-xs mb-2">
                          {service.category}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">{service.price}</div>
                      <div className="text-sm text-muted-foreground">{service.currency}</div>
                    </div>
                  </div>
                  <CardTitle className="text-lg">{language === "ar" ? service.titleAr : service.titleEn}</CardTitle>
                  <CardDescription className="text-sm">
                    {language === "ar" ? service.descriptionAr : service.descriptionEn}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center gap-2 mb-4 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{service.processingTime}</span>
                  </div>
                  <Link href={`/services/${service.id}`}>
                    <Button className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      {language === "ar" ? "طلب الخدمة" : "Request Service"}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* No Results */}
        {filteredServices.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">{language === "ar" ? "لا توجد خدمات" : "No services found"}</h3>
            <p className="text-muted-foreground">
              {language === "ar"
                ? "جرب البحث بكلمات مختلفة أو اختر فئة أخرى"
                : "Try searching with different keywords or select another category"}
            </p>
          </div>
        )}

        {/* Important Notice */}
        <div className="mt-12 bg-info/10 border border-info/20 rounded-lg p-6">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-6 h-6 text-info flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-info mb-2">{language === "ar" ? "ملاحظة هامة" : "Important Notice"}</h3>
              <p className="text-sm text-foreground">
                {language === "ar"
                  ? "يرجى ملاحظة أن طلبك سيستغرق 3-5 أيام عمل، في انتظار بريد إلكتروني من شؤون الطلاب"
                  : "Please note that your request will take 3-5 working days. Wait for an email from Student Affairs"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
