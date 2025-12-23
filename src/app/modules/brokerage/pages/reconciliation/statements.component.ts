import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

@Component({
    selector       : 'brokerage-statements',
    templateUrl    : './statements.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class StatementsComponent
{
    displayedColumns: string[] = ['agency', 'period', 'file', 'status', 'actions'];

    rows = [
        { id: 'st-001', agency: 'AXA', period: '2025-11', file: 'axa-statement-2025-11.pdf', status: 'Matched' },
        { id: 'st-002', agency: 'Helvetia', period: '2025-11', file: 'helvetia-2025-11.xlsx', status: 'Partially matched' },
        { id: 'st-003', agency: 'Swiss Life', period: '2025-10', file: 'swisslife-2025-10.pdf', status: 'Unmatched' }
    ];
}

