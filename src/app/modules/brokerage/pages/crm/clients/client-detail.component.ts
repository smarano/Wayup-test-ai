import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
    selector       : 'brokerage-client-detail',
    templateUrl    : './client-detail.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ClientDetailComponent
{
    id: string = this._route.snapshot.paramMap.get('id') || '';

    client = {
        name  : 'S. Müller',
        type  : 'Person',
        status: 'Active',
        phone : '+41 44 000 00 00',
        email : 's.mueller@example.ch',
        address: '8001 Zürich, CH'
    };

    contracts = [
        { id: 'ct-9001', category: 'Life', agency: 'Helvetia', valueChf: 250000, status: 'Confirmed' },
        { id: 'ct-9002', category: 'Home', agency: 'AXA', valueChf: 180000, status: 'Pending' }
    ];

    mediators = [
        { id: 'md-2001', name: 'A. Rossi', status: 'Enabled' }
    ];

    documents = [
        { id: 'doc-1', type: 'Signed contracts', file: 'ct-9001-signed.pdf', linkedTo: 'Contract ct-9001' },
        { id: 'doc-2', type: 'Administrative documents', file: 'id-verification.pdf', linkedTo: 'Client' }
    ];

    constructor(private _route: ActivatedRoute)
    {
    }
}

