import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { CreatorsService } from './creators.service';
import { CreateCreatorDto } from './dto/create.creator.dto';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Roles } from 'generated/prisma/enums';
import { AuthGuard } from 'src/common/guards/auth-guard';
import { RoleGuard } from 'src/common/guards/role-guard';
import { RolesGuard } from 'src/common/decorators/roles';

@ApiBearerAuth()
@Controller('creators')
export class CreatorsController {
    constructor(private readonly creatorService: CreatorsService) { }

    @ApiOperation({
        summary: `${Roles.superadmin}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.superadmin)
    @Get()
    getCreators() {
        return this.creatorService.getAllCreators()
    }

    @ApiOperation({
        summary: `${Roles.superadmin}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.superadmin)
    @Post()
    createCreator(@Body() payload: CreateCreatorDto) {
        return this.creatorService.createCreator(payload)
    }
}