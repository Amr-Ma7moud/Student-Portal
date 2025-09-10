"use client"

import { Link } from "@inertiajs/react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageToggle } from "@/components/language-toggle"
import { useLanguage } from "@/components/language-provider"
import {
  GraduationCap,
  FileText,
  CreditCard,
  Shield,
  Award,
  UserCheck,
  Phone,
  Mail,
  Clock,
  ArrowRight,
} from "lucide-react"

export default function StudentAffairsPortal() {
  const { t, isRTL } = useLanguage()

  const services = [
    {
      title: t("appealsAndFees"),
      description: t("appealsDescription"),
      icon: FileText,
      color: "bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400",
      features: [t("registrationCertification"), t("statementStamped"), t("feeManagement")],
      href: "/services/appeals-fees",
    },
    {
      title: t("academicRecords"),
      description: t("academicDescription"),
      icon: GraduationCap,
      color: "bg-green-50 text-green-600 dark:bg-green-950 dark:text-green-400",
      features: [t("gradeStatements"), t("eagleStamped"), t("academicTranscripts")],
      href: "/services/academic-records",
    },
    {
      title: t("documentServices"),
      description: t("documentDescription"),
      icon: Award,
      color: "bg-purple-50 text-purple-600 dark:bg-purple-950 dark:text-purple-400",
      features: [t("trueCopy"), t("officialSeals"), t("documentVerification")],
      href: "/services/document-services",
    },
    {
      title: t("cardReplacement"),
      description: t("cardDescription"),
      icon: CreditCard,
      color: "bg-orange-50 text-orange-600 dark:bg-orange-950 dark:text-orange-400",
      features: [t("universityIdCards"), t("healthInsuranceCards"), t("quickProcessing")],
      href: "/services/card-replacement",
    },
    {
      title: t("graduationServices"),
      description: t("graduationDescription"),
      icon: UserCheck,
      color: "bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400",
      features: [t("graduationCertificates"), t("officialVerification"), t("digitalCopies")],
      href: "/services/graduation-services",
    },
    {
      title: t("supportCenter"),
      description: t("supportDescription"),
      icon: Shield,
      color: "bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-400",
      features: [t("support24_7"), t("expertAssistance"), t("quickResolution")],
      href: "/services/support-center",
    },
  ]

  const steps = [
    { number: "01", title: t("step1Title"), description: t("step1Description") },
    { number: "02", title: t("step2Title"), description: t("step2Description") },
    { number: "03", title: t("step3Title"), description: t("step3Description") },
    { number: "04", title: t("step4Title"), description: t("step4Description") },
    { number: "05", title: t("step5Title"), description: t("step5Description") },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className={`flex items-center space-x-4 ${isRTL ? "space-x-reverse" : ""}`}>
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">{t("universityName")}</h1>
                <p className="text-sm text-muted-foreground">{t("portalName")}</p>
              </div>
            </div>
            <div className={`flex items-center space-x-3 ${isRTL ? "space-x-reverse" : ""}`}>
              <LanguageToggle />
              <ThemeToggle />
              <Link href="/login">
                <Button variant="outline" size="sm">
                  {t("login")}
                </Button>
              </Link>
              <Link href="/register">
                <Button size="sm">{t("register")}</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative flex items-center justify-center bg-gradient-to-br
                          from-background via-muted/20 to-primary/5 overflow-hidden h-screen">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-accent/10"></div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-accent/10 rounded-full blur-2xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-secondary/10 rounded-full blur-lg animate-pulse delay-500"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center">            
            {/* Main Heading */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-8 leading-tight">
              <span className="bg-gradient-to-r from-primary via-blue-600 to-accent bg-clip-text text-transparent">
                {t("welcomeTitle")}
              </span>
            </h1>
            
            {/* Description */}
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
              {t("welcomeDescription")}
            </p>
            
            {/* CTA Buttons */}
            <div className={`flex flex-col sm:flex-row gap-6 justify-center items-center ${isRTL ? "sm:flex-row-reverse" : ""}`}>
              <Link href="/register">
                <Button 
                  size="lg" 
                  className="text-lg px-10 py-6 h-auto bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  {t("getStarted")}
                  <ArrowRight className={`w-6 h-6 ${isRTL ? "mr-3 rotate-180" : "ml-3"}`} />
                </Button>
              </Link>
              <Link href="/login">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="text-lg px-10 py-6 h-auto bg-white/80 backdrop-blur-sm border-2 border-primary/20 hover:bg-primary/5 hover:border-primary/40 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  {t("loginWithSIS")}
                </Button>
              </Link>
            </div>
            
            {/* Stats or Features Preview */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto pb-40 ">
              <div className="text-center group">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <GraduationCap className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Academic Services</h3>
                <p className="text-sm text-muted-foreground">Complete academic support</p>
              </div>
              <div className="text-center group">
                <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 transition-colors">
                  <FileText className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Document Management</h3>
                <p className="text-sm text-muted-foreground">Easy document requests</p>
              </div>
              <div className="text-center group">
                <div className="w-16 h-16 bg-green-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-green-500/20 transition-colors">
                  <Shield className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">24/7 Support</h3>
                <p className="text-sm text-muted-foreground">Always here to help</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary/30 rounded-full flex justify-center">
            <div
              className="w-1 h-3 bg-primary/60 rounded-full mt-2 shadow-md"
              style={{
                position: "absolute",
                left: "50%",
                transform: "translateX(-50%)",
                animation: "realisticMoveUpDown 1.4s cubic-bezier(0.68, -0.55, 0.27, 1.55) infinite"
              }}
            ></div>
            <div
              className="absolute left-1/2 -translate-x-1/2 bottom-0 w-4 h-1 rounded-full bg-primary/10 blur-sm"
              style={{
                animation: "shadowScale 1.4s cubic-bezier(0.68, -0.55, 0.27, 1.55) infinite"
              }}
            ></div>
            <style>
              {`
                @keyframes realisticMoveUpDown {
                  0% {
                    transform: translateX(-50%) translateY(0);
                  }
                  10% {
                    transform: translateX(-50%) translateY(2px);
                  }
                  30% {
                    transform: translateX(-50%) translateY(18px) scaleY(0.85) scaleX(1.1);
                  }
                  50% {
                    transform: translateX(-50%) translateY(24px) scaleY(0.8) scaleX(1.15);
                  }
                  70% {
                    transform: translateX(-50%) translateY(18px) scaleY(0.85) scaleX(1.1);
                  }
                  90% {
                    transform: translateX(-50%) translateY(2px);
                  }
                  100% {
                    transform: translateX(-50%) translateY(0);
                  }
                }
                @keyframes shadowScale {
                  0%,
                  100% {
                    transform: scaleX(1) scaleY(1) translateX(-50%);
                    opacity: 0.5;
                  }
                  50% {
                    transform: scaleX(1.4) scaleY(0.7) translateX(-50%);
                    opacity: 0.15;
                  }
                }
              `}
            </style>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-foreground mb-4">{t("availableServices")}</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">{t("servicesDescription")}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {services.map((service, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-border/50">
                <CardHeader className="pb-4">
                  <div className={`w-12 h-12 rounded-lg ${service.color} flex items-center justify-center mb-4`}>
                    <service.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">{service.title}</CardTitle>
                  <CardDescription className="text-muted-foreground">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-4">
                    {service.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className={`flex items-center text-sm text-muted-foreground ${isRTL ? "flex-row-reverse" : ""}`}
                      >
                        <div className={`w-1.5 h-1.5 bg-accent rounded-full ${isRTL ? "ml-3" : "mr-3"}`} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href={service.href}>
                    <Button
                      variant="outline"
                      className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors bg-transparent"
                    >
                      {t("accessService")}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-foreground mb-4">{t("howItWorks")}</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">{t("howItWorksDescription")}</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              {steps.map((step, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                    {step.number}
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">{step.title}</h4>
                  <p className="text-sm text-muted-foreground text-pretty">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Support */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl text-foreground">{t("needHelp")}</CardTitle>
                <CardDescription>{t("supportTeamDescription")}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                  <div className="flex flex-col items-center">
                    <Mail className="w-8 h-8 text-primary mb-3" />
                    <h4 className="font-semibold text-foreground mb-1">{t("emailSupport")}</h4>
                    <p className="text-sm text-muted-foreground">web-support@ejust.edu.eg</p>
                  </div>
                  <div className="flex flex-col items-center">
                    <Phone className="w-8 h-8 text-primary mb-3" />
                    <h4 className="font-semibold text-foreground mb-1">{t("phoneSupport")}</h4>
                    <p className="text-sm text-muted-foreground">{t("availableDuringOfficeHours")}</p>
                  </div>
                  <div className="flex flex-col items-center">
                    <Clock className="w-8 h-8 text-primary mb-3" />
                    <h4 className="font-semibold text-foreground mb-1">{t("officeHours")}</h4>
                    <p className="text-sm text-muted-foreground">{t("officeHoursTime")}</p>
                  </div>
                </div>
                <div className="text-center mt-8">
                  <Button size="lg">{t("contactSupport")}</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-8">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className={`flex items-center justify-center space-x-2 mb-4 ${isRTL ? "space-x-reverse" : ""}`}>
              <GraduationCap className="w-6 h-6" />
              <span className="text-lg font-semibold">{t("universityFullName")}</span>
            </div>
            <p className="text-primary-foreground/80 text-sm">{t("copyright")}</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
