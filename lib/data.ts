import type {
  School, Student, Parent, Invoice, Payment,
  PaymentPlan, InstallmentSchedule, AdminStats,
} from "@/types";

// ─── SCHOOLS ──────────────────────────────────────────────────────────────────

export const schools: School[] = [
  { id: "SCH-NG-0001", name: "Greenfield Academy",      state: "Lagos",      type: "Primary & Secondary", address: "12 Lekki Phase 1, Lagos",          email: "info@greenfield.ng",   phone: "08011111111", studentCount: 248, createdAt: "2023-09-01" },
  { id: "SCH-NG-0042", name: "Heritage High School",    state: "Abuja",      type: "Secondary only",      address: "Plot 44 Wuse 2, Abuja",            email: "info@heritage.ng",     phone: "08022222222", studentCount: 312, createdAt: "2022-09-01" },
  { id: "SCH-NG-0089", name: "Sunrise Montessori",      state: "Rivers",     type: "Primary only",        address: "27 GRA Phase 2, Port Harcourt",    email: "info@sunrise.ng",      phone: "08033333333", studentCount: 180, createdAt: "2021-09-01" },
  { id: "SCH-NG-0103", name: "Excellence College",      state: "Edo",        type: "Primary & Secondary", address: "15 Sapele Road, Benin City",       email: "info@excellence.ng",   phone: "08044444444", studentCount: 410, createdAt: "2020-09-01" },
  { id: "SCH-NG-0201", name: "Federal Staff School",    state: "Kano",       type: "Secondary only",      address: "Bompai Road, Kano",                email: "info@fedstaff.ng",     phone: "08055555555", studentCount: 275, createdAt: "2021-09-01" },
  { id: "SCH-NG-0344", name: "Noble Minds Academy",     state: "Ogun",       type: "Primary & Secondary", address: "8 Sagamu Road, Ogun State",        email: "info@nobleminds.ng",   phone: "08066666666", studentCount: 198, createdAt: "2022-09-01" },
];

// ─── STUDENTS ─────────────────────────────────────────────────────────────────

export const students: Student[] = [
  { id: "s1",  studentId: "SCH/2024/001", schoolId: "SCH-NG-0001", firstName: "Chidi",    lastName: "Okafor",   class: "JSS2",      level: "secondary", dob: "2011-03-14", parentId: "p1", enrolledAt: "2022-09-01", avatarInitials: "CO" },
  { id: "s2",  studentId: "SCH/2024/002", schoolId: "SCH-NG-0001", firstName: "Amina",    lastName: "Bello",    class: "SS1",       level: "secondary", dob: "2009-07-22", parentId: "p2", enrolledAt: "2021-09-01", avatarInitials: "AB" },
  { id: "s3",  studentId: "SCH/2024/003", schoolId: "SCH-NG-0001", firstName: "Tunde",    lastName: "Adeyemi",  class: "Primary 4", level: "primary",   dob: "2014-11-05", parentId: "p3", enrolledAt: "2020-09-01", avatarInitials: "TA" },
  { id: "s4",  studentId: "SCH/2024/004", schoolId: "SCH-NG-0001", firstName: "Ngozi",    lastName: "Eze",      class: "Primary 6", level: "primary",   dob: "2012-05-18", parentId: "p1", enrolledAt: "2018-09-01", avatarInitials: "NE" },
  { id: "s5",  studentId: "SCH/2024/005", schoolId: "SCH-NG-0001", firstName: "Emeka",    lastName: "Nwosu",    class: "JSS3",      level: "secondary", dob: "2010-09-30", parentId: "p4", enrolledAt: "2021-09-01", avatarInitials: "EN" },
  { id: "s6",  studentId: "SCH/2024/006", schoolId: "SCH-NG-0001", firstName: "Fatima",   lastName: "Musa",     class: "SS3",       level: "secondary", dob: "2007-12-01", parentId: "p5", enrolledAt: "2019-09-01", avatarInitials: "FM" },
  { id: "s7",  studentId: "SCH/2024/007", schoolId: "SCH-NG-0001", firstName: "Kelechi",  lastName: "Obi",      class: "Primary 1", level: "primary",   dob: "2017-04-20", parentId: "p6", enrolledAt: "2024-09-01", avatarInitials: "KO" },
  { id: "s8",  studentId: "SCH/2024/008", schoolId: "SCH-NG-0001", firstName: "Blessing", lastName: "Idowu",    class: "JSS1",      level: "secondary", dob: "2013-02-14", parentId: "p7", enrolledAt: "2024-09-01", avatarInitials: "BI" },
  { id: "s9",  studentId: "SCH/2024/009", schoolId: "SCH-NG-0001", firstName: "Adaeze",   lastName: "Nwofor",   class: "SS2",       level: "secondary", dob: "2008-08-08", parentId: "p8", enrolledAt: "2020-09-01", avatarInitials: "AN" },
  { id: "s10", studentId: "SCH/2024/010", schoolId: "SCH-NG-0001", firstName: "Ibrahim",  lastName: "Aliyu",    class: "Primary 3", level: "primary",   dob: "2015-06-25", parentId: "p9", enrolledAt: "2021-09-01", avatarInitials: "IA" },
];

