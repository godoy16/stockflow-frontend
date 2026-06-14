import {Product} from '../models/product';

export interface ProductPage{
    content: Product[];
    pageable:{
        pageNumber: number;
        pageSize: number;
        offset: number;
        paged:boolean;
        unpaged:boolean;
    };
    last: boolean;
    totalElements:number;
    totalPages:number;
    size:number;
    number: number;
    first:boolean;
    numberOfElements:number;
    empty:boolean;
}