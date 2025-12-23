import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

@Component({
    selector       : 'brokerage-payout-preparation',
    templateUrl    : './payout-preparation.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class PayoutPreparationComponent
{
    mediator = 'A. Rossi';

    rows = [
        { id: 'com-1', contract: 'ct-9001', month: '2025-11', amountChf: 18000, agencyPaid: 'Received', selected: true },
        { id: 'com-2', contract: 'ct-9003', month: '2025-12', amountChf: 8200, agencyPaid: 'Expected', selected: true }
    ];

    get selectedTotalChf(): number
    {
        return this.rows.filter(r => r.selected).reduce((sum, r) => sum + r.amountChf, 0);
    }
}

