import { environment } from 'src/environments/environment';
export const API = {
    products: `${environment.apiUrl}/products`,
    movements: `${environment.apiUrl}/movements`,
    alerts: `${environment.apiUrl}/alerts`
};