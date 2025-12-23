import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

interface MediatorRow
{
    id: string;
    name: string;
    status: 'Enabled' | 'Disabled';
    portalAccess: 'Enabled' | 'Disabled';
    contracts: number;
    commissionOverride: 'Default' | 'Custom';
}

@Component({
    selector       : 'brokerage-mediator-list',
    templateUrl    : './mediator-list.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MediatorListComponent
{
    displayedColumns: string[] = ['name', 'status', 'portal', 'override', 'contracts', 'actions'];

    rows: MediatorRow[] = [
        { id: 'md-2001', name: 'A. Rossi', status: 'Enabled', portalAccess: 'Enabled', contracts: 18, commissionOverride: 'Custom' },
        { id: 'md-2002', name: 'M. Keller', status: 'Enabled', portalAccess: 'Enabled', contracts: 11, commissionOverride: 'Default' },
        { id: 'md-2003', name: 'L. Steiner', status: 'Disabled', portalAccess: 'Disabled', contracts: 2, commissionOverride: 'Default' }
    ];
}

