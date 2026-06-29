import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Client, ApprovedCreditFacility, DailyActivity, UpcomingMaturity, FrameworkExpiry } from '../models/client.model';

const MOCK_CLIENTS: Client[] = [
  {
    id: 'C001',
    name: 'אלקטרה צריכה בע"מ',
    companyId: '510123456',
    branch: '720',
    account: '123456',
    centralBranch: '720',
    centralAccount: '123456',
    sector: 'תעשייה',
    borrowerGroup: 'קבוצת אלקטרה',
    borrowerGroupMembers: [
      { name: 'אלקטרה צריכה בע"מ', id: 'C001', role: 'חברה ראשית' },
      { name: 'אלקטרה תקשורת בע"מ', id: 'C002', role: 'חברת בת' },
      { name: 'אלקטרה נדל"ן בע"מ', id: 'C003', role: 'חברת בת' }
    ],
    balanceSheetCredit: 245000000,
    offBalanceSheet: 18000000,
    unutilizedLimits: 32000000,
    balanceDetails: [
      { product: 'הלוואות בנקאיות', amount: 145000000, category: 'balance-sheet' },
      { product: 'אשראי סחר', amount: 68000000, category: 'balance-sheet' },
      { product: 'ערבויות בנקאיות', amount: 12000000, category: 'off-balance' },
      { product: 'מכתבי אשראי', amount: 6000000, category: 'off-balance' },
      { product: 'מסגרת אשראי לא מנוצלת', amount: 25000000, category: 'unutilized' },
      { product: 'ערבויות לא מנוצלות', amount: 7000000, category: 'unutilized' }
    ],
    rorwa: 2.92,
    rorwaStartOfYear: 2.78,
    revenueYTD: 4200000,
    revenuePrevYear: 3800000,
    tavchanimScore: 78,
    tavchanimGrade: 'A-',
    climatePhysical: 3.2,
    climateTransition: 2.8,
    loans: [
      { id: 'L001', type: 'הלוואת השקעה', principal: 80000000, balance: 65000000, interestType: 'ריבית קבועה', rate: 4.25, maturity: '2027-06-15' },
      { id: 'L002', type: 'הלוואת עבודה הונית', principal: 45000000, balance: 32000000, interestType: 'ריבית משתנה', rate: 3.85, maturity: '2026-03-20' },
      { id: 'L003', type: 'אשראי סחר', principal: 20000000, balance: 48000000, interestType: 'ריבית קבועה', rate: 5.1, maturity: '2025-12-31' }
    ],
    riskAppetite: [
      { limitName: 'תיק אשראי כולל', portfolioExposure: 245000000, utilization: 88.4 },
      { limitName: 'אשראי סחר', portfolioExposure: 80000000, utilization: 85.0 },
      { limitName: 'ערבויות בנקאיות', portfolioExposure: 20000000, utilization: 60.0 }
    ],
    feeAnalytics: {
      actualFees12m: 3200000,
      theoreticalFees12m: 4100000,
      avgDiscountRate: 22.0,
      discountToRevenueRatio: 18.5
    },
    guaranteeBreakdown: {
      financial: 18000000,
      nonFinancial: 5000000,
      nis: 15000000,
      fx: 8000000
    },
    deposits: [
      { id: 'D001', type: 'פקדון ללא עו"ש', amount: 45000000, currency: 'ILS', rate: 3.5, maturity: '2025-08-15' },
      { id: 'D002', type: 'פקדון לתקופה', amount: 25000000, currency: 'ILS', rate: 4.2, maturity: '2026-01-10' }
    ],
    coreFees: {
      fxGuaranteeFee: 120000,
      creditAllocationFee: 85000,
      nonUtilizationFee: 42000
    },
    climateRiskDetail: {
      inherentTransition: 3.5,
      residualTransition: 2.8,
      inherentPhysical: 2.2,
      residualPhysical: 1.8,
      riskManagementLevel: 'בינונית',
      questionnaireRequired: true,
      questionnaireDate: '2025-01-15'
    }
  },
  {
    id: 'C002',
    name: 'שופרסל בע"מ',
    companyId: '520234567',
    branch: '520',
    account: '234567',
    centralBranch: '520',
    centralAccount: '234567',
    sector: 'מסחר',
    borrowerGroup: 'קבוצת שופרסל',
    borrowerGroupMembers: [
      { name: 'שופרסל בע"מ', id: 'C002', role: 'חברה ראשית' },
      { name: 'שופרסל אונליין בע"מ', id: 'C004', role: 'חברת בת' }
    ],
    balanceSheetCredit: 320000000,
    offBalanceSheet: 45000000,
    unutilizedLimits: 28000000,
    balanceDetails: [
      { product: 'הלוואות בנקאיות', amount: 180000000, category: 'balance-sheet' },
      { product: 'אשראי סחר', amount: 95000000, category: 'balance-sheet' },
      { product: 'ערבויות בנקאיות', amount: 30000000, category: 'off-balance' },
      { product: 'מכתבי אשראי', amount: 15000000, category: 'off-balance' },
      { product: 'מסגרת אשראי לא מנוצלת', amount: 20000000, category: 'unutilized' },
      { product: 'ערבויות לא מנוצלות', amount: 8000000, category: 'unutilized' }
    ],
    rorwa: 3.15,
    rorwaStartOfYear: 2.95,
    revenueYTD: 5800000,
    revenuePrevYear: 5100000,
    tavchanimScore: 82,
    tavchanimGrade: 'A',
    climatePhysical: 2.5,
    climateTransition: 3.1,
    loans: [
      { id: 'L004', type: 'הלוואת השקעה', principal: 120000000, balance: 95000000, interestType: 'ריבית קבועה', rate: 4.5, maturity: '2028-01-20' },
      { id: 'L005', type: 'הלוואת עבודה הונית', principal: 60000000, balance: 45000000, interestType: 'ריבית משתנה', rate: 3.95, maturity: '2026-09-15' }
    ],
    riskAppetite: [
      { limitName: 'תיק אשראי כולל', portfolioExposure: 320000000, utilization: 91.2 },
      { limitName: 'אשראי סחר', portfolioExposure: 100000000, utilization: 95.0 },
      { limitName: 'ערבויות בנקאיות', portfolioExposure: 35000000, utilization: 85.7 }
    ],
    feeAnalytics: {
      actualFees12m: 4500000,
      theoreticalFees12m: 5200000,
      avgDiscountRate: 13.5,
      discountToRevenueRatio: 12.8
    },
    guaranteeBreakdown: {
      financial: 35000000,
      nonFinancial: 10000000,
      nis: 30000000,
      fx: 15000000
    },
    deposits: [
      { id: 'D003', type: 'פקדון ללא עו"ש', amount: 60000000, currency: 'ILS', rate: 3.6, maturity: '2025-07-30' },
      { id: 'D004', type: 'פקדון לתקופה', amount: 35000000, currency: 'USD', rate: 4.8, maturity: '2026-04-15' }
    ],
    coreFees: {
      fxGuaranteeFee: 180000,
      creditAllocationFee: 120000,
      nonUtilizationFee: 65000
    },
    climateRiskDetail: {
      inherentTransition: 3.8,
      residualTransition: 3.1,
      inherentPhysical: 2.5,
      residualPhysical: 2.0,
      riskManagementLevel: 'גבוהה',
      questionnaireRequired: true,
      questionnaireDate: '2025-02-10'
    }
  },
  {
    id: 'C003',
    name: 'טבע תעשיות פרמצבטיות בע"מ',
    companyId: '530345678',
    branch: '110',
    account: '345678',
    centralBranch: '110',
    centralAccount: '345678',
    sector: 'תעשייה',
    borrowerGroup: 'קבוצת טבע',
    borrowerGroupMembers: [
      { name: 'טבע תעשיות פרמצבטיות בע"מ', id: 'C003', role: 'חברה ראשית' }
    ],
    balanceSheetCredit: 510000000,
    offBalanceSheet: 85000000,
    unutilizedLimits: 45000000,
    balanceDetails: [
      { product: 'הלוואות בנקאיות', amount: 310000000, category: 'balance-sheet' },
      { product: 'אשראי סחר', amount: 150000000, category: 'balance-sheet' },
      { product: 'ערבויות בנקאיות', amount: 55000000, category: 'off-balance' },
      { product: 'מכתבי אשראי', amount: 30000000, category: 'off-balance' },
      { product: 'מסגרת אשראי לא מנוצלת', amount: 35000000, category: 'unutilized' },
      { product: 'ערבויות לא מנוצלות', amount: 10000000, category: 'unutilized' }
    ],
    rorwa: 2.45,
    rorwaStartOfYear: 2.6,
    revenueYTD: 7200000,
    revenuePrevYear: 6800000,
    tavchanimScore: 75,
    tavchanimGrade: 'BBB+',
    climatePhysical: 2.8,
    climateTransition: 3.5,
    loans: [
      { id: 'L006', type: 'הלוואת השקעה', principal: 200000000, balance: 165000000, interestType: 'ריבית קבועה', rate: 4.75, maturity: '2029-05-10' },
      { id: 'L007', type: 'הלוואת עבודה הונית', principal: 110000000, balance: 85000000, interestType: 'ריבית משתנה', rate: 4.1, maturity: '2027-08-20' },
      { id: 'L008', type: 'אשראי סחר', principal: 50000000, balance: 60000000, interestType: 'ריבית קבועה', rate: 5.25, maturity: '2026-03-31' }
    ],
    riskAppetite: [
      { limitName: 'תיק אשראי כולל', portfolioExposure: 510000000, utilization: 92.5 },
      { limitName: 'אשראי סחר', portfolioExposure: 150000000, utilization: 100.0 },
      { limitName: 'ערבויות בנקאיות', portfolioExposure: 60000000, utilization: 91.7 }
    ],
    feeAnalytics: {
      actualFees12m: 5800000,
      theoreticalFees12m: 7200000,
      avgDiscountRate: 19.4,
      discountToRevenueRatio: 16.2
    },
    guaranteeBreakdown: {
      financial: 65000000,
      nonFinancial: 20000000,
      nis: 50000000,
      fx: 35000000
    },
    deposits: [
      { id: 'D005', type: 'פקדון ללא עו"ש', amount: 85000000, currency: 'ILS', rate: 3.4, maturity: '2025-09-20' },
      { id: 'D006', type: 'פקדון לתקופה', amount: 50000000, currency: 'USD', rate: 4.9, maturity: '2026-06-30' }
    ],
    coreFees: {
      fxGuaranteeFee: 250000,
      creditAllocationFee: 180000,
      nonUtilizationFee: 95000
    },
    climateRiskDetail: {
      inherentTransition: 4.2,
      residualTransition: 3.5,
      inherentPhysical: 2.8,
      residualPhysical: 2.2,
      riskManagementLevel: 'גבוהה',
      questionnaireRequired: true,
      questionnaireDate: '2025-01-28'
    }
  }
];

