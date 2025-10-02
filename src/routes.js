import React from 'react'

const Dashboard = React.lazy(() => import('./views/dashboard/Dashboard'))

///////////////// Super Admin Section
const Companies = React.lazy(() => import('./views/Companies/Companies'))
const ActivityLogs = React.lazy(() => import('./views/ActivityLogs/ActivityLogs'))
const EmailConfigurations = React.lazy(() =>
  import('./views/EmailConfigurations/EmailConfigurations'),
)
const Branches = React.lazy(() => import('./views/Branches/Branches'))
const AttendanceMachines = React.lazy(() => import('./views/AttendanceMachines/AttendanceMachines'))
const BranchPermissions = React.lazy(() => import('./views/BranchPermissions/BranchPermissions'))
const DepartmentPermissions = React.lazy(() =>
  import('./views/DepartmentPermissions/DepartmentPermissions'),
)
const Users = React.lazy(() => import('./views/Users/Users'))
const UserPermission = React.lazy(() => import('./views/Users/Permissions'))
const Roles = React.lazy(() => import('./views/Roles/Roles'))

///////////////////////// Admin Section ////////////////////////////

/////////////////// HR Section////////////////////
// const Departments = React.lazy(() => import("./views/Departments/Departments"));
const Departments = React.lazy(() => import('./views/Departments/Departments'))
const Designations = React.lazy(() => import('./views/Designations/Designations'))
const LeaveTypes = React.lazy(() => import('./views/LeaveTypes/LeaveTypes'))
const EmployeeDegrees = React.lazy(() => import('./views/EmployeeDegrees/EmployeeDegrees'))
const EmployeeOnMoves = React.lazy(() => import('./views/EmployeeOnMoves/EmployeeOnMoves'))
const Vehicles = React.lazy(() => import('./views/Vehicles/Vehicles'))
const EmployeeInternationalMoves = React.lazy(() =>
  import('./views/EmployeeInternationalMoves/EmployeeInternationalMoves'),
)
const EmployeePermissions = React.lazy(() =>
  import('./views/EmployeePermissions/EmployeePermissions'),
)
const EmployeePermissionSummaries = React.lazy(() =>
  import('./views/EmployeePermissionSummaries/EmployeePermissionSummaries'),
)
const DocumentTypes = React.lazy(() => import('./views/DocumentTypes/DocumentTypes'))
const Shifts = React.lazy(() => import('./views/Shifts/Shifts'))
const SalaryDeductionType = React.lazy(() => import('./views/SalaryDeductionType/SalaryDeductionType'))
const AllowanceTypes = React.lazy(() => import('./views/AllowanceTypes/AllowanceTypes'))
const Holidays = React.lazy(() => import('./views/Holidays/Holidays'))
const Employees = React.lazy(() => import('./views/Employees/Employees'))
const EmployeeProfile = React.lazy(() => import('./views/EmployeeProfile'))
const EmployeeBranchTracking = React.lazy(() =>
  import('./views/EmployeeBranchTracking/EmployeeBranchTracking'),
)
const EmployeeDepartmentTracking = React.lazy(() =>
  import('./views/EmployeeDepartmentTracking/EmployeeDepartmentTracking'),
)
const EmployeeDesignationTracking = React.lazy(() =>
  import('./views/EmployeeDesignationTracking/EmployeeDesignationTracking'),
)
const EmployeeProjectTracking = React.lazy(() =>
  import('./views/EmployeeProjectTracking/EmployeeProjectTracking'),
)

const FamilyParticulars = React.lazy(() => import('./views/FamilyParticulars/FamilyParticulars'))
const WorkExperiences = React.lazy(() => import('./views/WorkExperiences/WorkExperiences'))
const NextOfKins = React.lazy(() => import('./views/NextOfKins/NextOfKins'))
const EmployeeReferenceDetails = React.lazy(() =>
  import('./views/EmployeeReferenceDetails/EmployeeReferenceDetails'),
)
const EmployeeEducationDetails = React.lazy(() =>
  import('./views/EmployeeEducationDetails/EmployeeEducationDetails'),
)
const EmployedRelatives = React.lazy(() => import('./views/EmployedRelatives/EmployedRelatives'))
const EmployeeDocuments = React.lazy(() => import('./views/EmployeeDocuments/EmployeeDocuments'))
const EmployeeLeaves = React.lazy(() => import('./views/EmployeeLeaves/EmployeeLeaves'))
const EmployeeSalaries = React.lazy(() => import('./views/EmployeeSalaries/EmployeeSalaries'))
const EmployeeSalaryChanges = React.lazy(() =>
  import('./views/EmployeeSalaryChanges/EmployeeSalaryChanges'),
)
const EmployeeShifts = React.lazy(() => import('./views/EmployeeShifts/EmployeeShifts'))

