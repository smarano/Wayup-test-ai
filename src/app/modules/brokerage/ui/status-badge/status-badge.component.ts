import { ChangeDetectionStrategy, Component, Input, ViewEncapsulation } from '@angular/core';

@Component({
    selector       : 'brokerage-status-badge',
    templateUrl    : './status-badge.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class StatusBadgeComponent
{
    @Input() status: string = '';

    get classes(): string
    {
        const s = (this.status || '').toLowerCase();

        // Common lifecycle statuses used across the suite
        if ( ['active', 'confirmed', 'paid', 'received', 'matched', 'enabled', 'online'].includes(s) )
        {
            return 'bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-200';
        }

        if ( ['pending', 'expected', 'earned', 'partially matched'].includes(s) )
        {
            return 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-200';
        }

        if ( ['draft'].includes(s) )
        {
            return 'bg-gray-100 text-gray-700 dark:bg-gray-500/20 dark:text-gray-200';
        }

        if ( ['overdue', 'unmatched', 'disabled', 'inactive'].includes(s) )
        {
            return 'bg-red-100 text-red-800 dark:bg-red-500/20 dark:text-red-200';
        }

        if ( ['closed'].includes(s) )
        {
            return 'bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-200';
        }

        return 'bg-gray-100 text-gray-700 dark:bg-gray-500/20 dark:text-gray-200';
    }
}