const APPROVED_FACILITIES: ApprovedCreditFacility[] = [
  { id: 'AF001', name: 'מסגרת אשראי כללית', type: 'אשראי סחר', amount: 100000000, currency: 'ILS', approvalDate: '2024-01-15', expiryDate: '2026-01-14', status: 'פעילה' },
  { id: 'AF002', name: 'ערבויות בנקאיות', type: 'ערבות', amount: 25000000, currency: 'ILS', approvalDate: '2024-03-10', expiryDate: '2025-12-31', status: 'פעילה' },
  { id: 'AF003', name: 'מסגרת FX', type: 'מט"ח', amount: 15000000, currency: 'USD', approvalDate: '2024-06-01', expiryDate: '2025-06-01', status: 'בתהליך' }
];

const DAILY_ACTIVITIES: DailyActivity[] = [
  { clientName: 'אלקטרה צריכה בע"מ', clientId: 'C001', amount: 2500000, type: 'משיכת הלוואה' },
  { clientName: 'שופרסל בע"מ', clientId: 'C002', amount: 1800000, type: 'הפקדה' },
  { clientName: 'טבע תעשיות פרמצבטיות בע"מ', clientId: 'C003', amount: 5000000, type: 'תשלום ערבות' },
  { clientName: 'אלקטרה צריכה בע"מ', clientId: 'C001', amount: 1200000, type: 'העברת מט"ח' }
];

