import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
    selector       : 'brokerage-statement-detail',
    templateUrl    : './statement-detail.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class StatementDetailComponent
{
    id: string = this._route.snapshot.paramMap.get('id') || '';

    statement = {
        agency: 'Helvetia',
        period: '2025-11',
        file: 'helvetia-2025-11.xlsx',
        status: 'Partially matched'
    };

    extracted = [
        { contractNumber: 'ct-9001', commissionChf: 18000, status: 'Matched' },
        { contractNumber: 'ct-9002', commissionChf: 12500, status: 'Unmatched' },
        { contractNumber: 'ct-9003', commissionChf: 8200, status: 'Partially matched' }
    ];

    constructor(private _route: ActivatedRoute)
    {
    }
}

