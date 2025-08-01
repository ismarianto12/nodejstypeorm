import { Entity, PrimaryGeneratedColumn, Column } from "typeorm"
 
@Entity("pegawai")
export class Project<Any> {
    @PrimaryGeneratedColumn()
    id: number

    @Column("nama")
    nama: string

    @Column("nama")
    alamat: string

    @Column("tempat_lahir")
    tempat_lahir: string

}