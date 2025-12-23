import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

@Component({
    selector       : 'brokerage-admin-dashboard',
    templateUrl    : './admin-dashboard.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AdminDashboardComponent
{
    kpis = {
        totalContractsValueChf     : 12845000,
        totalCommissionsExpectedChf: 812400,
        commissionsReceivedChf     : 524300,
        commissionsPendingChf      : 288100,
        mediatorPaidChf            : 302750
    };

    invoiceStatus = [
        { status: 'Issued', count: 24 },
        { status: 'Paid', count: 18 },
        { status: 'Overdue', count: 6 }
    ];

    alerts = [
        { severity: 'Overdue', title: '6 outgoing invoices overdue', hint: 'Send reminders and verify reference matching.' },
        { severity: 'Pending', title: '3 reconciliations pending', hint: 'Statements uploaded but not fully matched.' },
        { severity: 'Pending', title: '12 commissions expected this month', hint: 'Track agency statements for receipt.' }
    ];

    get receivedPct(): number
    {
        const total = this.kpis.commissionsReceivedChf + this.kpis.commissionsPendingChf;
        return total === 0 ? 0 : Math.round((this.kpis.commissionsReceivedChf / total) * 100);
    }
}

