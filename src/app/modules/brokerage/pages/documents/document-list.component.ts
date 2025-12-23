import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

@Component({
    selector       : 'brokerage-document-list',
    templateUrl    : './document-list.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class DocumentListComponent
{
    displayedColumns: string[] = ['type', 'file', 'linked', 'updated', 'actions'];

    rows = [
        { id: 'doc-1', type: 'Signed contracts', file: 'ct-9001-signed.pdf', linked: 'Contract ct-9001', updated: '2025-12-18' },
        { id: 'doc-2', type: 'Agency reports', file: 'axa-statement-2025-11.pdf', linked: 'Agency AXA', updated: '2025-12-05' },
        { id: 'doc-3', type: 'Administrative documents', file: 'customer-onboarding.pdf', linked: 'Client AlpenTech AG', updated: '2025-11-29' }
    ];
}

