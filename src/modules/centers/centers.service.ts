import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateCenterDto } from './dto/create.center.dto';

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
    }
}