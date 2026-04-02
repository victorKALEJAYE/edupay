// ─── SCHOOL LEVELS & CLASSES ─────────────────────────────────────────────────

export type SchoolLevel = "primary" | "secondary";

export type PrimaryClass =
  | "Primary 1" | "Primary 2" | "Primary 3"
  | "Primary 4" | "Primary 5" | "Primary 6";

export type SecondaryClass =
  | "JSS1" | "JSS2" | "JSS3"
  | "SS1"  | "SS2"  | "SS3";

export type StudentClass = PrimaryClass | SecondaryClass;

// ─── STATUS TYPES ─────────────────────────────────────────────────────────────

export type PaymentStatus    = "paid" | "unpaid" | "partial";
export type InvoiceStatus    = "issued" | "overdue" | "paid";
export type TransactionStatus = "successful" | "pending" | "failed";
export type PaymentMethod    = "bank_transfer" | "card" | "cash" | "pos" | "ussd";
export type UserRole         = "parent" | "student" | "admin";

// ─── SCHOOL ───────────────────────────────────────────────────────────────────

export interface School {
  id: string;           // e.g. "SCH-NG-0001"
  name: string;
  state: string;
  type: "Primary only" | "Secondary only" | "Primary & Secondary";
  address: string;
  email: string;
  phone: string;
  logoUrl?: string;
  studentCount: number;
  createdAt: string;
}

// ─── STUDENT ──────────────────────────────────────────────────────────────────

export interface Student {
  id: string;
  studentId: string;    // e.g. "SCH/2024/001" — issued by school
  schoolId: string;     // links to School.id
  firstName: string;
  lastName: string;
  class: StudentClass;
  level: SchoolLevel;
  dob: string;          // ISO date — used for registration verification
  parentId?: string;
  email?: string;
  phone?: string;
  enrolledAt: string;
  avatarInitials: string;
}

// ─── PARENT / USER ────────────────────────────────────────────────────────────

export interface Parent {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  schoolId: string;
  studentIds: string[];
}

export interface AuthUser {
  id: string;
  name: string;
  role: UserRole;
  schoolId?: string;
  schoolName?: string;
  studentIds?: string[];
}

// ─── INVOICE ──────────────────────────────────────────────────────────────────

export interface FeeItem {
  id: string;
  label: string;
  amount: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  schoolId: string;
  studentId: string;
  studentName: string;
  class: StudentClass;
  term: string;
  session: string;
  items: FeeItem[];
  totalAmount: number;
  amountPaid: number;
  balance: number;
  status: InvoiceStatus;
  paymentStatus: PaymentStatus;
  paymentPlanId?: string;
  paymentPlanName?: string;
  issuedDate: string;
  dueDate: string;
}

// ─── PAYMENT ──────────────────────────────────────────────────────────────────

export interface Payment {
  id: string;
  schoolId: string;
  studentId: string;
  invoiceId: string;
  invoiceNumber: string;
  installmentNumber?: number;  // 1, 2, 3 for installment plans
  amount: number;
  date: string;
  method: PaymentMethod;
  reference: string;
  status: TransactionStatus;
  term: string;
  session: string;
}

// ─── PAYMENT PLAN ─────────────────────────────────────────────────────────────

export interface PaymentPlan {
  id: string;
  schoolId: string;
  name: string;
  description: string;
  installments: number;           // number of installments (2, 3, 4…)
  minPercentageForExam: number;   // e.g. 60 = 60% must be paid for exam eligibility
  appliesTo: StudentClass[] | "all";
  allowPartialPayment: boolean;
  createdAt: string;
}

export interface InstallmentSchedule {
  installmentNumber: number;
  amount: number;
  dueDate: string;
  paid: boolean;
  paidDate?: string;
  reference?: string;
}

// ─── ADMIN STATS ──────────────────────────────────────────────────────────────

export interface AdminStats {
  totalStudents: number;
  totalPaid: number;
  totalUnpaid: number;
  totalPartial: number;
  totalRevenue: number;
  totalOutstanding: number;
  primaryCount: number;
  secondaryCount: number;
  installmentCount: number;
}
