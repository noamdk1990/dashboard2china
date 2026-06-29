export interface Loan {
  id: string;
  type: string;
  principal: number;
  balance: number;
  interestType: string;
  rate: number;
  maturity: string;
}

export interface BalanceDetail {
  product: string;
  amount: number;
  category: 'balance-sheet' | 'off-balance' | 'unutilized';
}

export interface BorrowerGroupMember {
  name: string;
  id: string;
  role: string;
}

export interface RiskAppetite {
  limitName: string;
  portfolioExposure: number;
  utilization: number;
}

export interface GuaranteeBreakdown {
  financial: number;
  nonFinancial: number;
  nis: number;
  fx: number;
}

export interface Deposit {
  id: string;
  type: string;
  amount: number;
  currency: string;
  rate: number;
  maturity: string;
}

export interface CoreFees {
  fxGuaranteeFee: number;
  creditAllocationFee: number;
  nonUtilizationFee: number;
}

export interface ClimateRiskDetail {
  inherentTransition: number;
  residualTransition: number;
  inherentPhysical: number;
  residualPhysical: number;
  riskManagementLevel: 'נמוכה' | 'בינונית' | 'גבוהה';
  questionnaireRequired: boolean;
  questionnaireDate: string;
}

export interface FeeAnalytics {
  actualFees12m: number;
  theoreticalFees12m: number;
  avgDiscountRate: number;
  discountToRevenueRatio: number;
}

export interface Client {
  id: string;
  name: string;
  companyId: string;
  branch: string;
  account: string;
  centralBranch: string;
  centralAccount: string;
  sector: string;
  borrowerGroup: string;
  borrowerGroupMembers: BorrowerGroupMember[];
  balanceSheetCredit: number;
  offBalanceSheet: number;
  unutilizedLimits: number;
  balanceDetails: BalanceDetail[];
  rorwa: number;
  rorwaStartOfYear: number;
  revenueYTD: number;
  revenuePrevYear: number;
  tavchanimScore: number;
  tavchanimGrade: string;
  climatePhysical: number;
  climateTransition: number;
  loans: Loan[];
  riskAppetite: RiskAppetite[];
  feeAnalytics: FeeAnalytics;
  guaranteeBreakdown: GuaranteeBreakdown;
  deposits: Deposit[];
  coreFees: CoreFees;
  climateRiskDetail: ClimateRiskDetail;
}

export interface ApprovedCreditFacility {
  id: string;
  name: string;
  type: string;
  amount: number;
  currency: string;
  approvalDate: string;
  expiryDate: string;
  status: 'פעילה' | 'מושעית' | 'בתהליך';
}

export interface DailyActivity {
  clientName: string;
  clientId: string;
  amount: number;
  type: string;
}

export interface UpcomingMaturity {
  clientName: string;
  clientId: string;
  loanType: string;
  balance: number;
  maturityDate: string;
}

export interface FrameworkExpiry {
  expiryDate: string;
  branch: string;
  account: string;
  companyId: string;
  accountName: string;
  economistName: string;
  frameworkDescription: string;
  approvedLastQuarter: number;
  approvedCurrent: number;
  unutilized: number;
}
