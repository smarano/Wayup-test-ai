import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTooltipModule } from '@angular/material/tooltip';
import { SharedModule } from 'app/shared/shared.module';
import { brokerageRoutes } from 'app/modules/brokerage/brokerage.routing';

import { BrokerageRedirectComponent } from 'app/modules/brokerage/pages/redirect/redirect.component';
import { AdminDashboardComponent } from 'app/modules/brokerage/pages/admin/dashboard/admin-dashboard.component';
import { ClientListComponent } from 'app/modules/brokerage/pages/crm/clients/client-list.component';
import { ClientDetailComponent } from 'app/modules/brokerage/pages/crm/clients/client-detail.component';
import { MediatorListComponent } from 'app/modules/brokerage/pages/crm/mediators/mediator-list.component';
import { MediatorDetailComponent } from 'app/modules/brokerage/pages/crm/mediators/mediator-detail.component';
import { CategoryListComponent } from 'app/modules/brokerage/pages/catalog/categories/category-list.component';
import { CategoryDetailComponent } from 'app/modules/brokerage/pages/catalog/categories/category-detail.component';
import { AgencyListComponent } from 'app/modules/brokerage/pages/catalog/agencies/agency-list.component';
import { AgencyDetailComponent } from 'app/modules/brokerage/pages/catalog/agencies/agency-detail.component';
import { ContractListComponent } from 'app/modules/brokerage/pages/contracts/contract-list.component';
import { ContractFormComponent } from 'app/modules/brokerage/pages/contracts/contract-form.component';
import { CommissionOverviewComponent } from 'app/modules/brokerage/pages/commissions/commission-overview.component';
import { PayoutPreparationComponent } from 'app/modules/brokerage/pages/commissions/payout-preparation.component';
import { StatementsComponent } from 'app/modules/brokerage/pages/reconciliation/statements.component';
import { StatementDetailComponent } from 'app/modules/brokerage/pages/reconciliation/statement-detail.component';
import { DocumentListComponent } from 'app/modules/brokerage/pages/documents/document-list.component';
import { DocumentUploadComponent } from 'app/modules/brokerage/pages/documents/document-upload.component';
import { IncomingInvoicesComponent } from 'app/modules/brokerage/pages/invoicing/incoming-invoices.component';
import { OutgoingInvoicesComponent } from 'app/modules/brokerage/pages/invoicing/outgoing-invoices.component';
import { ChartOfAccountsComponent } from 'app/modules/brokerage/pages/accounting/chart-of-accounts.component';
import { AccountDetailComponent } from 'app/modules/brokerage/pages/accounting/account-detail.component';
import { EmployeeListComponent } from 'app/modules/brokerage/pages/payroll/employee-list.component';
import { PayrollGenerationComponent } from 'app/modules/brokerage/pages/payroll/payroll-generation.component';
import { PayrollFilesComponent } from 'app/modules/brokerage/pages/payroll/payroll-files.component';
import { MediatorDashboardComponent } from 'app/modules/brokerage/pages/mediator-portal/mediator-dashboard.component';
import { MediatorContractsComponent } from 'app/modules/brokerage/pages/mediator-portal/mediator-contracts.component';
import { MediatorContractUploadComponent } from 'app/modules/brokerage/pages/mediator-portal/mediator-contract-upload.component';
import { MediatorCommissionsComponent } from 'app/modules/brokerage/pages/mediator-portal/mediator-commissions.component';
import { MediatorPayoutStatementsComponent } from 'app/modules/brokerage/pages/mediator-portal/mediator-payout-statements.component';
import { CustomerDashboardComponent } from 'app/modules/brokerage/pages/customer-portal/customer-dashboard.component';
import { CustomerContractsComponent } from 'app/modules/brokerage/pages/customer-portal/customer-contracts.component';
import { CustomerContractDetailComponent } from 'app/modules/brokerage/pages/customer-portal/customer-contract-detail.component';
import { CustomerDocumentsComponent } from 'app/modules/brokerage/pages/customer-portal/customer-documents.component';

import { StatusBadgeComponent } from 'app/modules/brokerage/ui/status-badge/status-badge.component';

@NgModule({
    declarations: [
        BrokerageRedirectComponent,
        StatusBadgeComponent,

        AdminDashboardComponent,

        ClientListComponent,
        ClientDetailComponent,
        MediatorListComponent,
        MediatorDetailComponent,

        CategoryListComponent,
        CategoryDetailComponent,
        AgencyListComponent,
        AgencyDetailComponent,

        ContractListComponent,
        ContractFormComponent,

        CommissionOverviewComponent,
        PayoutPreparationComponent,

        StatementsComponent,
        StatementDetailComponent,

        DocumentListComponent,
        DocumentUploadComponent,

        IncomingInvoicesComponent,
        OutgoingInvoicesComponent,

        ChartOfAccountsComponent,
        AccountDetailComponent,

        EmployeeListComponent,
        PayrollGenerationComponent,
        PayrollFilesComponent,

        MediatorDashboardComponent,
        MediatorContractsComponent,
        MediatorContractUploadComponent,
        MediatorCommissionsComponent,
        MediatorPayoutStatementsComponent,

        CustomerDashboardComponent,
        CustomerContractsComponent,
        CustomerContractDetailComponent,
        CustomerDocumentsComponent
    ],
    imports: [
        RouterModule.forChild(brokerageRoutes),

        MatButtonModule,
        MatCardModule,
        MatCheckboxModule,
        MatChipsModule,
        MatDividerModule,
        MatFormFieldModule,
        MatIconModule,
        MatInputModule,
        MatMenuModule,
        MatProgressBarModule,
        MatSelectModule,
        MatSortModule,
        MatTableModule,
        MatTabsModule,
        MatTooltipModule,

        SharedModule
    ]
})
export class BrokerageModule
{
}

