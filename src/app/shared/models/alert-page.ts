import{Alert} from '../models/alert';
export interface AlertPage{
    content: Alert[];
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