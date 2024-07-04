
import Enums from './Enums';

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
        Id: 1,
        Icon: require('../assets/Icons/audit.png'),
        Module: 'audit',
        Path: '',
        Title: 'Audits',
        Role: [
          Enums.USER_TYPE.CONTRACTOR,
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
        data: [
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
          },
          {
            Id: 2,
            Path: 'AUDITList',
            Icon: require('../assets/Icons/draft.png'),
            Module: 'draft',
            Title: 'Draft Audit',
            AdditionalData: Enums.AUDIT_LIST_TYPE.OFFLINE_ENTRY,
            Access: [
              Enums.USER_TYPE.Employee,
              Enums.USER_TYPE.PMC,
              Enums.USER_TYPE.Employee,
              Enums.USER_TYPE.AuditTeam,
            ],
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
        data: [
         
          
          {
            Id: 2,
            Path: 'NCList',
            Icon: require('../assets/Icons/draft.png'),
            Module: 'draft',
            Title: 'Draft NC',
            AdditionalData: Enums.NC_LIST_TYPE.OFFLINE_ENTRY,
            Access: [
              Enums.USER_TYPE.Employee,
              Enums.USER_TYPE.PMC,
              Enums.USER_TYPE.Employee,
            ],
          },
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
   
  ];