const EmployeeResignations = React.lazy(() =>
  import('./views/EmployeeResignations/EmployeeResignations'),
)
const EmployeeActivations = React.lazy(() =>
  import('./views/EmployeeActivations/EmployeeActivations'),
)
const MyProfile = React.lazy(() => import('./views/MyProfile'))
const EmployeeAttendances = React.lazy(() =>
  import('./views/EmployeeAttendances/EmployeeAttendances'),
)
const EmployeeDailyAttendances = React.lazy(() =>
  import('./views/EmployeeDailyAttendances/EmployeeDailyAttendances'),
)
const EmployeeAttendanceApprovals = React.lazy(() =>
  import('./views/EmployeeAttendanceApprovals/EmployeeAttendanceApprovals'),
)
const EmployeeEnrollments = React.lazy(() =>
  import('./views/EmployeeEnrollments/EmployeeEnrollments'),
)
const EmployeeProbationEvaluations = React.lazy(() =>
  import('./views/EmployeeProbationEvaluations/EmployeeProbationEvaluations'),
)
const PerformanceEvaluation = React.lazy(() =>
  import('./views/PerformanceEvaluation/PerformanceEvaluations'),
)
const EmployeePerformanceEvaluation = React.lazy(() =>
  import('./views/EmployeePerformanceEvaluation/Form'),
)
const EmployeeLeaveSummaries = React.lazy(() =>
  import('./views/EmployeeLeaveSummaries/EmployeeLeaveSummaries'),
)
const Cities = React.lazy(() => import('./views/Cities/Cities'))
const OtForms = React.lazy(() => import('./views/OtForms/OtForms'))
const EmployeeLogs = React.lazy(() => import('./views/EmployeeLogs/EmployeeLogs'))
const RpsCompanies = React.lazy(() => import('./views/RpsCompanies/RpsCompanies'))
const RpsTerms = React.lazy(() => import('./views/RpsTerms/RpsTerms'))
const Orders = React.lazy(() => import('./views/Orders/Orders'))
const Print = React.lazy(() => import('./views/Orders/Print'))
const AttendanceChanges = React.lazy(() => import('./views/AttendanceChanges/AttendanceChanges'))
const EmployeeAttendanceOvertime = React.lazy(() =>
  import('./views/EmployeeAttendanceOvertime/EmployeeAttendanceOvertime'),
)
const ManualAttendance = React.lazy(() => import('./views/ManualAttendance/ManualAttendance'))

const EmployeeLeaveApproval = React.lazy(() =>
  import('./views/EmployeeLeaveApproval/EmployeeLeaveApproval'),
)

const EmployeeLeaveCounterApproval = React.lazy(() =>
  import('./views/EmployeeLeaveCounterApproval/EmployeeLeaveCounterApproval'),
)
const EmployeeOnMoveDetails = React.lazy(() =>
  import('./views/EmployeeOnMoveDetails/EmployeeOnMoveDetails'),
)
const EmployeeInternationalMoveDetails = React.lazy(() =>
  import('./views/EmployeeInternationalMoves/EmployeeInternationalMoveDetails'),
)
const VouchersDetails = React.lazy(() => import('./views/Vouchers/VouchersDetails'))

const ErpIssues = React.lazy(() => import('./views/ErpIssues/ErpIssues'))
const Internships = React.lazy(() => import('./views/Internships/Internships'))


////////////////////////////// Process Attendance //////////////////////////
const ProcessAttendance = React.lazy(() => import('./views/ProcessAttendance/ProcessAttendance'))




