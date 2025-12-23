import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

@Component({
    selector       : 'brokerage-customer-dashboard',
    templateUrl    : './customer-dashboard.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class CustomerDashboardComponent
{
    contracts = [
        { id: 'ct-9001', category: 'Life', status: 'Confirmed' },
        { id: 'ct-9004', category: 'Home', status: 'Confirmed' }
    ];

    documents = [
        { file: 'ct-9001-signed.pdf', type: 'Signed contracts' },
        { file: 'policy-life.pdf', type: 'Administrative documents' }
    ];
}

