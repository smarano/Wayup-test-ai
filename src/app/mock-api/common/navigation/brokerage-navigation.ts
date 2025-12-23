/* eslint-disable */
import { FuseNavigationItem } from '@fuse/components/navigation';

export type BrokerageRole = 'admin' | 'mediator' | 'customer';

export function getBrokerageNavigation(role: BrokerageRole): FuseNavigationItem[]
{
    const brand: FuseNavigationItem = {
        id      : 'brokerage',
        title   : 'Brokerage Suite',
        subtitle: 'Swiss financial & insurance brokerage',
        type    : 'group',
        icon    : 'heroicons_outline:office-building',
        children: []
    };

    if ( role === 'admin' )
    {
        brand.children = [
            {
                id      : 'brokerage.dashboard',
                title   : 'Dashboard',
                subtitle: 'KPIs, cashflow, alerts',
                type    : 'group',
                icon    : 'heroicons_outline:home',
                children: [
                    {
                        id   : 'brokerage.admin.dashboard',
                        title: 'Overview',
                        type : 'basic',
                        icon : 'heroicons_outline:chart-bar',
                        link : '/brokerage/admin/dashboard'
                    },
                    {
                        id   : 'brokerage.admin.alerts',
                        title: 'Alerts',
                        type : 'basic',
                        icon : 'heroicons_outline:exclamation',
                        link : '/brokerage/admin/dashboard',
                        badge: { title: '3', classes: 'bg-red-600 text-white' }
                    }
                ]
            },
            {
                id      : 'brokerage.crm',
                title   : 'CRM',
                subtitle: 'Clients & mediators',
                type    : 'group',
                icon    : 'heroicons_outline:user-group',
                children: [
                    {
                        id   : 'brokerage.crm.clients',
                        title: 'Clients',
                        type : 'basic',
                        icon : 'heroicons_outline:users',
                        link : '/brokerage/crm/clients'
                    },
                    {
                        id   : 'brokerage.crm.mediators',
                        title: 'Mediators',
                        type : 'basic',
                        icon : 'heroicons_outline:badge-check',
                        link : '/brokerage/crm/mediators'
                    }
                ]
            },
            {
                id      : 'brokerage.catalog',
                title   : 'Products & Agencies',
                subtitle: 'Categories, agencies, % rules',
                type    : 'group',
                icon    : 'heroicons_outline:collection',
                children: [
                    {
                        id   : 'brokerage.catalog.categories',
                        title: 'Product categories',
                        type : 'basic',
                        icon : 'heroicons_outline:tag',
                        link : '/brokerage/catalog/categories'
                    },
                    {
                        id   : 'brokerage.catalog.agencies',
                        title: 'Agencies',
                        type : 'basic',
                        icon : 'heroicons_outline:briefcase',
                        link : '/brokerage/catalog/agencies'
                    }
                ]
            },
            {
                id      : 'brokerage.contracts',
                title   : 'Contracts',
                subtitle: 'Pipeline & lifecycle',
                type    : 'group',
                icon    : 'heroicons_outline:document-text',
                children: [
                    {
                        id   : 'brokerage.contracts.list',
                        title: 'Contract list',
                        type : 'basic',
                        icon : 'heroicons_outline:view-list',
                        link : '/brokerage/contracts'
                    },
                    {
                        id   : 'brokerage.contracts.create',
                        title: 'Create contract',
                        type : 'basic',
                        icon : 'heroicons_outline:plus',
                        link : '/brokerage/contracts/new'
                    }
                ]
            },
            {
                id      : 'brokerage.commissions',
                title   : 'Commissions & Payments',
                subtitle: 'Expected → received → paid',
                type    : 'group',
                icon    : 'heroicons_outline:cash',
                children: [
                    {
                        id   : 'brokerage.commissions.overview',
                        title: 'Commission overview',
                        type : 'basic',
                        icon : 'heroicons_outline:table',
                        link : '/brokerage/commissions'
                    },
                    {
                        id   : 'brokerage.commissions.payouts',
                        title: 'Mediator payouts',
                        type : 'basic',
                        icon : 'heroicons_outline:clipboard-list',
                        link : '/brokerage/commissions/payouts'
                    }
                ]
            },
            {
                id      : 'brokerage.reconciliation',
                title   : 'Agency Statements',
                subtitle: 'Upload & reconciliation',
                type    : 'group',
                icon    : 'heroicons_outline:document-report',
                children: [
                    {
                        id   : 'brokerage.reconciliation.statements',
                        title: 'Statements',
                        type : 'basic',
                        icon : 'heroicons_outline:cloud-upload',
                        link : '/brokerage/reconciliation/statements'
                    }
                ]
            },
            {
                id      : 'brokerage.documents',
                title   : 'Document Management',
                subtitle: 'Client / contract / mediator docs',
                type    : 'group',
                icon    : 'heroicons_outline:folder',
                children: [
                    {
                        id   : 'brokerage.documents.list',
                        title: 'Documents',
                        type : 'basic',
                        icon : 'heroicons_outline:folder-open',
                        link : '/brokerage/documents'
                    },
                    {
                        id   : 'brokerage.documents.upload',
                        title: 'Upload',
                        type : 'basic',
                        icon : 'heroicons_outline:upload',
                        link : '/brokerage/documents/upload'
                    }
                ]
            },
            {
                id      : 'brokerage.invoicing',
                title   : 'Invoicing',
                subtitle: 'Incoming & outgoing',
                type    : 'group',
                icon    : 'heroicons_outline:receipt-tax',
                children: [
                    {
                        id   : 'brokerage.invoicing.incoming',
                        title: 'Incoming invoices',
                        type : 'basic',
                        icon : 'heroicons_outline:download',
                        link : '/brokerage/invoicing/incoming'
                    },
                    {
                        id   : 'brokerage.invoicing.outgoing',
                        title: 'Outgoing invoices',
                        type : 'basic',
                        icon : 'heroicons_outline:upload',
                        link : '/brokerage/invoicing/outgoing'
                    }
                ]
            },
            {
                id      : 'brokerage.accounting',
                title   : 'Accounting (Simplified)',
                subtitle: 'Chart of accounts',
                type    : 'group',
                icon    : 'heroicons_outline:calculator',
                children: [
                    {
                        id   : 'brokerage.accounting.coa',
                        title: 'Chart of accounts',
                        type : 'basic',
                        icon : 'heroicons_outline:book-open',
                        link : '/brokerage/accounting/accounts'
                    }
                ]
            },
            {
                id      : 'brokerage.payroll',
                title   : 'Payroll',
                subtitle: 'Employees (Excel-based)',
                type    : 'group',
                icon    : 'heroicons_outline:clipboard',
                children: [
                    {
                        id   : 'brokerage.payroll.employees',
                        title: 'Employees',
                        type : 'basic',
                        icon : 'heroicons_outline:user',
                        link : '/brokerage/payroll/employees'
                    },
                    {
                        id   : 'brokerage.payroll.generate',
                        title: 'Payroll generation',
                        type : 'basic',
                        icon : 'heroicons_outline:document-add',
                        link : '/brokerage/payroll/generate'
                    },
                    {
                        id   : 'brokerage.payroll.files',
                        title: 'Generated files',
                        type : 'basic',
                        icon : 'heroicons_outline:archive',
                        link : '/brokerage/payroll/files'
                    }
                ]
            },
            {
                id      : 'brokerage.portals',
                title   : 'Portals',
                subtitle: 'Mediator & customer experiences',
                type    : 'group',
                icon    : 'heroicons_outline:external-link',
                children: [
                    {
                        id   : 'brokerage.portals.mediator',
                        title: 'Mediator portal',
                        type : 'basic',
                        icon : 'heroicons_outline:shield-check',
                        link : '/brokerage/mediator/dashboard'
                    },
                    {
                        id   : 'brokerage.portals.customer',
                        title: 'Customer portal',
                        type : 'basic',
                        icon : 'heroicons_outline:user-circle',
                        link : '/brokerage/customer/dashboard'
                    }
                ]
            }
        ];
    }

    if ( role === 'mediator' )
    {
        brand.children = [
            {
                id      : 'brokerage.mediator',
                title   : 'Mediator Portal',
                subtitle: 'Commissions & contracts',
                type    : 'group',
                icon    : 'heroicons_outline:shield-check',
                children: [
                    {
                        id   : 'brokerage.mediator.dashboard',
                        title: 'Dashboard',
                        type : 'basic',
                        icon : 'heroicons_outline:home',
                        link : '/brokerage/mediator/dashboard'
                    },
                    {
                        id   : 'brokerage.mediator.contracts',
                        title: 'Contracts',
                        type : 'basic',
                        icon : 'heroicons_outline:document-text',
                        link : '/brokerage/mediator/contracts'
                    },
                    {
                        id   : 'brokerage.mediator.upload',
                        title: 'Upload signed contracts',
                        type : 'basic',
                        icon : 'heroicons_outline:upload',
                        link : '/brokerage/mediator/contracts/upload'
                    },
                    {
                        id   : 'brokerage.mediator.commissions',
                        title: 'Commission details',
                        type : 'basic',
                        icon : 'heroicons_outline:cash',
                        link : '/brokerage/mediator/commissions'
                    },
                    {
                        id   : 'brokerage.mediator.payouts',
                        title: 'Payout statements',
                        type : 'basic',
                        icon : 'heroicons_outline:receipt-refund',
                        link : '/brokerage/mediator/payouts'
                    }
                ]
            }
        ];
    }

    if ( role === 'customer' )
    {
        brand.children = [
            {
                id      : 'brokerage.customer',
                title   : 'Customer Portal',
                subtitle: 'Your contracts & documents',
                type    : 'group',
                icon    : 'heroicons_outline:user-circle',
                children: [
                    {
                        id   : 'brokerage.customer.dashboard',
                        title: 'Dashboard',
                        type : 'basic',
                        icon : 'heroicons_outline:home',
                        link : '/brokerage/customer/dashboard'
                    },
                    {
                        id   : 'brokerage.customer.contracts',
                        title: 'Signed contracts',
                        type : 'basic',
                        icon : 'heroicons_outline:document-text',
                        link : '/brokerage/customer/contracts'
                    },
                    {
                        id   : 'brokerage.customer.documents',
                        title: 'Documents',
                        type : 'basic',
                        icon : 'heroicons_outline:folder-open',
                        link : '/brokerage/customer/documents'
                    }
                ]
            }
        ];
    }

    return [brand];
}