////////////////////////////// Finance //////////////////////////
const Projects = React.lazy(() => import('./views/Projects/Projects'))
const FiscalYears = React.lazy(() => import('./views/FiscalYears/FiscalYears'))
const CashAccounts = React.lazy(() => import('./views/CashAccounts/CashAccounts'))
const Parties = React.lazy(() => import('./views/Parties/Parties'))
const PnlConfigs = React.lazy(() => import('./views/PnlConfigs/PnlConfigs'))
const GlAccounts = React.lazy(() => import('./views/GlAccounts/GlAccounts'))
const Banks = React.lazy(() => import('./views/Banks/Banks'))
const ChequePrinting = React.lazy(() => import('./views/ChequePrinting/ChequePrinting'))
const BankAccounts = React.lazy(() => import('./views/BankAccounts/BankAccounts'))
const Vouchers = React.lazy(() => import('./views/Vouchers/Vouchers'))
const BankTransactions = React.lazy(() => import('./views/BankTransactions/BankTransactions'))
const Currency = React.lazy(() => import('./views/Currency/Currency'))
const ChequeBooks = React.lazy(() => import('./views/ChequeBooks/ChequeBooks'))
const EmployeeSalaryExpenses = React.lazy(() => import('./views/EmployeeSalaryExpenses/EmployeeSalaryExpenses'))
const EmployeeSalaryExpenseView = React.lazy(() => import('./views/EmployeeSalaryExpenseView/EmployeeSalaryExpenseView'))
const EmployeeSalaryPayment = React.lazy(() => import('./views/EmployeeSalaryPayment/EmployeeSalaryPayment'))
const EmployeeSalaryPaymentView = React.lazy(() => import('./views/EmployeeSalaryPaymentView/EmployeeSalaryPaymentView'))
const EmployeeSalaryPaymentViewDetail = React.lazy(() => import('./views/EmployeeSalaryPaymentViewDetail/EmployeeSalaryPaymentViewDetail'))
const EmployeeSalaryDetailView = React.lazy(() => import('./views/EmployeeSalaryDetailView/EmployeeSalaryDetailView'))






///////////////////Inventrory/////////////////////////////
const ItemClasses = React.lazy(() => import('./views/ItemClasses/ItemClasses'))
const ItemCategories = React.lazy(() => import('./views/ItemCategories/ItemCategories'))
const ItemUnits = React.lazy(() => import('./views/ItemUnits/ItemUnits'))
const ItemBrands = React.lazy(() => import('./views/ItemBrands/ItemBrands'))
const Items = React.lazy(() => import('./views/Items/Items'))
const VehicleLogs = React.lazy(() => import('./views/VehicleLog/VehicleLog'))
const Warehouses = React.lazy(() => import('./views/Warehouses/Warehouses'))
const TaxHeads = React.lazy(() => import('./views/TaxHeads/TaxHeads'))
const RawEntries = React.lazy(() => import('./views/RawEntries/RawEntries'))
const ItemPurchaseOrder = React.lazy(() => import('./views/ItemPurchaseOrder/ItemPurchaseOrder'))
const ItemRequisition = React.lazy(() => import('./views/ItemRequisition/ItemRequisition'))
const ItemQuotations = React.lazy(() => import('./views/ItemQuotations/ItemQuotations'))


///////////////////////Purchase Order/////////////////////////

const InternalRequisition = React.lazy(() => import('./views/InternalRequisition/InternalRequisition.js'),)
const InternalRequisitionDetails = React.lazy(() => import('./views/InternalRequisition/InternalRequisitionDetails.js'),)
const PurchaseOrder = React.lazy(() => import('./views/PurchaseOrder/PurchaseOrder'))
const GoodsReceivedNote = React.lazy(() => import('./views/GoodsReceivedNote/GoodsReceivedNote'))
const PurchaseOrderPayments = React.lazy(() => import('./views/PurchaseOrderPayments/PurchaseOrderPayments'))
const PurchaseOrderDetail = React.lazy(() => import('./views/PurchaseOrder/PurchaseOrderDetail'))
const GrnDetail = React.lazy(() => import('./views/GoodsReceivedNoteDetail/GoodsReceivedNoteDetail'))
const GrnDeleted = React.lazy(() => import('./views/GoodsReceivedNoteDeleted/GoodsReceivedNoteDeleted'))
const PurchaseOrderDeleted = React.lazy(() => import('./views/DeletedPurchaseOrders/DeletedPurchaseOrders'))
const PurchaseOrderSummary = React.lazy(() => import('./views/PurchaseOrder/POSummary'))



