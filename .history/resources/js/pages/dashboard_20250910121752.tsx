"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageToggle } from "@/components/language-toggle"
import { useLanguage } from "@/components/language-provider"
// import Link from "next/link"
import {
  GraduationCap,
  Search,
  Filter,
  Download,
  Eye,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Calendar,
  CreditCard,
  User,
  Mail,
  Hash,
  FileText,
} from "lucide-react"

// Mock data - in real app this would come from Laravel API
const mockRequests = [
  {
    id: 1,
    date: "2024-11-20",
    orderId: "Reg-Cert-1-150-MID-305030333004499-USD-320230204-RAND-9060429",
    title: "Registration certification or statement stamped with seal of eagle",
    titleAr: "شهادة قيد أو إفادة مختوم بختم النسر",
    paymentStatus: "paid",
    paymentAmount: 150,
    currency: "EGP",
    fullName: "Amr Mahmoud Soliman Mahmoud",
    email: "amr.320230204@ejust.edu.eg",
    nationalId: "305030333004499",
    studentId: "320230204",
    actionBy: "It will take 3-5 working Days, waiting an email from SA",
  },
  {
    id: 2,
    date: "2024-11-19",
    orderId: "Grad-Cert-2-367-MID-305030333004500-USD-320230205-RAND-9060430",
    title: "Graduation Certificate",
    titleAr: "شهادة تخرج",
    paymentStatus: "processing",
    paymentAmount: 367,
    currency: "EGP",
    fullName: "Sara Ahmed Mohamed Ali",
    email: "sara.320230205@ejust.edu.eg",
    nationalId: "305030333004500",
    studentId: "320230205",
    actionBy: "Under review by academic office",
  },
  {
    id: 3,
    date: "2024-11-18",
    orderId: "Uni-Card-3-250-MID-305030333004501-USD-320230206-RAND-9060431",
    title: "Replacement of a lost university card",
    titleAr: "بدل فاقد كارت الجامعة",
    paymentStatus: "pending",
    paymentAmount: 250,
    currency: "EGP",
    fullName: "Mohamed Hassan Ibrahim",
    email: "mohamed.320230206@ejust.edu.eg",
    nationalId: "305030333004501",
    studentId: "320230206",
    actionBy: "Waiting for payment confirmation",
  },
  {
    id: 4,
    date: "2024-11-17",
    orderId: "Grades-4-350-MID-305030333004502-USD-320230207-RAND-9060432",
    title: "Statement of grades with Eagle stamped",
    titleAr: "بيان درجات مختوم بختم النسر",
    paymentStatus: "paid",
    paymentAmount: 350,
    currency: "EGP",
    fullName: "Fatima Ali Mohamed",
    email: "fatima.320230207@ejust.edu.eg",
    nationalId: "305030333004502",
    studentId: "320230207",
    actionBy: "Ready for collection",
  },
  {
    id: 5,
    date: "2024-11-16",
    orderId: "MOFA-5-100-MID-305030333004503-USD-320230208-RAND-9060433",
    title: "Signature and stamp for MOFA certification",
    titleAr: "توقيع وختم لتوثيق الخارجية",
    paymentStatus: "paid",
    paymentAmount: 100,
    currency: "EGP",
    fullName: "Ahmed Omar Youssef",
    email: "ahmed.320230208@ejust.edu.eg",
    nationalId: "305030333004503",
    studentId: "320230208",
    actionBy: "Completed - Document sent via email",
  },
]

type SortField = "date" | "paymentAmount" | "fullName" | "paymentStatus"
type SortDirection = "asc" | "desc"

