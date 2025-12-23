import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

type InvoiceStatus = 'Issued' | 'Paid' | 'Overdue';

interface OutgoingInvoiceRow
{
    id: string;
    invoiceNumber: string;
    client: string;
    amountChf: number;
    status: InvoiceStatus;
    reference: string;
}

@Component({
    selector       : 'brokerage-outgoing-invoices',
    templateUrl    : './outgoing-invoices.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class OutgoingInvoicesComponent
{
    displayedColumns: string[] = ['invoiceNumber', 'client', 'amount', 'status', 'actions'];

    invoices: OutgoingInvoiceRow[] = [
        { id: 'inv-1', invoiceNumber: 'INV-2025-101', client: 'AlpenTech AG', amountChf: 2500, status: 'Issued', reference: 'RF28 1234 5678 9012 3456 7890' },
        { id: 'inv-2', invoiceNumber: 'INV-2025-099', client: 'S. Müller', amountChf: 650, status: 'Paid', reference: 'RF28 0000 1111 2222 3333 4444' },
        { id: 'inv-3', invoiceNumber: 'INV-2025-097', client: 'J. Weber', amountChf: 1200, status: 'Overdue', reference: 'RF28 9999 8888 7777 6666 5555' }
    ];
}