// ─── PARENTS ──────────────────────────────────────────────────────────────────

export const parents: Parent[] = [
  { id: "p1", firstName: "Emmanuel", lastName: "Okafor", email: "parent@school.ng", phone: "08012345678", schoolId: "SCH-NG-0001", studentIds: ["s1", "s4"] },
  { id: "p2", firstName: "Hauwa",    lastName: "Bello",  email: "hauwa@example.com", phone: "08023456789", schoolId: "SCH-NG-0001", studentIds: ["s2"] },
];

// ─── PAYMENT PLANS ────────────────────────────────────────────────────────────

export const paymentPlans: PaymentPlan[] = [
  {
    id: "pp1", schoolId: "SCH-NG-0001",
    name: "Standard — Full Payment",
    description: "Full payment required before or at the start of term. 60% minimum for exam eligibility.",
    installments: 1, minPercentageForExam: 60, appliesTo: "all",
    allowPartialPayment: false, createdAt: "2024-01-15",
  },
  {
    id: "pp2", schoolId: "SCH-NG-0001",
    name: "2-Installment Plan",
    description: "Pay in 2 equal parts. First installment before resumption, second by mid-term.",
    installments: 2, minPercentageForExam: 60, appliesTo: "all",
    allowPartialPayment: true, createdAt: "2024-01-15",
  },
  {
    id: "pp3", schoolId: "SCH-NG-0001",
    name: "3-Installment Plan",
    description: "Pay in 3 parts across the term. 50% required for exam eligibility.",
    installments: 3, minPercentageForExam: 50, appliesTo: ["JSS1","JSS2","JSS3","SS1","SS2","SS3"],
    allowPartialPayment: true, createdAt: "2024-01-15",
  },
];

// ─── INVOICES ─────────────────────────────────────────────────────────────────

