import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
    selector       : 'brokerage-mediator-detail',
    templateUrl    : './mediator-detail.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MediatorDetailComponent
{
    id: string = this._route.snapshot.paramMap.get('id') || '';

    mediator = {
        name        : 'A. Rossi',
        email       : 'a.rossi@mediator.ch',
        phone       : '+41 79 000 00 00',
        status      : 'Enabled',
        portalAccess: 'Enabled'
    };

    commissionOverrides = [
        { category: 'Auto', mediatorPct: 35, note: 'Top performer override' },
        { category: 'Life', mediatorPct: 40, note: 'Complex products bonus' }
    ];

    contracts = [
        { id: 'ct-9011', client: 'AlpenTech AG', category: 'Auto', valueChf: 120000, status: 'Confirmed' },
        { id: 'ct-9012', client: 'S. Müller', category: 'Life', valueChf: 250000, status: 'Pending' }
    ];

    commissionHistory = [
        { month: '2025-10', earnedChf: 18200, receivedChf: 15500, paidChf: 12000, status: 'Pending' },
        { month: '2025-11', earnedChf: 21000, receivedChf: 21000, paidChf: 21000, status: 'Paid' }
    ];

    constructor(private _route: ActivatedRoute)
    {
    }
}

