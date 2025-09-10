"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageToggle } from "@/components/language-toggle"
import { useLanguage } from "@/components/language-provider"
import Link from "next/link"
import {
  GraduationCap,
  CreditCard,
  User,
  Mail,
  Building,
  FileText,
  AlertCircle,
  ArrowLeft,
  Calendar,
} from "lucide-react"

// Mock payment data - in real app this would come from URL params or API
const paymentData = {
  serviceId: "Rep-Health-Card-6-150",
  serviceName: "Replacement of a lost health insurance card",
  serviceNameAr: "بدل فاقد كارت التأمين الصحي",
  quantity: 1,
  price: 150,
  currency: "EGP",
  processingTime: "5-7 days",
}

interface FormData {
  fullName: string
  arabicName: string
  nationalId: string
  studentId: string
  facultyName: string
  departmentName: string
  email: string
  mobile: string
  language: string
  notes: string
}

interface FormErrors {
  [key: string]: string
}

export default function PaymentPage() {
  const { language, translations } = useLanguage()
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    arabicName: "",
    nationalId: "",
    studentId: "",
    facultyName: "",
    departmentName: "",
    email: "",
    mobile: "",
    language: "english",
    notes: "",
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.fullName.trim()) {
      newErrors.fullName = language === "ar" ? "الاسم الكامل مطلوب" : "Full name is required"
    }

    if (!formData.arabicName.trim()) {
      newErrors.arabicName = language === "ar" ? "الاسم بالعربية مطلوب" : "Arabic name is required"
    }

    if (!formData.nationalId.trim()) {
      newErrors.nationalId = language === "ar" ? "الرقم القومي مطلوب" : "National ID is required"
    } else if (!/^\d{14}$/.test(formData.nationalId)) {
      newErrors.nationalId = language === "ar" ? "الرقم القومي يجب أن يكون 14 رقم" : "National ID must be 14 digits"
    }

    if (!formData.studentId.trim()) {
      newErrors.studentId = language === "ar" ? "رقم الطالب مطلوب" : "Student ID is required"
    }

    if (!formData.facultyName.trim()) {
      newErrors.facultyName = language === "ar" ? "اسم الكلية مطلوب" : "Faculty name is required"
    }

    if (!formData.departmentName.trim()) {
      newErrors.departmentName = language === "ar" ? "اسم القسم مطلوب" : "Department name is required"
    }

    if (!formData.email.trim()) {
      newErrors.email = language === "ar" ? "البريد الإلكتروني مطلوب" : "Email is required"
    } else if (!/^[^\s@]+@ejust\.edu\.eg$/.test(formData.email)) {
      newErrors.email =
        language === "ar" ? "يجب استخدام البريد الجامعي (@ejust.edu.eg)" : "Must use university email (@ejust.edu.eg)"
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile = language === "ar" ? "رقم الهاتف مطلوب" : "Mobile number is required"
    } else if (!/^01[0-2,5]\d{8}$/.test(formData.mobile)) {
      newErrors.mobile = language === "ar" ? "رقم هاتف مصري صحيح مطلوب" : "Valid Egyptian mobile number required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      // Here you would send data to Laravel backend
      const paymentPayload = {
        service: paymentData,
        customer: formData,
        timestamp: new Date().toISOString(),
      }

      console.log("[v0] Payment form data:", paymentPayload)

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Redirect to payment gateway (Fawry) or success page
      // window.location.href = '/payment/success'
    } catch (error) {
      console.error("[v0] Payment submission error:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/services" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
                <ArrowLeft className="w-4 h-4" />
                {language === "ar" ? "العودة للخدمات" : "Back to Services"}
              </Link>
              <Separator orientation="vertical" className="h-6" />
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="font-bold text-lg text-primary">E-JUST</h1>
                  <p className="text-xs text-muted-foreground">Payment Portal</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <LanguageToggle />
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {language === "ar" ? "معلومات الدفع" : "Payment Information"}
          </h1>
          <p className="text-muted-foreground">
            {language === "ar"
              ? "أكمل المعلومات المطلوبة لإتمام طلب الخدمة"
              : "Complete the required information to process your service request"}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Payment Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  {language === "ar" ? "ملخص الطلب" : "Order Summary"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">
                    {language === "ar" ? "الخدمة المطلوبة" : "Service Requested"}
                  </Label>
                  <p className="text-sm font-medium mt-1">
                    {language === "ar" ? paymentData.serviceNameAr : paymentData.serviceName}
                  </p>
                </div>

                <div className="flex justify-between items-center">
                  <Label className="text-sm font-medium text-muted-foreground">
                    {language === "ar" ? "رقم الطلب" : "Order ID"}
                  </Label>
                  <Badge variant="outline" className="font-mono text-xs">
                    {paymentData.serviceId}
                  </Badge>
                </div>

                <div className="flex justify-between items-center">
                  <Label className="text-sm font-medium text-muted-foreground">
                    {language === "ar" ? "الكمية" : "Quantity"}
                  </Label>
                  <span className="font-medium">{paymentData.quantity}</span>
                </div>

                <div className="flex justify-between items-center">
                  <Label className="text-sm font-medium text-muted-foreground">
                    {language === "ar" ? "وقت المعالجة" : "Processing Time"}
                  </Label>
                  <div className="flex items-center gap-1 text-sm">
                    <Calendar className="w-4 h-4" />
                    {paymentData.processingTime}
                  </div>
                </div>

                <Separator />

                <div className="flex justify-between items-center text-lg font-bold">
                  <span>{language === "ar" ? "المجموع" : "Total"}</span>
                  <span className="text-primary">
                    {paymentData.price} {paymentData.currency}
                  </span>
                </div>

                <div className="text-xs text-muted-foreground">
                  {new Date().toLocaleString(language === "ar" ? "ar-EG" : "en-US")}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Payment Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5" />
                    {language === "ar" ? "المعلومات الشخصية" : "Personal Information"}
                  </CardTitle>
                  <CardDescription>
                    {language === "ar"
                      ? "أدخل معلوماتك الشخصية كما هي مسجلة في الجامعة"
                      : "Enter your personal information as registered with the university"}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="fullName" className="text-sm font-medium">
                        {language === "ar" ? "الاسم الكامل (بالإنجليزية)" : "Full Name (English)"} *
                      </Label>
                      <Input
                        id="fullName"
                        value={formData.fullName}
                        onChange={(e) => handleInputChange("fullName", e.target.value)}
                        placeholder={language === "ar" ? "أدخل الاسم بالإنجليزية" : "Enter your full name"}
                        className={errors.fullName ? "border-destructive" : ""}
                      />
                      {errors.fullName && <p className="text-xs text-destructive mt-1">{errors.fullName}</p>}
                    </div>

                    <div>
                      <Label htmlFor="arabicName" className="text-sm font-medium">
                        {language === "ar" ? "الاسم الكامل (بالعربية)" : "Full Name (Arabic)"} *
                      </Label>
                      <Input
                        id="arabicName"
                        value={formData.arabicName}
                        onChange={(e) => handleInputChange("arabicName", e.target.value)}
                        placeholder={language === "ar" ? "أدخل الاسم بالعربية" : "Enter your Arabic name"}
                        className={errors.arabicName ? "border-destructive" : ""}
                        dir="rtl"
                      />
                      {errors.arabicName && <p className="text-xs text-destructive mt-1">{errors.arabicName}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="nationalId" className="text-sm font-medium">
                        {language === "ar" ? "الرقم القومي" : "National ID"} *
                      </Label>
                      <Input
                        id="nationalId"
                        value={formData.nationalId}
                        onChange={(e) =>
                          handleInputChange("nationalId", e.target.value.replace(/\D/g, "").slice(0, 14))
                        }
                        placeholder="30503033300449"
                        className={errors.nationalId ? "border-destructive" : ""}
                        maxLength={14}
                      />
                      {errors.nationalId && <p className="text-xs text-destructive mt-1">{errors.nationalId}</p>}
                    </div>

                    <div>
                      <Label htmlFor="studentId" className="text-sm font-medium">
                        {language === "ar" ? "رقم الطالب" : "Student ID"} *
                      </Label>
                      <Input
                        id="studentId"
                        value={formData.studentId}
                        onChange={(e) => handleInputChange("studentId", e.target.value)}
                        placeholder="320230204"
                        className={errors.studentId ? "border-destructive" : ""}
                      />
                      {errors.studentId && <p className="text-xs text-destructive mt-1">{errors.studentId}</p>}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Academic Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building className="w-5 h-5" />
                    {language === "ar" ? "المعلومات الأكاديمية" : "Academic Information"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="facultyName" className="text-sm font-medium">
                        {language === "ar" ? "اسم الكلية" : "Faculty Name"} *
                      </Label>
                      <Input
                        id="facultyName"
                        value={formData.facultyName}
                        onChange={(e) => handleInputChange("facultyName", e.target.value)}
                        placeholder={
                          language === "ar"
                            ? "علوم الحاسب وتكنولوجيا المعلومات"
                            : "Computer Science and Information Technology"
                        }
                        className={errors.facultyName ? "border-destructive" : ""}
                      />
                      {errors.facultyName && <p className="text-xs text-destructive mt-1">{errors.facultyName}</p>}
                    </div>

                    <div>
                      <Label htmlFor="departmentName" className="text-sm font-medium">
                        {language === "ar" ? "اسم القسم" : "Department Name"} *
                      </Label>
                      <Input
                        id="departmentName"
                        value={formData.departmentName}
                        onChange={(e) => handleInputChange("departmentName", e.target.value)}
                        placeholder={language === "ar" ? "علوم الحاسب" : "Computer Science"}
                        className={errors.departmentName ? "border-destructive" : ""}
                      />
                      {errors.departmentName && (
                        <p className="text-xs text-destructive mt-1">{errors.departmentName}</p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Mail className="w-5 h-5" />
                    {language === "ar" ? "معلومات الاتصال" : "Contact Information"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email" className="text-sm font-medium">
                        {language === "ar" ? "البريد الإلكتروني الجامعي" : "University Email"} *
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        placeholder="amr.320230204@ejust.edu.eg"
                        className={errors.email ? "border-destructive" : ""}
                      />
                      {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <Label htmlFor="mobile" className="text-sm font-medium">
                        {language === "ar" ? "رقم الهاتف المحمول" : "Mobile Number"} *
                      </Label>
                      <Input
                        id="mobile"
                        value={formData.mobile}
                        onChange={(e) => handleInputChange("mobile", e.target.value.replace(/\D/g, "").slice(0, 11))}
                        placeholder="01XXXXXXXXX"
                        className={errors.mobile ? "border-destructive" : ""}
                        maxLength={11}
                      />
                      {errors.mobile && <p className="text-xs text-destructive mt-1">{errors.mobile}</p>}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="language" className="text-sm font-medium">
                      {language === "ar" ? "لغة المراسلة المفضلة" : "Preferred Communication Language"} *
                    </Label>
                    <Select value={formData.language} onValueChange={(value) => handleInputChange("language", value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="english">English</SelectItem>
                        <SelectItem value="arabic">العربية</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* Additional Notes */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    {language === "ar" ? "ملاحظات إضافية" : "Additional Notes"}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div>
                    <Label htmlFor="notes" className="text-sm font-medium">
                      {language === "ar" ? "ملاحظات أو متطلبات خاصة" : "Notes or Special Requirements"}
                    </Label>
                    <Textarea
                      id="notes"
                      value={formData.notes}
                      onChange={(e) => handleInputChange("notes", e.target.value)}
                      placeholder={
                        language === "ar"
                          ? "تجنب كتابة لمن يهمه الأمر لأن هذه الوثيقة توجيهية والجهة المختصة ستقوم بتحديد الطلب"
                          : 'Avoid writing "To Whom It May Concern" as this document is directive and the competent authority will determine the request'
                      }
                      rows={3}
                      className="resize-none"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Important Notice */}
              <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
                  <div className="space-y-2">
                    <h3 className="font-semibold text-warning">
                      {language === "ar" ? "ملاحظة هامة" : "Important Notice"}
                    </h3>
                    <p className="text-sm text-foreground">
                      {language === "ar"
                        ? "سيتم دفع القيمة المذكورة لصاحب الحساب فقط ولا يمكن دفعها لأشخاص آخرين"
                        : "The mentioned value will be paid to the account holder only and cannot be paid to other people"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex justify-end">
                <Button type="submit" size="lg" disabled={isSubmitting} className="min-w-48">
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      {language === "ar" ? "جاري المعالجة..." : "Processing..."}
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4" />
                      {language === "ar" ? "متابعة للدفع" : "Continue to Payment"}
                    </div>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
