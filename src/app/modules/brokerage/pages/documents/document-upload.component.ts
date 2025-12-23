import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

@Component({
    selector       : 'brokerage-document-upload',
    templateUrl    : './document-upload.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class DocumentUploadComponent
{
    linkTo = {
        entityType: 'Contract',
        entityId: 'ct-9001',
        documentType: 'Signed contracts'
    };
}