///////////////////////// SALES //////////////////////////////////////
const SaleOrders = React.lazy(() => import('./views/SaleOrders/SaleOrders'))
const SaleOrderDeliveries = React.lazy(() => import('./views/SaleOrderDeliveries/SaleOrderDeliveries'))
const SaleOrderInvoices = React.lazy(() => import('./views/SaleOrderInvoices/SaleOrderInvoices'))
const InvoiceReceipt = React.lazy(() => import('./views/InvoiceReceipt/InvoiceReceipt'))

const ItemSaleOrders = React.lazy(() =>
  import('./views/ItemSaleOrders/ItemSaleOrders'),
)
const EmployeeAbsentCount = React.lazy(() => import('./views/EmployeeAbsentCount/EmployeeAbsentCount'))
const EmployeeLateComingCount = React.lazy(() => import('./views/EmployeeLateComingCount/EmployeeLateComingCount'))
const EmployeeEarlyGoingCount = React.lazy(() => import('./views/EmployeeEarlyGoingCount/EmployeeEarlyGoingCount'))
const ItemDeliveries = React.lazy(() => import('./views/ItemDeliveries/ItemDeliveries'))
const ItemInvoices = React.lazy(() => import('./views/ItemInvoices/ItemInvoices'))
const ItemLedger = React.lazy(() => import('./views/ItemLedger/ItemLedger'))
const PettyRequest = React.lazy(() => import('./views/PettyRequest/PettyRequest'))
const PettyItemCategory = React.lazy(() => import('./views/PettyItemCategory/PettyItemCategory'))
const PettyItem = React.lazy(() => import('./views/PettyItem/PettyItem'))
const PettyCash = React.lazy(() => import('./views/PettyCash/PettyCash'))
const PettyCashForm = React.lazy(() => import('./views/PettyCash/Form'))
const PettyCashDetail = React.lazy(() => import('./views/PettyCashDetail/PettyCashDetail'))


const DataUpload = React.lazy(() => import('./views/DataUpload/DataUpload'))
const AccountConfiguration = React.lazy(() => import('./views/AccountConfiguration/AccountConfiguration'))

const ItemIssuance = React.lazy(() =>
  import('./views/ItemIssuance/ItemIssuance.js'),
)
const ItemReturn = React.lazy(() =>
  import('./views/ItemReturn/Form.js'),
)
const InternalRequisitionIssued = React.lazy(() =>
  import('./views/InternalRequisitionIssued/InternalRequisitionIssued.js'),
)
const InternalRequisitionReturn = React.lazy(() =>
  import('./views/ItemReturn/ItemReturn.js'),
)
const InternalRequisitionConsumed = React.lazy(() =>
  import('./views/InternalRequisitionConsumed/InternalRequisitionConsumed.js'),
)

const ItemConsumed = React.lazy(() =>
  import('./views/ItemConsumed/ItemConsumed.js'),
)
const Recruiments = React.lazy(() => import('./views/Recruiments/Recruiments.js'),)
const JobDescription = React.lazy(() => import('./views/JobDescription/JobDescription.js'),)
const RecruimentsAdd = React.lazy(() => import('./views/Recruiments/Form.js'),)

