import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
    selector       : 'brokerage-agency-detail',
    templateUrl    : './agency-detail.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AgencyDetailComponent
{
    id: string = this._route.snapshot.paramMap.get('id') || '';

    agency = {
        name: 'Helvetia',
        status: 'Active'
    };

    categoryRules = [
        { category: 'Home', companyPct: 22 },
        { category: 'Life', companyPct: 30 }
    ];

    constructor(private _route: ActivatedRoute)
    {
    }
}