export const invoices: Invoice[] = [
  {
    id: "inv1", invoiceNumber: "INV-2425-0001", schoolId: "SCH-NG-0001",
    studentId: "s1", studentName: "Chidi Okafor", class: "JSS2",
    term: "First Term", session: "2024/2025",
    items: [
      { id: "i1", label: "Tuition Fee",      amount: 45000 },
      { id: "i2", label: "Development Levy", amount: 5000  },
      { id: "i3", label: "Examination Fee",  amount: 3000  },
      { id: "i4", label: "Library Fee",      amount: 2000  },
    ],
    totalAmount: 55000, amountPaid: 33000, balance: 22000,
    status: "issued", paymentStatus: "partial",
    paymentPlanId: "pp2", paymentPlanName: "2-Installment Plan",
    issuedDate: "2024-09-05", dueDate: "2024-10-05",
  },
  {
    id: "inv2", invoiceNumber: "INV-2425-0002", schoolId: "SCH-NG-0001",
    studentId: "s4", studentName: "Ngozi Eze", class: "Primary 6",
    term: "First Term", session: "2024/2025",
    items: [
      { id: "i5", label: "Tuition Fee",      amount: 38000 },
      { id: "i6", label: "Development Levy", amount: 4000  },
      { id: "i7", label: "Examination Fee",  amount: 2500  },
    ],
    totalAmount: 44500, amountPaid: 44500, balance: 0,
    status: "paid", paymentStatus: "paid",
    paymentPlanId: "pp1", paymentPlanName: "Standard — Full Payment",
    issuedDate: "2024-09-05", dueDate: "2024-10-05",
  },
  {
    id: "inv3", invoiceNumber: "INV-2425-0003", schoolId: "SCH-NG-0001",
    studentId: "s2", studentName: "Amina Bello", class: "SS1",
    term: "First Term", session: "2024/2025",
    items: [
      { id: "i8",  label: "Tuition Fee",      amount: 52000 },
      { id: "i9",  label: "Development Levy", amount: 5000  },
      { id: "i10", label: "Examination Fee",  amount: 3000  },
      { id: "i11", label: "Lab Fee",          amount: 2000  },
    ],
    totalAmount: 62000, amountPaid: 30000, balance: 32000,
    status: "issued", paymentStatus: "partial",
    paymentPlanId: "pp3", paymentPlanName: "3-Installment Plan",
    issuedDate: "2024-09-05", dueDate: "2024-10-05",
  },
  {
    id: "inv4", invoiceNumber: "INV-2425-0004", schoolId: "SCH-NG-0001",
    studentId: "s5", studentName: "Emeka Nwosu", class: "JSS3",
    term: "First Term", session: "2024/2025",
    items: [
      { id: "i12", label: "Tuition Fee",      amount: 45000 },
      { id: "i13", label: "Development Levy", amount: 5000  },
      { id: "i14", label: "Examination Fee",  amount: 3000  },
      { id: "i15", label: "Library Fee",      amount: 2000  },
    ],
    totalAmount: 55000, amountPaid: 0, balance: 55000,
    status: "overdue", paymentStatus: "unpaid",
    issuedDate: "2024-09-05", dueDate: "2024-10-05",
  },
  {
    id: "inv5", invoiceNumber: "INV-2425-0005", schoolId: "SCH-NG-0001",
    studentId: "s6", studentName: "Fatima Musa", class: "SS3",
    term: "First Term", session: "2024/2025",
    items: [
      { id: "i16", label: "Tuition Fee",      amount: 52000 },
      { id: "i17", label: "Development Levy", amount: 5000  },
      { id: "i18", label: "Examination Fee",  amount: 3000  },
      { id: "i19", label: "Lab Fee",          amount: 2000  },
    ],
    totalAmount: 62000, amountPaid: 62000, balance: 0,
    status: "paid", paymentStatus: "paid",
    paymentPlanId: "pp1", paymentPlanName: "Standard — Full Payment",
    issuedDate: "2024-09-05", dueDate: "2024-09-20",
  },
  {
    id: "inv6", invoiceNumber: "INV-2425-0006", schoolId: "SCH-NG-0001",
    studentId: "s7", studentName: "Kelechi Obi", class: "Primary 1",
    term: "First Term", session: "2024/2025",
    items: [
      { id: "i20", label: "Tuition Fee",      amount: 28000 },
      { id: "i21", label: "Development Levy", amount: 4000  },
      { id: "i22", label: "Books & Materials",amount: 3000  },
    ],
    totalAmount: 35000, amountPaid: 15000, balance: 20000,
    status: "issued", paymentStatus: "partial",
    paymentPlanId: "pp3", paymentPlanName: "3-Installment Plan",
    issuedDate: "2024-09-05", dueDate: "2024-10-05",
  },
];

// ─── PAYMENTS ─────────────────────────────────────────────────────────────────

export const payments: Payment[] = [
  { id: "pay1", schoolId: "SCH-NG-0001", studentId: "s1", invoiceId: "inv1", invoiceNumber: "INV-2425-0001", installmentNumber: 1, amount: 33000, date: "2024-09-12", method: "bank_transfer", reference: "TXN-83920182", status: "successful", term: "First Term",  session: "2024/2025" },
  { id: "pay2", schoolId: "SCH-NG-0001", studentId: "s4", invoiceId: "inv2", invoiceNumber: "INV-2425-0002", amount: 44500,         date: "2024-09-08", method: "card",          reference: "TXN-74920112", status: "successful", term: "First Term",  session: "2024/2025" },
  { id: "pay3", schoolId: "SCH-NG-0001", studentId: "s2", invoiceId: "inv3", invoiceNumber: "INV-2425-0003", installmentNumber: 1, amount: 30000, date: "2024-09-10", method: "bank_transfer", reference: "TXN-65830001", status: "successful", term: "First Term",  session: "2024/2025" },
  { id: "pay4", schoolId: "SCH-NG-0001", studentId: "s6", invoiceId: "inv5", invoiceNumber: "INV-2425-0005", amount: 62000,         date: "2024-09-15", method: "pos",           reference: "TXN-55120099", status: "successful", term: "First Term",  session: "2024/2025" },
  { id: "pay5", schoolId: "SCH-NG-0001", studentId: "s7", invoiceId: "inv6", invoiceNumber: "INV-2425-0006", installmentNumber: 1, amount: 15000, date: "2024-09-06", method: "ussd",          reference: "TXN-44010200", status: "successful", term: "First Term",  session: "2024/2025" },
];

