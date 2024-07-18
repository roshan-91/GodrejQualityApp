import Enums from './Enums'

const allRole = [
  Enums.USER_TYPE.CONTRACTOR,
  Enums.USER_TYPE.Employee,
  Enums.USER_TYPE.PMC,
  Enums.USER_TYPE.QualityTeam,
]
const allEmployeeRole = [
  Enums.EMPLOYEE_ROlE.SUPER_ADMIN,
  Enums.EMPLOYEE_ROlE.USER_ADMIN,
  Enums.EMPLOYEE_ROlE.RO_USER,
  Enums.EMPLOYEE_ROlE.HO_USER,
  Enums.EMPLOYEE_ROlE.CONTRACTOR_USER,
  Enums.EMPLOYEE_ROlE.GPL_PMC_USER,

  Enums.EMPLOYEE_ROlE.PD,
  Enums.EMPLOYEE_ROlE.ZQH,
  Enums.EMPLOYEE_ROlE.CORP_AUDIT_TEAM,
  Enums.EMPLOYEE_ROlE.SQH,
]

export const mobileDbData = [
  {
    Id: 0,
    Icon: require('../assets/Icons/cc.png'),
    Module: 'wir',
    Path: '',
    Title: 'Work Inspection',
    Role: allRole,
    EmployeeRole: allEmployeeRole,

    SubItems: [
     
      {
        Id: 3,
        Path: 'WIRList',
        Icon: require('../assets/Icons/reject.png'),
        Module: 'reject',
        Title: 'Rejected WIR List',
        AdditionalData: Enums.WIR_LIST_TYPE.REJECTED_CONTRACTOR,
        Access: [Enums.USER_TYPE.CONTRACTOR],
        FunctionName: 'WIRRejectedCount',
      },
      {
        Id: 4,
        Path: 'WIRList',
        Icon: require('../assets/Icons/pending.png'),
        Module: 'pending',
        Title: 'Pending Inspection List',
        AdditionalData: Enums.WIR_LIST_TYPE.PENDING_VERIFICATION_PMC,
        Access: [
          Enums.USER_TYPE.Employee,
          Enums.USER_TYPE.PMC,
          Enums.USER_TYPE.Employee,
        ],
        FunctionName: 'WIRPendingInspectionCount',
      },

      {
        Id: 5,
        Path: 'WIRList',
        Icon: require('../assets/Icons/pending.png'),
        Module: 'pending',
        Title: 'Approval Pending WIR List',
        AdditionalData: Enums.WIR_LIST_TYPE.QA_APPROVAL_PENDING,
        Access: [Enums.USER_TYPE.QualityTeam],
        FunctionName: 'WIRPendingQAApproveCount',
      },
    ],
  },

  {
    Id: 1,
    Icon: require('../assets/Icons/audit.png'),
    Module: 'audit',
    Path: '',
    Title: 'Audits',
    Role: [

      Enums.USER_TYPE.Employee,
      Enums.USER_TYPE.PMC,
      Enums.USER_TYPE.QualityTeam,
      Enums.USER_TYPE.AuditTeam,
    ],
    EmployeeRole: [
      Enums.EMPLOYEE_ROlE.SUPER_ADMIN,
      Enums.EMPLOYEE_ROlE.USER_ADMIN,
      Enums.EMPLOYEE_ROlE.RO_USER,
      Enums.EMPLOYEE_ROlE.HO_USER,
      Enums.EMPLOYEE_ROlE.CONTRACTOR_USER,
      Enums.EMPLOYEE_ROlE.GPL_PMC_USER,

      Enums.EMPLOYEE_ROlE.PD,
      Enums.EMPLOYEE_ROlE.ZQH,
      Enums.EMPLOYEE_ROlE.CORP_AUDIT_TEAM,
      Enums.EMPLOYEE_ROlE.SQH,
      Enums.EMPLOYEE_ROlE.EXTERNAL_AUDIT,
    ],
    SubItems: [
      {
        Id: 1,
        // Path: 'AUDITNew',
        Path: 'UPCOMINGAudit',
        Icon: require('../assets/Icons/new.png'),
        Module: 'new',
        Title: 'Audit Planner',
        AdditionalData: Enums.AUDIT_LIST_TYPE.UPCOMING_AUDIT,
        Access: [
          Enums.USER_TYPE.Employee,
          Enums.USER_TYPE.PMC,
          Enums.USER_TYPE.Employee,
          Enums.USER_TYPE.AuditTeam,
        ],
        FunctionName: 'AuditPlannerCount'
      },
     
    ],
  },
  {
    Id: 2,
    Icon: require('../assets/Icons/nc.png'),
    Module: 'nc',
    Path: '',
    Title: 'Non Compliance',
    Role: allRole,
    EmployeeRole: allEmployeeRole,
    SubItems: [
      
      {
        Id: 3,
        Path: 'NCList',
        Icon: require('../assets/Icons/pending.png'),
        Module: 'pending',
        Title: 'Pending Actions',
        AdditionalData: Enums.NC_LIST_TYPE.PENDING_VERIFICATION_PMC,
        Access: [
          Enums.USER_TYPE.Employee,
          Enums.USER_TYPE.PMC,
          Enums.USER_TYPE.Employee,
        ],
        FunctionName: 'NCPendingInspectionCount',
      },
      {
        Id: 4,
        Path: 'NCList',
        Icon: require('../assets/Icons/pending.png'),
        Module: 'pending',
        Title: 'NC pending List',
        AdditionalData: Enums.NC_LIST_TYPE.PENDING_ENTRY_CONTRACTOR,
        Access: [Enums.USER_TYPE.CONTRACTOR],
        FunctionName: 'NCPendingCount',
      },
      {
        Id: 5,
        Path: 'NCList',
        Icon: require('../assets/Icons/reject.png'),
        Module: 'reject',
        Title: 'Rejected NC List',
        AdditionalData: Enums.NC_LIST_TYPE.REJECTED_CONTRACTOR,
        Access: [Enums.USER_TYPE.CONTRACTOR],
        FunctionName: 'NCRejectedCount',
      },

      {
        Id: 5,
        Path: 'NCList',
        Icon: require('../assets/Icons/download.png'),
        Module: 'download',
        Title: 'Approval Pending NC List',
        AdditionalData: Enums.NC_LIST_TYPE.QA_APPROVAL_PENDING,
        Access: [Enums.USER_TYPE.QualityTeam],
        FunctionName: 'NCPendingQAApproveCount',
      },
    ],
  },
  {
    Id: 7,
    Icon: require('../assets/Icons/cc.png'),
    Module: 'qhour',
    Path: '',
    Title: 'Q-Hour Non Compliance',
    Role: allRole,
    EmployeeRole: allEmployeeRole,
    SubItems: [
      
      {
        Id: 3,
        Path: 'PMCheckFailedList',
        Icon: require('../assets/Icons/pending.png'),
        Module: 'pending',
        Title: 'Q-Hour Pending Actions',
        AdditionalData: Enums.NC_LIST_TYPE.PENDING_VERIFICATION_PMC,
        Access: [
          Enums.USER_TYPE.Employee,
          Enums.USER_TYPE.PMC,
          Enums.USER_TYPE.Employee,
        ],
        FunctionName: 'PmcheckFailedPendingInspectionCount',
      },
      {
        Id: 4,
        Path: 'PMCheckFailedList',
        Icon: require('../assets/Icons/pending.png'),
        Module: 'pending',
        Title: 'Q-Hour pending List',
        AdditionalData: Enums.NC_LIST_TYPE.PENDING_ENTRY_CONTRACTOR,
        Access: [Enums.USER_TYPE.CONTRACTOR],
        FunctionName: 'PmcheckFailedPendingCount',
      },
      {
        Id: 5,
        Path: 'PMCheckFailedList',
        Icon: require('../assets/Icons/reject.png'),
        Module: 'reject',
        Title: 'Rejected Q-Hour List',
        AdditionalData: Enums.NC_LIST_TYPE.REJECTED_CONTRACTOR,
        Access: [Enums.USER_TYPE.CONTRACTOR],
        FunctionName: 'PmcheckFailedRejectedCount',
      },
      
      
    ],
  },
  {
    Id: 3,
    Icon: require('../assets/Icons/snag.png'),
    Module: 'snag',
    Path: '',
    Title: 'Snag',
    Role: allRole,
    EmployeeRole: allEmployeeRole,
    SubItems: [
    
      {
        Id: 3,
        Path: 'SNAGGINGList',
        Icon: require('../assets/Icons/pending.png'),
        Module: 'pending',
        Title: 'Snag pending List',
        AdditionalData: Enums.SNAGGING_LIST_TYPE.DOWNLOADED_CONTRACTOR,
        Access: [Enums.USER_TYPE.CONTRACTOR],
        FunctionName: 'SnaggingPendingCount',
      },
      {
        Id: 4,
        Path: 'SNAGGINGList',
        Icon: require('../assets/Icons/reject.png'),
        Module: 'reject',
        Title: 'Rejected Snag List',
        AdditionalData: Enums.SNAGGING_LIST_TYPE.REJECTED_CONTRACTOR,
        Access: [Enums.USER_TYPE.CONTRACTOR],
        FunctionName: 'SnaggingRejectedCount',
      },
      {
        Id: 5,
        Path: 'SNAGGINGList',
        Icon: require('../assets/Icons/pending.png'),
        Module: 'pending',
        Title: 'Pending Inspection List',
        AdditionalData: Enums.SNAGGING_LIST_TYPE.PENDING_VERIFICATION_PMC,
        Access: [
          Enums.USER_TYPE.Employee,
          Enums.USER_TYPE.PMC,
          Enums.USER_TYPE.Employee,
        ],
        FunctionName: 'SnaggingPendingInspectionCount',
      },
      
    
    ],
  },
  
      
     
    
  
]
