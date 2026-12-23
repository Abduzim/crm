import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { CentersService } from './centers.service';
import { CreateCenterDto } from './dto/create.center.dto';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { AuthGuard } from 'src/common/guards/auth-guard';
import { RoleGuard } from 'src/common/guards/role-guard';
import { RolesGuard } from 'src/common/decorators/roles';
import { Roles } from 'generated/prisma/enums';

@ApiBearerAuth()
@Controller('centers')
export class CentersController {
    constructor(private readonly centerService : CentersService){}

    @ApiOperation({
        summary:`${Roles.superadmin}`
    })
    @UseGuards(AuthGuard,RoleGuard)
    @RolesGuard(Roles.superadmin)
    @Get("all")
    getAllCenter(){
    
    }

    @ApiOperation({
        summary:`${Roles.superadmin}`
    })
    @UseGuards(AuthGuard,RoleGuard)
    @RolesGuard(Roles.superadmin)
    @Post()
    createCenter(@Body() payload : CreateCenterDto){
        return this.centerService.createCenter(payload)
    }
}