// ─── INSTALLMENT SCHEDULES ────────────────────────────────────────────────────

export const installmentSchedules: Record<string, InstallmentSchedule[]> = {
  inv1: [
    { installmentNumber: 1, amount: 27500, dueDate: "2024-09-15", paid: true,  paidDate: "2024-09-12", reference: "TXN-83920182" },
    { installmentNumber: 2, amount: 27500, dueDate: "2024-10-15", paid: false },
  ],
  inv3: [
    { installmentNumber: 1, amount: 20667, dueDate: "2024-09-15", paid: true,  paidDate: "2024-09-10", reference: "TXN-65830001" },
    { installmentNumber: 2, amount: 20667, dueDate: "2024-10-15", paid: false },
    { installmentNumber: 3, amount: 20666, dueDate: "2024-11-15", paid: false },
  ],
  inv6: [
    { installmentNumber: 1, amount: 11667, dueDate: "2024-09-15", paid: true,  paidDate: "2024-09-06", reference: "TXN-44010200" },
    { installmentNumber: 2, amount: 11667, dueDate: "2024-10-15", paid: false },
    { installmentNumber: 3, amount: 11666, dueDate: "2024-11-15", paid: false },
  ],
};

// ─── ADMIN STATS ──────────────────────────────────────────────────────────────

export const adminStats: AdminStats = {
  totalStudents: 248, totalPaid: 142, totalUnpaid: 61, totalPartial: 45,
  totalRevenue: 8_420_000, totalOutstanding: 3_180_000,
  primaryCount: 104, secondaryCount: 144, installmentCount: 45,
};

// ─── CONSTANTS ────────────────────────────────────────────────────────────────

export const PRIMARY_CLASSES   = ["Primary 1","Primary 2","Primary 3","Primary 4","Primary 5","Primary 6"] as const;
export const SECONDARY_CLASSES = ["JSS1","JSS2","JSS3","SS1","SS2","SS3"] as const;
export const ALL_CLASSES       = [...PRIMARY_CLASSES, ...SECONDARY_CLASSES] as const;

export const TERMS    = ["First Term", "Second Term", "Third Term"] as const;
export const SESSIONS = ["2024/2025", "2025/2026", "2023/2024"] as const;

// ─── HELPERS ──────────────────────────────────────────────────────────────────

export const formatCurrency = (n: number): string =>
  new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", minimumFractionDigits: 0 }).format(n);

export const getPct = (paid: number, total: number): number =>
  total === 0 ? 0 : Math.round((paid / total) * 100);

export const getStudentByStudentId = (studentId: string, schoolId: string) =>
  students.find((s) => s.studentId === studentId && s.schoolId === schoolId);

export const verifyStudent = (studentId: string, dob: string, schoolId: string) => {
  const student = students.find(
    (s) => s.studentId === studentId && s.schoolId === schoolId && s.dob === dob
  );
  return student ?? null;
};

export const getStudentInvoices = (studentId: string) =>
  invoices.filter((i) => i.studentId === studentId);

export const getStudentPayments = (studentId: string) =>
  payments.filter((p) => p.studentId === studentId);

export const getSchoolById = (id: string) =>
  schools.find((s) => s.id === id) ?? null;

export const getInvoicesBySchool = (schoolId: string) =>
  invoices.filter((i) => i.schoolId === schoolId);

export const getStudentsBySchool = (schoolId: string) =>
  students.filter((s) => s.schoolId === schoolId);

export const generateInvoiceNumber = (schoolId: string): string => {
  const session = "2425";
  const rand = Math.floor(Math.random() * 9000) + 1000;
  return `INV-${session}-${rand}`;
};

export const generateSchoolId = (): string => {
  const num = Math.floor(Math.random() * 9000) + 1000;
  return `SCH-NG-${num}`;
};