const UPCOMING_MATURITIES: UpcomingMaturity[] = [
  { clientName: 'אלקטרה צריכה בע"מ', clientId: 'C001', loanType: 'אשראי סחר', balance: 48000000, maturityDate: '2025-12-31' },
  { clientName: 'שופרסל בע"מ', clientId: 'C002', loanType: 'הלוואת עבודה הונית', balance: 45000000, maturityDate: '2026-09-15' },
  { clientName: 'טבע תעשיות פרמצבטיות בע"מ', clientId: 'C003', loanType: 'אשראי סחר', balance: 60000000, maturityDate: '2026-03-31' }
];

const FRAMEWORK_EXPIRIES: FrameworkExpiry[] = [
  { expiryDate: '2025-12-31', branch: '720', account: '123456', companyId: '510123456', accountName: 'אלקטרה צריכה בע"מ', economistName: 'דוד כהן', frameworkDescription: 'מסגרת אשראי כללית', approvedLastQuarter: 100000000, approvedCurrent: 100000000, unutilized: 25000000 },
  { expiryDate: '2025-06-01', branch: '520', account: '234567', companyId: '520234567', accountName: 'שופרסל בע"מ', economistName: 'שרה לוי', frameworkDescription: 'מסגרת FX', approvedLastQuarter: 15000000, approvedCurrent: 15000000, unutilized: 3000000 }
];

