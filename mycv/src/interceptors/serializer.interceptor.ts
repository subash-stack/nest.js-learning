import { CallHandler, ExecutionContext, NestInterceptor, UseInterceptors } from "@nestjs/common";
import { plainToClass } from "class-transformer";
import { map, Observable } from "rxjs";
interface ClassController{
    new (...args:any[]):{}
}
export function Serialize(dto:ClassController){
    return UseInterceptors(new SerializerInterceptor(dto))
}
export class SerializerInterceptor implements NestInterceptor{
    constructor(private dto:any){}
intercept(context: ExecutionContext, next: CallHandler<any>): Observable<any> | Promise<Observable<any>> {
    return next.handle().pipe(map((data) => {
        return plainToClass(this.dto, data, {
           excludeExtraneousValues:true
       });
    }))
    
}
}