const routes = [
  /////////////////////// Configuration Section ////////////////////
  { path: '/dashboard', name: 'Dashboard', element: Dashboard },
  { path: '/companies', name: 'Companies', element: Companies },
  { path: '/activity_logs', name: 'ActivityLogs', element: ActivityLogs },
  { path: '/email_configurations', name: 'EmailConfigurations', element: EmailConfigurations },
  { path: '/branches', name: 'Branches', element: Branches },
  { path: '/attendance_machines', name: 'AttendanceMachines', element: AttendanceMachines },
  { path: '/branch_permissions', name: 'BranchPermissions', element: BranchPermissions },
  {
    path: '/department_permissions',
    name: 'DepartmentPermissions',
    element: DepartmentPermissions,
  },
  { path: '/users', name: 'Users', element: Users },
  { path: '/roles', name: 'Roles', element: Roles },
  {
    path: '/user-permissions',
    name: 'EmployeeProfile',
    element: UserPermission,
  },

  /////////////////////// HR Section ///////////////////
  // { path: "/departments", name: "Departments", element: Departments },
  { path: '/departments', name: 'Departments', element: Departments },
  { path: '/designations', name: 'Designations', element: Designations },
  { path: '/leave_types', name: 'LeaveTypes', element: LeaveTypes },
  { path: '/document_types', name: 'DocumentTypes', element: DocumentTypes },
  { path: '/employee_degrees', name: 'EmployeeDegrees', element: EmployeeDegrees },
  { path: '/employee_on_moves', name: 'EmployeeOnMoves', element: EmployeeOnMoves },
  { path: '/vehicles', name: 'Vehicles', element: Vehicles },
  {
    path: '/employee_international_moves',
    name: 'EmployeeInternationalMoves',
    element: EmployeeInternationalMoves,
  },
  {
    path: '/employee_permissions',
    name: 'EmployeePermissions',
    element: EmployeePermissions,
  },

  { path: '/shifts', name: 'Shifts', element: Shifts },
  { path: '/salary_deduction_type', name: 'SalaryDeductionType', element: SalaryDeductionType },
  { path: '/allowance_types', name: 'AllowanceTypes', element: AllowanceTypes },
  { path: '/holidays', name: 'Holidays', element: Holidays },
  { path: '/employees', name: 'Employees', element: Employees },

  {
    path: '/employee-profile',
    name: 'EmployeeProfile',
    element: EmployeeProfile,
  },
  {
    path: '/employee-branch-trackings',
    name: 'EmployeeBranchTracking',
    element: EmployeeBranchTracking,
  },
  {
    path: '/employee-department-trackings',
    name: 'EmployeeDepartmentTracking',
    element: EmployeeDepartmentTracking,
  },
  {
    path: '/employee-designation-trackings',
    name: 'EmployeeDesignationTracking',
    element: EmployeeDesignationTracking,
  },
  {
    path: '/employee-project-trackings',
    name: 'EmployeeProjectTracking',
    element: EmployeeProjectTracking,
  },
  {
    path: '/employee-shifts',
    name: 'EmployeeShifts',
    element: EmployeeShifts,
  },
  {
    path: '/attendance-changes',
    name: 'AttendanceChanges',
    element: AttendanceChanges,
  },
  {
    path: '/employee-attendance-overtime',
    name: 'EmployeeAttendanceOvertime',
    element: EmployeeAttendanceOvertime,
  },
  {
    path: '/manual-attendances',
    name: 'ManualAttendance',
    element: ManualAttendance,
  },
  {
    path: '/employee-resignations/:id',
    name: 'EmployeeResignations',
    element: EmployeeResignations,
  },
  {
    path: '/employee-activations',
    name: 'EmployeeActivations',
    element: EmployeeActivations,
  },
  {
    path: '/my-profile',
    name: 'MyProfile',
    element: MyProfile,
  },
  {
    path: '/employee-attendances',
    name: 'EmployeeAttendances',
    element: EmployeeAttendances,
  },
  {
    path: '/daily-attendances',
    name: 'EmployeeDailyAttendances',
    element: EmployeeDailyAttendances,
  },
  {
    path: '/employee-attendance-approvals',
    name: 'EmployeeAttendanceApprovals',
    element: EmployeeAttendanceApprovals,
  },
  {
    path: '/employee-enrollments',
    name: 'EmployeeEnrollments',
    element: EmployeeEnrollments,
  },
  {
    path: '/employee-probation-evaluations',
    name: 'EmployeeProbationEvaluations',
    element: EmployeeProbationEvaluations,
  },
  {
    path: '/performance_evaluations',
    name: 'PerformanceEvaluation',
    element: PerformanceEvaluation,
  },
  {
    path: '/performance_evaluations',
    name: 'EmployeePerformanceEvaluation',
    element: EmployeePerformanceEvaluation,
  },
  {
    path: '/employee_leave_summaries',
    name: 'EmployeeLeaveSummaries',
    element: EmployeeLeaveSummaries,
  },

  {
    path: '/employee_logs',
    name: 'EmployeeLogs',
    element: EmployeeLogs,
  },
  {
    path: '/employee_permission_summaries',
    name: 'EmployeePermissionSummaries',
    element: EmployeePermissionSummaries,
  },

  {
    path: '/employee_leave_approval',
    name: 'EmployeeLeaveApproval',
    element: EmployeeLeaveApproval,
  },
  {
    path: '/employee_leave_counter_approval',
    name: 'EmployeeLeaveCounterApproval',
    element: EmployeeLeaveCounterApproval,
  },
  { path: '/ot_forms', name: 'OtForms', element: OtForms },
  { path: '/erp_issues', name: 'ErpIssues', element: ErpIssues },
  { path: '/internships', name: 'Internships', element: Internships },

  ////////////////////////// Process Attendance //////////////////////////
  { path: '/process_attendance', name: 'Process Attendance', element: ProcessAttendance },


  /////////////////////////// Receipt Printing Routes /////////////////////////////
  { path: '/rps_companies', name: 'RpsCompanies', element: RpsCompanies },
  { path: '/rps_terms', name: 'RpsTerms', element: RpsTerms },
  { path: '/orders', name: 'Orders', element: Orders },
  { path: '/print', name: 'Print', element: Print },
  { path: '/cities', name: 'Cities', element: Cities },

  ///////////////////////////// Transport Routes //////////////////////////
  { path: '/vehicle_logs', name: 'VehicleLogs', element: VehicleLogs },
  {
    path: '/employee_on_move_details',
    name: 'EmployeeOnMoveDetails',
    element: EmployeeOnMoveDetails,
  },
  {
    path: '/employee_international_move_details',
    name: 'EmployeeInternationalMoveDetails',
    element: EmployeeInternationalMoveDetails,
  },

  ////////////////////////// Finance Routes //////////////////////////
  { path: '/gl_accounts', name: 'GlAccounts', element: GlAccounts },
  { path: '/banks', name: 'Banks', element: Banks },
  { path: '/cheque_printing', name: 'Banks', element: ChequePrinting },
  { path: '/bank_accounts', name: 'BankAccounts', element: BankAccounts },
  { path: '/vouchers', name: 'Vouchers', element: Vouchers },
  { path: '/bank_transactions', name: 'BankTransactions', element: BankTransactions },
  { path: '/currencies', name: 'Currency', element: Currency },
  { path: '/projects', name: 'Projects', element: Projects },
  { path: '/fiscal_years', name: 'FiscalYears', element: FiscalYears },
  { path: '/cash_accounts', name: 'CashAccounts', element: CashAccounts },
  { path: '/vouchers_details', name: 'VouchersDetails', element: VouchersDetails },
  { path: '/cheque_books', name: 'ChequeBooks', element: ChequeBooks },
  { path: '/parties', name: 'Parties', element: Parties },
  { path: '/pnl_configs', name: 'Pnl Configs', element: PnlConfigs },
  { path: '/employee_salary_expenses', name: 'Employee Salary Expenses', element: EmployeeSalaryExpenses },
  { path: '/employee_salary_expense_view', name: 'Employee Salary Expense View', element: EmployeeSalaryExpenseView },
  { path: '/employee_salary_payment', name: 'Employee Salary Payment', element: EmployeeSalaryPayment },
  { path: '/employee_salary_payment_view', name: 'Employee Salary Payment View', element: EmployeeSalaryPaymentView },
  { path: '/employee_salary_payment_view_detail', name: 'Employee Salary Payment View Detail', element: EmployeeSalaryPaymentViewDetail },
  { path: '/employee_salary_detail_view', name: 'Employee Salary Payment View Detail', element: EmployeeSalaryDetailView },
  { path: '/account_configuration', name: 'Account Configuration', element: AccountConfiguration },


  ////////////////////Inventory Routes /////////////////
  { path: '/item_classes', name: 'ItemClasses', element: ItemClasses },
  { path: '/item_categories', name: 'ItemCategories', element: ItemCategories },
  { path: '/item_units', name: 'ItemUnits', element: ItemUnits },
  { path: '/item_brands', name: 'ItemBrands', element: ItemBrands },
  { path: '/items', name: 'Items', element: Items },
  { path: '/warehouses', name: 'Warehouses', element: Warehouses },
  { path: '/tax_heads', name: 'TaxHeads', element: TaxHeads },
  { path: '/raw_entries', name: 'RawEntries', element: RawEntries },
  { path: '/item_purchase_order', name: 'ItemPurchaseOrder', element: ItemPurchaseOrder },
  { path: '/item_requisition', name: 'ItemRequisition', element: ItemRequisition },
  { path: '/item_quotations', name: 'ItemQuotations', element: ItemQuotations },


 /////////////////////// Purchasing Routes ///////////////////////
 { path: '/purchase_order', name: 'PurchaseOrder', element: PurchaseOrder },
 { path: '/goods_recevied_note', name: 'GoodsReceivedNote', element: GoodsReceivedNote },
 { path: '/purchase_order_payments', name: 'PurchaseOrderPayments', element: PurchaseOrderPayments },
  { path: '/purchase_order_details', name: 'PurchaseOrder', element: PurchaseOrderDetail },
 { path: '/purchase_order_deleted', name: 'PurchaseOrderDeleted', element: PurchaseOrderDeleted },
 { path: '/goods_recevied_note_detail', name: 'GrnDetail', element: GrnDetail },
 { path: '/goods_recevied_note_deleted', name: 'GrnDeleted', element: GrnDeleted },
 { path: '/purchase_order_summary', name: 'PurchaseOrderSummary', element: PurchaseOrderSummary },

  /////////////////////// Sale Routes ///////////////////////
  { path: '/sale_orders', name: 'SaleOrders', element: SaleOrders },
  { path: '/sale_order_deliveries', name: 'SaleOrderDeliveries', element: SaleOrderDeliveries },
  { path: '/sale_order_invoices', name: 'SaleOrderInvoices', element: SaleOrderInvoices },
  {
    path: '/item_sale_orders',
    name: 'ItemSaleOrders',
    element: ItemSaleOrders,
  },
  { path: '/invoice_receipt', name: 'InvoiceReceipt', element: InvoiceReceipt },

  { path: '/employee_absent_count', name: 'EmployeeAbsentCount', element: EmployeeAbsentCount },
  { path: '/employee_late_coming_count', name: 'EmployeeLateComingCount', element: EmployeeLateComingCount },
  { path: '/employee_early_going_count', name: 'EmployeeEarlyGoingCount', element: EmployeeEarlyGoingCount },
  { path: '/item_deliveries', name: 'ItemDeliveries', element: ItemDeliveries, },
  { path: '/item_invoices', name: 'ItemInvoices', element: ItemInvoices, },
  { path: '/item_ledger', name: 'ItemLedger', element: ItemLedger, },

  { path: '/internal_requisition', name: 'InternalRequisition', element: InternalRequisition },
  { path: '/internal_requisition_details', name: 'InternalRequisitionDetails', element: InternalRequisitionDetails },
  { path: '/item-issuance', name: 'ItemIssuance', element: ItemIssuance },
  { path: '/item-consumption', name: 'ItemConsumed', element: ItemConsumed },
  { path: '/item-return', name: 'ItemReturn', element: ItemReturn },
  { path: '/internal_requisition_issued', name: 'InternalRequisitionIssued', element: InternalRequisitionIssued },
  { path: '/internal_requisition_return', name: 'InternalRequisitionReturn', element: InternalRequisitionReturn },
  { path: '/internal_requisition_consumed', name: 'InternalRequisitionConsumed', element: InternalRequisitionConsumed },


  { path: '/item-consumed/', name: 'ItemConsumed', element: ItemConsumed },


  { path: '/petty_request', name: 'PettyRequest', element: PettyRequest },
  { path: '/petty_item_category', name: 'PettyItemCategory', element: PettyItemCategory },
  { path: '/petty_item', name: 'PettyItem', element: PettyItem },
  { path: '/petty-cash', name: 'PettyCash', element: PettyCash },
  { path: '/petty-cash/:id', name: 'PettyCash', element: PettyCash },
  { path: '/petty_cash', name: 'PettyCash', element: PettyCash},
  { path: '/petty_cash/:id', name: 'PettyCashForm', element: PettyCashForm },
  { path: '/petty_cash_detail', name: 'PettyCashDetail', element: PettyCashDetail },


  { path: '/data_upload', name: 'DataUpload', element: DataUpload },
  { path: '/recruiments', name: 'Recruiments', element: Recruiments },
  { path: '/job_description', name: 'JobDescription', element: JobDescription },
  { path: '/RecruimentsAdd', name: 'RecruimentsAdd', element: RecruimentsAdd },

]
export default routes
