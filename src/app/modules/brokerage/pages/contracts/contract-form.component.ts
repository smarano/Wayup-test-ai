import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
    selector       : 'brokerage-contract-form',
    templateUrl    : './contract-form.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContractFormComponent
{
    id: string | null = this._route.snapshot.paramMap.get('id');
    mode: 'create' | 'edit' = this.id ? 'edit' : 'create';

    // Mocked form values (UI design only)
    form = {
        client  : 'S. Müller',
        mediator: 'A. Rossi',
        category: 'Life',
        agency  : 'Helvetia',
        valueChf: 250000,
        status  : 'Draft'
    };

    // Mocked calculated outputs
    calculated = {
        companyCommissionChf : 75000,
        mediatorCommissionChf: 100000
    };

    constructor(private _route: ActivatedRoute)
    {
    }
}

