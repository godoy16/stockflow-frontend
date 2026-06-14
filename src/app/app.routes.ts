import { Routes } from '@angular/router';

export const routes: Routes = [{
    path:'',
    loadComponent:()=>
        import('./layout/base/base.component')
        .then(c=>c.BaseComponent),
        children:[
            {
                path:'dashboard',
                loadComponent:()=>
                    import('./pages/dashboard/dashboard.component')
                    .then(c=>c.DashboardComponent)
            },
            {
                path:'products',
                loadComponent:()=>
                    import('./pages/products/products.component')
                    .then(c=>c.ProductsComponent)
            },{
                path:'alerts',
                loadComponent:()=>
                    import('./pages/alerts/alerts.component')
                    .then(c=>c.AlertsComponent)
            },{
                path:'movements',
                loadComponent:()=>
                    import('./pages/movements/movements.component')
                    .then(c=>c.MovementsComponent)
            },{
                path: '',
                redirectTo: 'dashboard',
                pathMatch: 'full'
            }

        ]
}];
