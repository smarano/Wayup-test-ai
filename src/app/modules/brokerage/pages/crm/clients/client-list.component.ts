import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

interface ClientRow
{
    id: string;
    name: string;
    type: 'Person' | 'Company';
    status: 'Active' | 'Inactive';
    contracts: number;
    mediator: string;
    updated: string;
}

@Component({
    selector       : 'brokerage-client-list',
    templateUrl    : './client-list.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ClientListComponent
{
    displayedColumns: string[] = ['name', 'type', 'status', 'mediator', 'contracts', 'updated', 'actions'];

    rows: ClientRow[] = [
        { id: 'cl-1001', name: 'S. Müller', type: 'Person', status: 'Active', contracts: 4, mediator: 'A. Rossi', updated: '2025-12-18' },
        { id: 'cl-1002', name: 'AlpenTech AG', type: 'Company', status: 'Active', contracts: 7, mediator: 'M. Keller', updated: '2025-12-17' },
        { id: 'cl-1003', name: 'J. Weber', type: 'Person', status: 'Inactive', contracts: 1, mediator: 'A. Rossi', updated: '2025-11-02' }
    ];
}

