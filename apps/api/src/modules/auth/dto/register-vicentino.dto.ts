import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, minLength, MinLength } from 'class-validator';

export class RegisterVicentinoDto {
    @ApiProperty({ example: 'João Vitor', minLength: 2 })
    @IsString()
    @MinLength(2)
    name: string

    @ApiProperty({ example: 'joao@email.com' })
    @IsEmail()
    email: string

    @ApiProperty({ example: '17912345678' })
    @IsString()
    phone: string

    @ApiProperty({ example: '123456', minLength: 6 })
    @MinLength(6)
    @IsString()
    password: string

    @ApiProperty({ example: 'VC-8942' })
    @IsString()
    accessCode: string
}