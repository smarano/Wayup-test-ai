import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

type ContractStatus = 'Draft' | 'Pending' | 'Confirmed' | 'Closed';

interface ContractRow
{
    id: string;
    client: string;
    mediator: string;
    category: string;
    agency: string;
    valueChf: number;
    companyCommissionChf: number;
    mediatorCommissionChf: number;
    status: ContractStatus;
}

@Component({
    selector       : 'brokerage-contract-list',
    templateUrl    : './contract-list.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContractListComponent
{
    displayedColumns: string[] = ['id', 'client', 'mediator', 'category', 'agency', 'value', 'company', 'mediatorCommission', 'status', 'actions'];

    rows: ContractRow[] = [
        {
            id: 'ct-9001',
            client: 'S. Müller',
            mediator: 'A. Rossi',
            category: 'Life',
            agency: 'Helvetia',
            valueChf: 250000,
            companyCommissionChf: 75000,
            mediatorCommissionChf: 100000,
            status: 'Confirmed'
        },
        {
            id: 'ct-9002',
            client: 'AlpenTech AG',
            mediator: 'M. Keller',
            category: 'Home',
            agency: 'AXA',
            valueChf: 180000,
            companyCommissionChf: 39600,
            mediatorCommissionChf: 54000,
            status: 'Pending'
        },
        {
            id: 'ct-9003',
            client: 'J. Weber',
            mediator: 'A. Rossi',
            category: 'Auto',
            agency: 'AXA',
            valueChf: 120000,
            companyCommissionChf: 30000,
            mediatorCommissionChf: 42000,
            status: 'Draft'
        }
    ];
}

