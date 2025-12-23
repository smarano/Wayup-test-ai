import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

@Component({
    selector       : 'brokerage-chart-of-accounts',
    templateUrl    : './chart-of-accounts.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ChartOfAccountsComponent
{
    displayedColumns: string[] = ['number', 'name', 'type', 'actions'];

    accounts = [
        { id: 'acc-1000', code: '1000', name: 'Bank', type: 'Asset' },
        { id: 'acc-1100', code: '1100', name: 'Accounts receivable', type: 'Asset' },
        { id: 'acc-2000', code: '2000', name: 'Accounts payable', type: 'Liability' },
        { id: 'acc-6100', code: '6100', name: 'Office expenses', type: 'Expense' }
    ];
}

