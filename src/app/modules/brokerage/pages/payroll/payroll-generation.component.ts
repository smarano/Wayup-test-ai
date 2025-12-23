import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

@Component({
    selector       : 'brokerage-payroll-generation',
    templateUrl    : './payroll-generation.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class PayrollGenerationComponent
{
    template = {
        name: 'Payroll template 2025 (Excel)',
        file: 'payroll-template-2025.xlsx'
    };

    mapping = [
        { source: 'Employee name', target: 'Sheet1!B2' },
        { source: 'Hours (hourly)', target: 'Sheet1!D2' },
        { source: 'Base salary (fixed)', target: 'Sheet1!E2' }
    ];
}

