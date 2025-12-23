import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

@Component({
    selector       : 'brokerage-employee-list',
    templateUrl    : './employee-list.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class EmployeeListComponent
{
    displayedColumns: string[] = ['name', 'type', 'status', 'actions'];

    rows = [
        { id: 'emp-1', name: 'N. Meier', type: 'Fixed', status: 'Active' },
        { id: 'emp-2', name: 'P. Schmid', type: 'Hourly', status: 'Active' }
    ];
}

