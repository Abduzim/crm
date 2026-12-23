import { Body, Controller, Get, Param, ParseIntPipe, Post, Req, UseGuards } from '@nestjs/common';
import { BranchesService } from './branches.service.js';
import { CreateBranchDto } from './dto/create.dto.js';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { RolesGuard } from '../../common/decorators/roles.js';
import { Roles } from '../../generated/prisma/enums.js';
import { AuthGuard } from '../../common/guards/auth-guard.js';
import { RoleGuard } from '../../common/guards/role-guard.js';
import type { Request } from 'express';

@ApiBearerAuth()
@Controller('branches')
export class BranchesController {
    constructor(private readonly branchService: BranchesService) { }

    @ApiOperation({
        summary: `${Roles.creator}, ${Roles.admin}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.creator, Roles.admin)
    @Get("my")
    getMyBranches(@Req() req : Request){
        return this.branchService.getMyBranches((req as any).user)
    }

    @ApiOperation({
        summary: `${Roles.creator}, ${Roles.admin}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.creator, Roles.admin)
    @Post()
    createBranch(
        @Body() payload: CreateBranchDto,
        @Req() req: Request
    ){
        return this.branchService.createBranch(payload, (req as any).user)
    }
}
