export interface User
{
    id: string;
    name: string;
    email: string;
    avatar?: string;
    status?: string;
    /**
     * Application role (controls navigation + accessible modules)
     */
    role: 'admin' | 'mediator' | 'customer';
}
