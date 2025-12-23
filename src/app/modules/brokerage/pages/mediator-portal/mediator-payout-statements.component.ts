import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

@Component({
    selector       : 'brokerage-mediator-payout-statements',
    templateUrl    : './mediator-payout-statements.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MediatorPayoutStatementsComponent
{
    displayedColumns: string[] = ['statement', 'period', 'amount', 'actions'];

    rows = [
        { id: 'po-2025-11-001', period: '2025-11', amountChf: 21000 },
        { id: 'po-2025-10-002', period: '2025-10', amountChf: 18200 }
    ];
}

