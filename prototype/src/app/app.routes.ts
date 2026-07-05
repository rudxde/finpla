import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/demo-hub/demo-hub.component').then((m) => m.DemoHubComponent)
  },
  {
    path: 'gemeinde/ausgaben',
    loadComponent: () =>
      import('./pages/church-expenses/church-expenses.component').then(
        (m) => m.ChurchExpensesComponent
      )
  },
  {
    path: 'gemeinde/belege',
    loadComponent: () =>
      import('./pages/receipt-submission/receipt-submission.component').then(
        (m) => m.ReceiptSubmissionComponent
      )
  },
  {
    path: 'gemeinde/belege/neu',
    loadComponent: () =>
      import('./pages/receipt-create/receipt-create.component').then((m) => m.ReceiptCreateComponent)
  },
  {
    path: 'gemeinde/bank',
    loadComponent: () =>
      import('./pages/bank-reconciliation/bank-reconciliation.component').then(
        (m) => m.BankReconciliationComponent
      )
  },
  {
    path: 'spenden',
    loadComponent: () =>
      import('./pages/donations/donations.component').then((m) => m.DonationsComponent)
  },
  {
    path: 'spenden/geben',
    loadComponent: () =>
      import('./pages/donor-flow/donor-flow.component').then((m) => m.DonorFlowComponent)
  },
  {
    path: 'vereinigung',
    loadComponent: () =>
      import('./pages/association/association.component').then((m) => m.AssociationComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
