import { ChangeDetectionStrategy, Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Router } from '@angular/router';
import { take } from 'rxjs/operators';
import { UserService } from 'app/core/user/user.service';

@Component({
    selector       : 'brokerage-redirect',
    templateUrl    : './redirect.component.html',
    encapsulation  : ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class BrokerageRedirectComponent implements OnInit
{
    constructor(
        private _router: Router,
        private _userService: UserService
    )
    {
    }

    ngOnInit(): void
    {
        this._userService.user$
            .pipe(take(1))
            .subscribe((user) => {
                const target =
                    user.role === 'admin'
                        ? '/brokerage/admin/dashboard'
                        : user.role === 'mediator'
                            ? '/brokerage/mediator/dashboard'
                            : '/brokerage/customer/dashboard';

                this._router.navigateByUrl(target);
            });
    }
}

