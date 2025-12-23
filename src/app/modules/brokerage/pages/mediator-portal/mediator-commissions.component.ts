import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

@Component({
    selector       : 'brokerage-mediator-commissions',
    templateUrl    : './mediator-commissions.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MediatorCommissionsComponent
{
    displayedColumns: string[] = ['month', 'contract', 'amount', 'status'];

    rows = [
        { month: '2025-11', contract: 'ct-9001', amountChf: 18000, status: 'Received' },
        { month: '2025-12', contract: 'ct-9003', amountChf: 8200, status: 'Expected' }
    ];
}

