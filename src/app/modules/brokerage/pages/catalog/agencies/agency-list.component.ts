import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

@Component({
    selector       : 'brokerage-agency-list',
    templateUrl    : './agency-list.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AgencyListComponent
{
    displayedColumns: string[] = ['name', 'categories', 'status', 'actions'];

    rows = [
        { id: 'ag-axa', name: 'AXA', categories: ['Auto', 'Home'], status: 'Active' },
        { id: 'ag-helvetia', name: 'Helvetia', categories: ['Life', 'Home'], status: 'Active' },
        { id: 'ag-swisslife', name: 'Swiss Life', categories: ['Life'], status: 'Active' }
    ];
}

