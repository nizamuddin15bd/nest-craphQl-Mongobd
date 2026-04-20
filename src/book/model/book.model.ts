import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

// @Schema()
// @ObjectType()
// export class Book extends Document {
//   @Field(() => ID)
//   _id!: Types.ObjectId;

//   @Prop({ required: true })
//   @Field()
//   title!: string;

//   @Prop()
//   @Field({ nullable: true })
//   description?: string;

//   @Prop({ required: true })
//   @Field()
//   author!: string;
// }
@Schema()
@ObjectType()
export class Book extends Document {
  @Field(() => ID)
  declare _id: Types.ObjectId;

  @Prop({ required: true })
  @Field()
  title!: string;

  @Prop()
  @Field({ nullable: true })
  description?: string;

  @Prop({ required: true })
  @Field()
  author!: string;
}

export const BookSchema = SchemaFactory.createForClass(Book);
