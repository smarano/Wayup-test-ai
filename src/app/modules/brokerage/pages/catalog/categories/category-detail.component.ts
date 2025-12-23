import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
    selector       : 'brokerage-category-detail',
    templateUrl    : './category-detail.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class CategoryDetailComponent
{
    id: string = this._route.snapshot.paramMap.get('id') || '';

    category = {
        name: 'Life',
        status: 'Active',
        defaultCompanyPct: 30,
        defaultMediatorPct: 40
    };

    constructor(private _route: ActivatedRoute)
    {
    }
}

