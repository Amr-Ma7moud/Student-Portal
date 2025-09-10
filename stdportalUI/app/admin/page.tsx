"use client"

import { Label } from "@/components/ui/label"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageToggle } from "@/components/language-toggle"
import { useLanguage } from "@/components/language-provider"
import {
  GraduationCap,
  Search,
  Download,
  Eye,
  CreditCard,
  User,
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  Users,
  TrendingUp,
  DollarSign,
  Bell,
  BarChart3,
  PieChart,
  Activity,
  Check,
  X,
  MoreHorizontal,
  Send,
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// Mock admin data - in real app this would come from Laravel API
const mockAdminRequests = [
  {
    id: 1,
    date: "2024-11-20",
    orderId: "Reg-Cert-1-150-MID-305030333004499",
    title: "Registration certification",
    titleAr: "شهادة قيد أو إفادة",
    paymentStatus: "paid",
    requestStatus: "pending_review",
    paymentAmount: 150,
    currency: "EGP",
    fullName: "Amr Mahmoud Soliman",
    email: "amr.320230204@ejust.edu.eg",
    studentId: "320230204",
    priority: "normal",
    assignedTo: "Sarah Ahmed",
    estimatedCompletion: "2024-11-25",
  },
  {
    id: 2,
    date: "2024-11-19",
    orderId: "Grad-Cert-2-367-MID-305030333004500",
    title: "Graduation Certificate",
    titleAr: "شهادة تخرج",
    paymentStatus: "paid",
    requestStatus: "in_progress",
    paymentAmount: 367,
    currency: "EGP",
    fullName: "Sara Ahmed Mohamed",
    email: "sara.320230205@ejust.edu.eg",
    studentId: "320230205",
    priority: "high",
    assignedTo: "Mohamed Hassan",
    estimatedCompletion: "2024-11-28",
  },
  {
    id: 3,
    date: "2024-11-18",
    orderId: "Uni-Card-3-250-MID-305030333004501",
    title: "University card replacement",
    titleAr: "بدل فاقد كارت الجامعة",
    paymentStatus: "pending",
    requestStatus: "waiting_payment",
    paymentAmount: 250,
    currency: "EGP",
    fullName: "Mohamed Hassan Ibrahim",
    email: "mohamed.320230206@ejust.edu.eg",
    studentId: "320230206",
    priority: "normal",
    assignedTo: null,
    estimatedCompletion: null,
  },
  {
    id: 4,
    date: "2024-11-17",
    orderId: "Grades-4-350-MID-305030333004502",
    title: "Statement of grades",
    titleAr: "بيان درجات",
    paymentStatus: "paid",
    requestStatus: "completed",
    paymentAmount: 350,
    currency: "EGP",
    fullName: "Fatima Ali Mohamed",
    email: "fatima.320230207@ejust.edu.eg",
    studentId: "320230207",
    priority: "normal",
    assignedTo: "Ahmed Omar",
    estimatedCompletion: "2024-11-20",
  },
]

const stats = {
  totalRequests: 156,
  pendingRequests: 23,
  completedToday: 12,
  totalRevenue: 45670,
  avgProcessingTime: 4.2,
  customerSatisfaction: 94.5,
}

type SortField = "date" | "paymentAmount" | "fullName" | "requestStatus"
type SortDirection = "asc" | "desc"

export default function AdminDashboard() {
  const { language } = useLanguage()
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [priorityFilter, setPriorityFilter] = useState("all")
  const [sortField, setSortField] = useState<SortField>("date")
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc")
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedRequests, setSelectedRequests] = useState<number[]>([])
  const itemsPerPage = 10

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending_review: {
        color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
        label: language === "ar" ? "في انتظار المراجعة" : "Pending Review",
        icon: Clock,
      },
      in_progress: {
        color: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
        label: language === "ar" ? "قيد التنفيذ" : "In Progress",
        icon: Activity,
      },
      waiting_payment: {
        color: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
        label: language === "ar" ? "في انتظار الدفع" : "Waiting Payment",
        icon: CreditCard,
      },
      completed: {
        color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
        label: language === "ar" ? "مكتمل" : "Completed",
        icon: CheckCircle,
      },
      rejected: {
        color: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
        label: language === "ar" ? "مرفوض" : "Rejected",
        icon: XCircle,
      },
    }

    const config = statusConfig[status as keyof typeof statusConfig]
    const Icon = config.icon
    return (
      <Badge className={`${config.color} flex items-center gap-1`}>
        <Icon className="w-3 h-3" />
        {config.label}
      </Badge>
    )
  }

  const getPriorityBadge = (priority: string) => {
    const priorityConfig = {
      low: { color: "bg-gray-100 text-gray-800", label: language === "ar" ? "منخفض" : "Low" },
      normal: { color: "bg-blue-100 text-blue-800", label: language === "ar" ? "عادي" : "Normal" },
      high: { color: "bg-red-100 text-red-800", label: language === "ar" ? "عالي" : "High" },
      urgent: { color: "bg-red-200 text-red-900", label: language === "ar" ? "عاجل" : "Urgent" },
    }

    const config = priorityConfig[priority as keyof typeof priorityConfig]
    return <Badge className={config.color}>{config.label}</Badge>
  }

  const handleBulkAction = (action: string) => {
    console.log("[v0] Bulk action:", action, "on requests:", selectedRequests)
    // Here you would send bulk action to Laravel backend
  }

  const handleRequestAction = (requestId: number, action: string) => {
    console.log("[v0] Request action:", action, "on request:", requestId)
    // Here you would send action to Laravel backend
  }

  const filteredRequests = useMemo(() => {
    return mockAdminRequests.filter((request) => {
      const matchesSearch =
        request.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        request.studentId.includes(searchTerm) ||
        request.orderId.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesStatus = statusFilter === "all" || request.requestStatus === statusFilter
      const matchesPriority = priorityFilter === "all" || request.priority === priorityFilter

      return matchesSearch && matchesStatus && matchesPriority
    })
  }, [searchTerm, statusFilter, priorityFilter])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="font-bold text-lg text-primary">E-JUST</h1>
                  <p className="text-xs text-muted-foreground">Admin Portal</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm">
                <Bell className="w-4 h-4" />
              </Button>
              <ThemeToggle />
              <LanguageToggle />
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">{language === "ar" ? "نظرة عامة" : "Overview"}</TabsTrigger>
            <TabsTrigger value="requests">{language === "ar" ? "إدارة الطلبات" : "Request Management"}</TabsTrigger>
            <TabsTrigger value="analytics">{language === "ar" ? "التحليلات" : "Analytics"}</TabsTrigger>
            <TabsTrigger value="settings">{language === "ar" ? "الإعدادات" : "Settings"}</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">{language === "ar" ? "لوحة تحكم المدير" : "Admin Dashboard"}</h2>
              <p className="text-muted-foreground">
                {language === "ar" ? "نظرة عامة على نشاط النظام والطلبات" : "Overview of system activity and requests"}
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {language === "ar" ? "إجمالي الطلبات" : "Total Requests"}
                  </CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalRequests}</div>
                  <p className="text-xs text-muted-foreground">
                    +12% {language === "ar" ? "من الشهر الماضي" : "from last month"}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {language === "ar" ? "طلبات معلقة" : "Pending Requests"}
                  </CardTitle>
                  <Clock className="h-4 w-4 text-yellow-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-yellow-600">{stats.pendingRequests}</div>
                  <p className="text-xs text-muted-foreground">
                    {language === "ar" ? "تحتاج مراجعة" : "Require review"}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {language === "ar" ? "مكتمل اليوم" : "Completed Today"}
                  </CardTitle>
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">{stats.completedToday}</div>
                  <p className="text-xs text-muted-foreground">+8% {language === "ar" ? "من أمس" : "from yesterday"}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {language === "ar" ? "إجمالي الإيرادات" : "Total Revenue"}
                  </CardTitle>
                  <DollarSign className="h-4 w-4 text-green-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalRevenue.toLocaleString()} EGP</div>
                  <p className="text-xs text-muted-foreground">
                    +15% {language === "ar" ? "من الشهر الماضي" : "from last month"}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {language === "ar" ? "متوسط وقت المعالجة" : "Avg Processing Time"}
                  </CardTitle>
                  <TrendingUp className="h-4 w-4 text-blue-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {stats.avgProcessingTime} {language === "ar" ? "أيام" : "days"}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    -0.5 {language === "ar" ? "من الأسبوع الماضي" : "from last week"}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {language === "ar" ? "رضا العملاء" : "Customer Satisfaction"}
                  </CardTitle>
                  <Users className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.customerSatisfaction}%</div>
                  <p className="text-xs text-muted-foreground">
                    +2% {language === "ar" ? "من الشهر الماضي" : "from last month"}
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>{language === "ar" ? "النشاط الأخير" : "Recent Activity"}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockAdminRequests.slice(0, 5).map((request) => (
                    <div key={request.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <div>
                          <p className="font-medium">{request.fullName}</p>
                          <p className="text-sm text-muted-foreground">
                            {language === "ar" ? request.titleAr : request.title}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        {getStatusBadge(request.requestStatus)}
                        <p className="text-xs text-muted-foreground mt-1">{request.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Request Management Tab */}
          <TabsContent value="requests" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">{language === "ar" ? "إدارة الطلبات" : "Request Management"}</h2>
                <p className="text-muted-foreground">
                  {language === "ar" ? "إدارة ومتابعة طلبات الطلاب" : "Manage and track student requests"}
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => handleBulkAction("export")}>
                  <Download className="w-4 h-4 mr-2" />
                  {language === "ar" ? "تصدير" : "Export"}
                </Button>
                {selectedRequests.length > 0 && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button>
                        {language === "ar" ? "إجراءات مجمعة" : "Bulk Actions"} ({selectedRequests.length})
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem onClick={() => handleBulkAction("approve")}>
                        <Check className="w-4 h-4 mr-2" />
                        {language === "ar" ? "موافقة" : "Approve"}
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleBulkAction("reject")}>
                        <X className="w-4 h-4 mr-2" />
                        {language === "ar" ? "رفض" : "Reject"}
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleBulkAction("assign")}>
                        <User className="w-4 h-4 mr-2" />
                        {language === "ar" ? "تعيين" : "Assign"}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </div>
            </div>

            {/* Filters */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input
                        placeholder={
                          language === "ar"
                            ? "البحث بالاسم، رقم الطالب، أو رقم الطلب..."
                            : "Search by name, student ID, or order ID..."
                        }
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-full md:w-48">
                      <SelectValue placeholder={language === "ar" ? "حالة الطلب" : "Request Status"} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{language === "ar" ? "جميع الحالات" : "All Status"}</SelectItem>
                      <SelectItem value="pending_review">
                        {language === "ar" ? "في انتظار المراجعة" : "Pending Review"}
                      </SelectItem>
                      <SelectItem value="in_progress">{language === "ar" ? "قيد التنفيذ" : "In Progress"}</SelectItem>
                      <SelectItem value="waiting_payment">
                        {language === "ar" ? "في انتظار الدفع" : "Waiting Payment"}
                      </SelectItem>
                      <SelectItem value="completed">{language === "ar" ? "مكتمل" : "Completed"}</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                    <SelectTrigger className="w-full md:w-48">
                      <SelectValue placeholder={language === "ar" ? "الأولوية" : "Priority"} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{language === "ar" ? "جميع الأولويات" : "All Priorities"}</SelectItem>
                      <SelectItem value="low">{language === "ar" ? "منخفض" : "Low"}</SelectItem>
                      <SelectItem value="normal">{language === "ar" ? "عادي" : "Normal"}</SelectItem>
                      <SelectItem value="high">{language === "ar" ? "عالي" : "High"}</SelectItem>
                      <SelectItem value="urgent">{language === "ar" ? "عاجل" : "Urgent"}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Requests Table */}
            <Card>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-12">
                          <input
                            type="checkbox"
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedRequests(filteredRequests.map((r) => r.id))
                              } else {
                                setSelectedRequests([])
                              }
                            }}
                          />
                        </TableHead>
                        <TableHead>{language === "ar" ? "الطالب" : "Student"}</TableHead>
                        <TableHead>{language === "ar" ? "الخدمة" : "Service"}</TableHead>
                        <TableHead>{language === "ar" ? "الحالة" : "Status"}</TableHead>
                        <TableHead>{language === "ar" ? "الأولوية" : "Priority"}</TableHead>
                        <TableHead>{language === "ar" ? "المبلغ" : "Amount"}</TableHead>
                        <TableHead>{language === "ar" ? "المسؤول" : "Assigned To"}</TableHead>
                        <TableHead>{language === "ar" ? "الإجراءات" : "Actions"}</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredRequests.map((request) => (
                        <TableRow key={request.id}>
                          <TableCell>
                            <input
                              type="checkbox"
                              checked={selectedRequests.includes(request.id)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedRequests([...selectedRequests, request.id])
                                } else {
                                  setSelectedRequests(selectedRequests.filter((id) => id !== request.id))
                                }
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <div>
                              <p className="font-medium">{request.fullName}</p>
                              <p className="text-sm text-muted-foreground">{request.studentId}</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="max-w-48">
                              <p className="truncate">{language === "ar" ? request.titleAr : request.title}</p>
                              <p className="text-xs text-muted-foreground font-mono">{request.orderId}</p>
                            </div>
                          </TableCell>
                          <TableCell>{getStatusBadge(request.requestStatus)}</TableCell>
                          <TableCell>{getPriorityBadge(request.priority)}</TableCell>
                          <TableCell className="font-semibold">
                            {request.paymentAmount} {request.currency}
                          </TableCell>
                          <TableCell>
                            {request.assignedTo ? (
                              <Badge variant="outline">{request.assignedTo}</Badge>
                            ) : (
                              <span className="text-muted-foreground text-sm">
                                {language === "ar" ? "غير مُعيَّن" : "Unassigned"}
                              </span>
                            )}
                          </TableCell>
                          <TableCell>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreHorizontal className="w-4 h-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent>
                                <DropdownMenuItem onClick={() => handleRequestAction(request.id, "view")}>
                                  <Eye className="w-4 h-4 mr-2" />
                                  {language === "ar" ? "عرض" : "View"}
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleRequestAction(request.id, "approve")}>
                                  <Check className="w-4 h-4 mr-2" />
                                  {language === "ar" ? "موافقة" : "Approve"}
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleRequestAction(request.id, "reject")}>
                                  <X className="w-4 h-4 mr-2" />
                                  {language === "ar" ? "رفض" : "Reject"}
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleRequestAction(request.id, "contact")}>
                                  <Send className="w-4 h-4 mr-2" />
                                  {language === "ar" ? "اتصال" : "Contact"}
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">
                {language === "ar" ? "التحليلات والتقارير" : "Analytics & Reports"}
              </h2>
              <p className="text-muted-foreground">
                {language === "ar" ? "تحليل أداء النظام والإحصائيات" : "System performance analysis and statistics"}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5" />
                    {language === "ar" ? "الطلبات الشهرية" : "Monthly Requests"}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-muted-foreground">
                    {language === "ar" ? "مخطط الطلبات الشهرية" : "Monthly Requests Chart"}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="w-5 h-5" />
                    {language === "ar" ? "توزيع الخدمات" : "Service Distribution"}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-muted-foreground">
                    {language === "ar" ? "مخطط توزيع الخدمات" : "Service Distribution Chart"}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">{language === "ar" ? "إعدادات النظام" : "System Settings"}</h2>
              <p className="text-muted-foreground">
                {language === "ar" ? "إدارة إعدادات النظام والمستخدمين" : "Manage system settings and users"}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>{language === "ar" ? "إعدادات عامة" : "General Settings"}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>{language === "ar" ? "اسم النظام" : "System Name"}</Label>
                    <Input defaultValue="E-JUST Student Affairs Portal" />
                  </div>
                  <div>
                    <Label>{language === "ar" ? "البريد الإلكتروني للدعم" : "Support Email"}</Label>
                    <Input defaultValue="support@ejust.edu.eg" />
                  </div>
                  <Button>{language === "ar" ? "حفظ التغييرات" : "Save Changes"}</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>{language === "ar" ? "إدارة المستخدمين" : "User Management"}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Button className="w-full">
                      <User className="w-4 h-4 mr-2" />
                      {language === "ar" ? "إضافة مستخدم جديد" : "Add New User"}
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent">
                      <Users className="w-4 h-4 mr-2" />
                      {language === "ar" ? "إدارة الأدوار" : "Manage Roles"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
