import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

@Component({
    selector       : 'brokerage-payroll-files',
    templateUrl    : './payroll-files.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class PayrollFilesComponent
{
    displayedColumns: string[] = ['period', 'file', 'generatedAt', 'actions'];

    rows = [
        { id: 'pf-1', period: '2025-11', file: 'payroll-2025-11.xlsx', generatedAt: '2025-12-01 09:12' },
        { id: 'pf-2', period: '2025-10', file: 'payroll-2025-10.xlsx', generatedAt: '2025-11-01 09:10' }
    ];
}

