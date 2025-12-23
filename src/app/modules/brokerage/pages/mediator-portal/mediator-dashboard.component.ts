import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

@Component({
    selector       : 'brokerage-mediator-dashboard',
    templateUrl    : './mediator-dashboard.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MediatorDashboardComponent
{
    month = '2025-12';

    summary = {
        earnedChf: 26400,
        paidChf: 18000,
        pendingChf: 8400
    };

    contracts = [
        { id: 'ct-9003', client: 'J. Weber', category: 'Auto', status: 'Pending' },
        { id: 'ct-9004', client: 'S. Müller', category: 'Home', status: 'Confirmed' }
    ];

    get paidPct(): number
    {
        const total = this.summary.paidChf + this.summary.pendingChf;
        return total === 0 ? 0 : Math.round((this.summary.paidChf / total) * 100);
    }
}

