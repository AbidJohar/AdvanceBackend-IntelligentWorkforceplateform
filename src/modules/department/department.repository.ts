import { prisma } from "../../infrastructure/database/prisma.js"

class DepartmentRepository {


    //______________( Create department )_________________

    async create(data: {
        name: string;
        description?: string;
    }) {
        return prisma.department.create({ data });
    }



    // ______________( Get all Departments )_________________

    async findAll() {
        return prisma.department.findMany();
    }



    //______________( Get department by ID )_________________

    async findById(id: number) {
        return prisma.department.findUnique({
            where: { id },
        });
    }



    //______________( Update department )_________________

    async update(
        id: number,
        data: {
            name?: string;
            description?: string;
            isActive?: boolean;
        }
    ) {
        return prisma.department.update({
            where: { id },
            data,
        });
    }



    //______________( Delete department )_________________

    async delete(id: number) {
        return prisma.department.delete({
            where: { id },
        });
    }


}

export  const departmentRepository = new DepartmentRepository();