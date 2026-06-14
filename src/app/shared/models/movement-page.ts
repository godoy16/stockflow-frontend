import { Movement } from "./Movement";

export interface MovementPage{
    content: Movement[];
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