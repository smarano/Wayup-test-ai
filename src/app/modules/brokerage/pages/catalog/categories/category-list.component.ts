import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

@Component({
    selector       : 'brokerage-category-list',
    templateUrl    : './category-list.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class CategoryListComponent
{
    displayedColumns: string[] = ['name', 'defaultCompanyPct', 'defaultMediatorPct', 'status', 'actions'];

    rows = [
        { id: 'cat-auto', name: 'Auto', defaultCompanyPct: 25, defaultMediatorPct: 35, status: 'Active' },
        { id: 'cat-home', name: 'Home', defaultCompanyPct: 22, defaultMediatorPct: 30, status: 'Active' },
        { id: 'cat-life', name: 'Life', defaultCompanyPct: 30, defaultMediatorPct: 40, status: 'Active' }
    ];
}

