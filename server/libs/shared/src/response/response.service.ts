import { Injectable } from '@nestjs/common';
// import { Business } from "@en/common/business";
@Injectable()
export class ResponseService {
    success(data: any) {
        return {
            data,
            // code: Business.SUCCESS.code,
            code: 0,
            // message: Business.SUCCESS.message,
            message: 'success Test',
        }
    }
    // error(data = null, message: string, code: number = Business.ERROR.code) {
    //     return {
    //         data,
    //         code,
    //         message: message || Business.ERROR.message,
    //     }
    // }
}
