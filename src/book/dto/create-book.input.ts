import { Field, InputType } from '@nestjs/graphql';
import { isNotEmpty, IsNotEmpty, IsString } from 'class-validator';

// Validation

@InputType()
export class CreateBookInput {
  @Field()
  @IsString()
  @IsNotEmpty()
  title!: string;

  @Field({ nullable: true })
  @IsString()
  description?: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  author!: string;
}
