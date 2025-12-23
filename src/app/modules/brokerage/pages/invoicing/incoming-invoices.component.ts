import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

@Component({
    selector       : 'brokerage-incoming-invoices',
    templateUrl    : './incoming-invoices.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class IncomingInvoicesComponent
{
    ocrPreview = {
        supplier: 'Office Supplies GmbH',
        date    : '2025-12-10',
        amountChf: 420.5,
        reference: 'RF18 0000 0000 0000 0000 0000',
        suggestedAccount: '6100 – Office expenses'
    };
}

