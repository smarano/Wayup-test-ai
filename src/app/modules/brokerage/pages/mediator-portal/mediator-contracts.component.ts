import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

@Component({
    selector       : 'brokerage-mediator-contracts',
    templateUrl    : './mediator-contracts.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MediatorContractsComponent
{
    displayedColumns: string[] = ['id', 'client', 'category', 'status', 'actions'];

    rows = [
        { id: 'ct-9003', client: 'J. Weber', category: 'Auto', status: 'Pending' },
        { id: 'ct-9004', client: 'S. Müller', category: 'Home', status: 'Confirmed' }
    ];
}

