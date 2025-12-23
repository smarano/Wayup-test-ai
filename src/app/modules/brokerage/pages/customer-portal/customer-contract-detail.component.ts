import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
    selector       : 'brokerage-customer-contract-detail',
    templateUrl    : './customer-contract-detail.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class CustomerContractDetailComponent
{
    id: string = this._route.snapshot.paramMap.get('id') || '';

    contract = {
        category: 'Life',
        agency: 'Helvetia',
        status: 'Confirmed'
    };

    documents = [
        { file: 'ct-9001-signed.pdf', type: 'Signed contracts' },
        { file: 'policy-life.pdf', type: 'Administrative documents' }
    ];

    constructor(private _route: ActivatedRoute)
    {
    }
}

