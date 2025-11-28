import { Logger } from '@nestjs/common';
import { Entity, ObjectIdColumn, ObjectId, Column, BeforeInsert, AfterInsert, AfterUpdate } from 'typeorm';

@Entity()
export class users {
    private static readonly logger = new Logger(users.name)
    @ObjectIdColumn()
    id: ObjectId;

    @Column()
    email: string;

    @Column()
    password: string;

    @Column({ default: false })
    active: boolean;

    @BeforeInsert()
    beforeInsert() {
        users.logger.log(`[User] Creating new user with email: ${this.email}`);
    }

    @AfterInsert()
    afterInsert(){
        users.logger.log(`[User] new user created with id : ${this.id} and email: ${this.email}`)
    }

    @AfterUpdate()
    afterUpdate(){
        users.logger.log(`[User] user with email: ${this.email} is updated successfuly`)
    }


}