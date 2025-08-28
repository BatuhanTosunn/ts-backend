import { Column, Entity, PrimaryGeneratedColumn} from "typeorm";
import { BaseEntity } from "typeorm/repository/BaseEntity";

@Entity()
export class Company extends BaseEntity {
  
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    address: string;
    
    @Column()
    phone: string;

    @Column()
    email: string;
    
    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdAt?: Date;

    @Column({ type: 'timestamp', nullable: true })
    updatedAt?: Date | null;

    @Column({ type: 'timestamp', nullable: true })
    deletedAt?: Date | null;

    @Column({ default: true })
    isActive: boolean;
}