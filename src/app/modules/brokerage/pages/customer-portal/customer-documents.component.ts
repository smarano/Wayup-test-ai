import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

@Component({
    selector       : 'brokerage-customer-documents',
    templateUrl    : './customer-documents.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class CustomerDocumentsComponent
{
    displayedColumns: string[] = ['type', 'file', 'actions'];

    rows = [
        { type: 'Signed contracts', file: 'ct-9001-signed.pdf' },
        { type: 'Administrative documents', file: 'policy-life.pdf' }
    ];
}