@Injectable({ providedIn: 'root' })
export class DataService {
  private clientsSubject = new BehaviorSubject<Client[]>(MOCK_CLIENTS);
  clients$ = this.clientsSubject.asObservable();

  get clients(): Client[] {
    return this.clientsSubject.value;
  }

  getClientById(id: string): Client | undefined {
    return this.clients.find(c => c.id === id);
  }

  searchClients(query: string): Client[] {
    const q = query.toLowerCase();
    return this.clients.filter(c =>
      c.name.toLowerCase().includes(q) ||
      c.companyId.includes(q) ||
      c.branch.includes(q) ||
      c.account.includes(q)
    );
  }

  getApprovedFacilities(): Observable<ApprovedCreditFacility[]> {
    return of(APPROVED_FACILITIES);
  }

  getDailyActivities(): Observable<DailyActivity[]> {
    return of(DAILY_ACTIVITIES);
  }

  getUpcomingMaturities(): Observable<UpcomingMaturity[]> {
    return of(UPCOMING_MATURITIES);
  }

  getFrameworkExpiries(): Observable<FrameworkExpiry[]> {
    return of(FRAMEWORK_EXPIRIES);
  }

  getPortfolioStats() {
    const clients = this.clients;
    return {
      totalBalanceSheet: clients.reduce((s, c) => s + c.balanceSheetCredit, 0),
      totalOffBalance: clients.reduce((s, c) => s + c.offBalanceSheet, 0),
      totalUnutilized: clients.reduce((s, c) => s + c.unutilizedLimits, 0),
      totalRevenueYTD: clients.reduce((s, c) => s + c.revenueYTD, 0),
      avgRorwa: clients.reduce((s, c) => s + c.rorwa, 0) / clients.length,
      activeClients: clients.length,
      totalDeposits: clients.reduce((s, c) => s + c.deposits.reduce((ds, d) => ds + d.amount, 0), 0)
    };
  }
}
