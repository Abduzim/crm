import { ApiProperty } from "@nestjs/swagger"
import { IsPhoneNumber, IsString, MinLength } from "class-validator"

export class LoginDto {
    @ApiProperty({example:"+998975661099"})
    @IsPhoneNumber("UZ")
    phone!: string

    @ApiProperty() 
    @IsString()
    @MinLength(6)
    password!: string
}