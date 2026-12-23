import { Injectable, Logger, OnModuleInit } from "@nestjs/common";
import { PrismaService } from "../database/prisma.service";
import argon from "argon2"

@Injectable()
export class SeederService implements OnModuleInit {
    constructor(private prisma: PrismaService) { }
    async onModuleInit() {
        let center = await this.prisma.center.findFirst({
            where: { name: "Demo" }
        })

        if (!center) {
            center = await this.prisma.center.create({
                data: { name: "Demo" }
            })
        }

        let branch = await this.prisma.branch.findFirst({
            where: { phone: "+998900000000" }
        })

        if (!branch) {
            branch = await this.prisma.branch.create({
                data: {
                    name: "Demo branch",
                    phone: "+998900000000",
                    addres: "demo street",
                    center_id: center.id
                }
            })
        }

        let existUser = await this.prisma.user.findFirst({
            where: { phone: "+998975661099" }
        })
        if (existUser) {
            Logger.log("Superadmin already exist")
        } else {
            await this.prisma.user.create({
                data: {
                    fullname: "Abduxoshim",
                    phone: "+998975661099",
                    email: "abdukhoshim99@gmail.com",
                    branch_id: branch.id,   // videoda: 1 yoki branch.id (aniq ko'rinmadi)
                    birth_date: new Date("2003-10-23"),
                    role: "superadmin",
                    gender: "male",
                    password: await argon.hash("Benazir99!")
                }
            })
            Logger.log("Superadmin created!")
        }
    }
}