import { Route } from '@angular/router';
import { BrokerageRedirectComponent } from 'app/modules/brokerage/pages/redirect/redirect.component';
import { AdminDashboardComponent } from 'app/modules/brokerage/pages/admin/dashboard/admin-dashboard.component';
import { ClientDetailComponent } from 'app/modules/brokerage/pages/crm/clients/client-detail.component';
import { ClientListComponent } from 'app/modules/brokerage/pages/crm/clients/client-list.component';
import { MediatorDetailComponent } from 'app/modules/brokerage/pages/crm/mediators/mediator-detail.component';
import { MediatorListComponent } from 'app/modules/brokerage/pages/crm/mediators/mediator-list.component';
import { AgencyDetailComponent } from 'app/modules/brokerage/pages/catalog/agencies/agency-detail.component';
import { AgencyListComponent } from 'app/modules/brokerage/pages/catalog/agencies/agency-list.component';
import { CategoryDetailComponent } from 'app/modules/brokerage/pages/catalog/categories/category-detail.component';
import { CategoryListComponent } from 'app/modules/brokerage/pages/catalog/categories/category-list.component';
import { ContractFormComponent } from 'app/modules/brokerage/pages/contracts/contract-form.component';
import { ContractListComponent } from 'app/modules/brokerage/pages/contracts/contract-list.component';
import { CommissionOverviewComponent } from 'app/modules/brokerage/pages/commissions/commission-overview.component';
import { PayoutPreparationComponent } from 'app/modules/brokerage/pages/commissions/payout-preparation.component';
import { StatementDetailComponent } from 'app/modules/brokerage/pages/reconciliation/statement-detail.component';
import { StatementsComponent } from 'app/modules/brokerage/pages/reconciliation/statements.component';
import { DocumentListComponent } from 'app/modules/brokerage/pages/documents/document-list.component';
import { DocumentUploadComponent } from 'app/modules/brokerage/pages/documents/document-upload.component';
import { IncomingInvoicesComponent } from 'app/modules/brokerage/pages/invoicing/incoming-invoices.component';
import { OutgoingInvoicesComponent } from 'app/modules/brokerage/pages/invoicing/outgoing-invoices.component';
import { AccountDetailComponent } from 'app/modules/brokerage/pages/accounting/account-detail.component';
import { ChartOfAccountsComponent } from 'app/modules/brokerage/pages/accounting/chart-of-accounts.component';
import { EmployeeListComponent } from 'app/modules/brokerage/pages/payroll/employee-list.component';
import { PayrollFilesComponent } from 'app/modules/brokerage/pages/payroll/payroll-files.component';
import { PayrollGenerationComponent } from 'app/modules/brokerage/pages/payroll/payroll-generation.component';
import { MediatorCommissionsComponent } from 'app/modules/brokerage/pages/mediator-portal/mediator-commissions.component';
import { MediatorContractUploadComponent } from 'app/modules/brokerage/pages/mediator-portal/mediator-contract-upload.component';
import { MediatorContractsComponent } from 'app/modules/brokerage/pages/mediator-portal/mediator-contracts.component';
import { MediatorDashboardComponent } from 'app/modules/brokerage/pages/mediator-portal/mediator-dashboard.component';
import { MediatorPayoutStatementsComponent } from 'app/modules/brokerage/pages/mediator-portal/mediator-payout-statements.component';
import { CustomerContractDetailComponent } from 'app/modules/brokerage/pages/customer-portal/customer-contract-detail.component';
import { CustomerContractsComponent } from 'app/modules/brokerage/pages/customer-portal/customer-contracts.component';
import { CustomerDashboardComponent } from 'app/modules/brokerage/pages/customer-portal/customer-dashboard.component';
import { CustomerDocumentsComponent } from 'app/modules/brokerage/pages/customer-portal/customer-documents.component';

export const brokerageRoutes: Route[] = [
    { path: '', pathMatch: 'full', component: BrokerageRedirectComponent },

    // Admin / internal operator workspace
    { path: 'admin/dashboard', component: AdminDashboardComponent },
    { path: 'crm/clients', component: ClientListComponent },
    { path: 'crm/clients/:id', component: ClientDetailComponent },
    { path: 'crm/mediators', component: MediatorListComponent },
    { path: 'crm/mediators/:id', component: MediatorDetailComponent },
    { path: 'catalog/categories', component: CategoryListComponent },
    { path: 'catalog/categories/:id', component: CategoryDetailComponent },
    { path: 'catalog/agencies', component: AgencyListComponent },
    { path: 'catalog/agencies/:id', component: AgencyDetailComponent },
    { path: 'contracts', component: ContractListComponent },
    { path: 'contracts/new', component: ContractFormComponent },
    { path: 'contracts/:id', component: ContractFormComponent },
    { path: 'commissions', component: CommissionOverviewComponent },
    { path: 'commissions/payouts', component: PayoutPreparationComponent },
    { path: 'reconciliation/statements', component: StatementsComponent },
    { path: 'reconciliation/statements/:id', component: StatementDetailComponent },
    { path: 'documents', component: DocumentListComponent },
    { path: 'documents/upload', component: DocumentUploadComponent },
    { path: 'invoicing/incoming', component: IncomingInvoicesComponent },
    { path: 'invoicing/outgoing', component: OutgoingInvoicesComponent },
    { path: 'accounting/accounts', component: ChartOfAccountsComponent },
    { path: 'accounting/accounts/:id', component: AccountDetailComponent },
    { path: 'payroll/employees', component: EmployeeListComponent },
    { path: 'payroll/generate', component: PayrollGenerationComponent },
    { path: 'payroll/files', component: PayrollFilesComponent },

    // Mediator portal
    { path: 'mediator/dashboard', component: MediatorDashboardComponent },
    { path: 'mediator/contracts', component: MediatorContractsComponent },
    { path: 'mediator/contracts/upload', component: MediatorContractUploadComponent },
    { path: 'mediator/commissions', component: MediatorCommissionsComponent },
    { path: 'mediator/payouts', component: MediatorPayoutStatementsComponent },

    // Customer portal
    { path: 'customer/dashboard', component: CustomerDashboardComponent },
    { path: 'customer/contracts', component: CustomerContractsComponent },
    { path: 'customer/contracts/:id', component: CustomerContractDetailComponent },
    { path: 'customer/documents', component: CustomerDocumentsComponent },

    { path: '**', redirectTo: '' }
];

