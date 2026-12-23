import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import { CreateCenterDto } from './dto/create.center.dto.js';

@Injectable()
export class CentersService {
    constructor(private prisma : PrismaService){}

    async getAllCenter(){
        let centers = await this.prisma.center.findMany()

        return {
            success : true,
            data : centers
        }
    }

    async createCenter(payload : CreateCenterDto){
        await this.prisma.center.create({
            data : { name : payload.name }
        })

        return {
            success : true,
            message : "Center created!"
        }
    }
}