export default function DashboardPage() {
  const { language, translations } = useLanguage()
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [sortField, setSortField] = useState<SortField>("date")
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 5

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      paid: {
        variant: "default" as const,
        color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
        label: language === "ar" ? "مدفوع" : "Paid",
      },
      pending: {
        variant: "secondary" as const,
        color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
        label: language === "ar" ? "في الانتظار" : "Pending",
      },
      processing: {
        variant: "outline" as const,
        color: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
        label: language === "ar" ? "قيد المعالجة" : "Processing",
      },
    }

    const config = statusConfig[status as keyof typeof statusConfig]
    return <Badge className={config.color}>{config.label}</Badge>
  }

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  const getSortIcon = (field: SortField) => {
    if (sortField !== field) return <ArrowUpDown className="w-4 h-4" />
    return sortDirection === "asc" ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />
  }

  const filteredAndSortedRequests = useMemo(() => {
    const filtered = mockRequests.filter((request) => {
      const matchesSearch =
        language === "ar"
          ? request.titleAr.toLowerCase().includes(searchTerm.toLowerCase()) ||
            request.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            request.studentId.includes(searchTerm)
          : request.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            request.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            request.studentId.includes(searchTerm)

      const matchesStatus = statusFilter === "all" || request.paymentStatus === statusFilter

      return matchesSearch && matchesStatus
    })

    // Sort
    filtered.sort((a, b) => {
      let aValue: any = a[sortField]
      let bValue: any = b[sortField]

      if (sortField === "date") {
        aValue = new Date(aValue).getTime()
        bValue = new Date(bValue).getTime()
      }

      if (sortDirection === "asc") {
        return aValue > bValue ? 1 : -1
      } else {
        return aValue < bValue ? 1 : -1
      }
    })

    return filtered
  }, [searchTerm, statusFilter, sortField, sortDirection, language])

  const totalPages = Math.ceil(filteredAndSortedRequests.length / itemsPerPage)
  const paginatedRequests = filteredAndSortedRequests.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  )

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
                  <p className="text-xs text-muted-foreground">Student Dashboard</p>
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
          <h1 className="text-3xl font-bold text-foreground mb-2">{language === "ar" ? "لوحة التحكم" : "Dashboard"}</h1>
          <p className="text-muted-foreground">
            {language === "ar" ? "تتبع طلباتك وحالة الخدمات" : "Track your requests and service status"}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {language === "ar" ? "إجمالي الطلبات" : "Total Requests"}
              </CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockRequests.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{language === "ar" ? "مدفوع" : "Paid"}</CardTitle>
              <CreditCard className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {mockRequests.filter((r) => r.paymentStatus === "paid").length}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{language === "ar" ? "قيد المعالجة" : "Processing"}</CardTitle>
              <Calendar className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                {mockRequests.filter((r) => r.paymentStatus === "processing").length}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{language === "ar" ? "في الانتظار" : "Pending"}</CardTitle>
              <Hash className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">
                {mockRequests.filter((r) => r.paymentStatus === "pending").length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="w-5 h-5" />
              {language === "ar" ? "البحث والتصفية" : "Search & Filter"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder={
                      language === "ar"
                        ? "البحث بالاسم، رقم الطالب، أو الخدمة..."
                        : "Search by name, student ID, or service..."
                    }
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder={language === "ar" ? "حالة الدفع" : "Payment Status"} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{language === "ar" ? "جميع الحالات" : "All Status"}</SelectItem>
                  <SelectItem value="paid">{language === "ar" ? "مدفوع" : "Paid"}</SelectItem>
                  <SelectItem value="processing">{language === "ar" ? "قيد المعالجة" : "Processing"}</SelectItem>
                  <SelectItem value="pending">{language === "ar" ? "في الانتظار" : "Pending"}</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                <Download className="w-4 h-4" />
                {language === "ar" ? "تصدير" : "Export"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Data Table */}
        <Card>
          <CardHeader>
            <CardTitle>{language === "ar" ? "طلباتك" : "Your Requests"}</CardTitle>
            <CardDescription>
              {language === "ar"
                ? `عرض ${paginatedRequests.length} من ${filteredAndSortedRequests.length} طلب`
                : `Showing ${paginatedRequests.length} of ${filteredAndSortedRequests.length} requests`}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="cursor-pointer hover:bg-muted/50" onClick={() => handleSort("date")}>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {language === "ar" ? "التاريخ" : "Date"}
                        {getSortIcon("date")}
                      </div>
                    </TableHead>
                    <TableHead>{language === "ar" ? "رقم الطلب" : "Order ID"}</TableHead>
                    <TableHead>{language === "ar" ? "الخدمة" : "Service"}</TableHead>
                    <TableHead className="cursor-pointer hover:bg-muted/50" onClick={() => handleSort("paymentStatus")}>
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4" />
                        {language === "ar" ? "حالة الدفع" : "Payment Status"}
                        {getSortIcon("paymentStatus")}
                      </div>
                    </TableHead>
                    <TableHead className="cursor-pointer hover:bg-muted/50" onClick={() => handleSort("paymentAmount")}>
                      <div className="flex items-center gap-2">
                        {language === "ar" ? "المبلغ" : "Amount"}
                        {getSortIcon("paymentAmount")}
                      </div>
                    </TableHead>
                    <TableHead className="cursor-pointer hover:bg-muted/50" onClick={() => handleSort("fullName")}>
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        {language === "ar" ? "الاسم" : "Name"}
                        {getSortIcon("fullName")}
                      </div>
                    </TableHead>
                    <TableHead>{language === "ar" ? "الإجراءات" : "Actions"}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedRequests.map((request) => (
                    <TableRow key={request.id} className="hover:bg-muted/50">
                      <TableCell className="font-medium">
                        {new Date(request.date).toLocaleDateString(language === "ar" ? "ar-EG" : "en-US")}
                      </TableCell>
                      <TableCell className="font-mono text-xs max-w-32 truncate">{request.orderId}</TableCell>
                      <TableCell className="max-w-48">
                        <div className="truncate">{language === "ar" ? request.titleAr : request.title}</div>
                      </TableCell>
                      <TableCell>{getStatusBadge(request.paymentStatus)}</TableCell>
                      <TableCell className="font-semibold">
                        {request.paymentAmount} {request.currency}
                      </TableCell>
                      <TableCell>{request.fullName}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between mt-6">
                <div className="text-sm text-muted-foreground">
                  {language === "ar"
                    ? `الصفحة ${currentPage} من ${totalPages}`
                    : `Page ${currentPage} of ${totalPages}`}
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                  >
                    <ChevronLeft className="w-4 h-4" />
                    {language === "ar" ? "السابق" : "Previous"}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                  >
                    {language === "ar" ? "التالي" : "Next"}
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>{language === "ar" ? "إجراءات سريعة" : "Quick Actions"}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-4">
                <Link href="/services">
                  <Button className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    {language === "ar" ? "طلب خدمة جديدة" : "Request New Service"}
                  </Button>
                </Link>
                <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                  <Download className="w-4 h-4" />
                  {language === "ar" ? "تحميل التقرير" : "Download Report"}
                </Button>
                <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                  <Mail className="w-4 h-4" />
                  {language === "ar" ? "اتصل بالدعم" : "Contact Support"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
