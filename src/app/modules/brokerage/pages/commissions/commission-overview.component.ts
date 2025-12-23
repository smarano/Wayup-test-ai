import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

type CommissionStatus = 'Expected' | 'Earned' | 'Received' | 'Paid';

interface CommissionRow
{
    month: string;
    mediator: string;
    contract: string;
    amountChf: number;
    status: CommissionStatus;
}

@Component({
    selector       : 'brokerage-commission-overview',
    templateUrl    : './commission-overview.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class CommissionOverviewComponent
{
    displayedColumns: string[] = ['month', 'mediator', 'contract', 'amount', 'status', 'actions'];

    rows: CommissionRow[] = [
        { month: '2025-11', mediator: 'A. Rossi', contract: 'ct-9001', amountChf: 18000, status: 'Received' },
        { month: '2025-11', mediator: 'M. Keller', contract: 'ct-9002', amountChf: 12500, status: 'Earned' },
        { month: '2025-12', mediator: 'A. Rossi', contract: 'ct-9003', amountChf: 8200, status: 'Expected' },
        { month: '2025-10', mediator: 'A. Rossi', contract: 'ct-8991', amountChf: 21000, status: 'Paid' }
    ];
}

