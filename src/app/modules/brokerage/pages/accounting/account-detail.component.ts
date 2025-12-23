import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
    selector       : 'brokerage-account-detail',
    templateUrl    : './account-detail.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AccountDetailComponent
{
    id: string = this._route.snapshot.paramMap.get('id') || '';

    account = {
        code: '6100',
        name: 'Office expenses'
    };

    linkedInvoices = [
        { invoiceNumber: 'BILL-2025-44', supplier: 'Office Supplies GmbH', amountChf: 420.5 },
        { invoiceNumber: 'BILL-2025-41', supplier: 'Telecom AG', amountChf: 199.0 }
    ];

    movements = [
        { date: '2025-12-10', text: 'BILL-2025-44', debitChf: 420.5, creditChf: 0 },
        { date: '2025-12-01', text: 'BILL-2025-41', debitChf: 199.0, creditChf: 0 }
    ];

    constructor(private _route: ActivatedRoute)
    {
    }
}

