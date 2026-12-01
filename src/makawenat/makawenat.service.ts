import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.servicse.js";

@Injectable()
export class MakawenatService{
    constructor(
                private readonly prisma:PrismaService

    ){
    }

    //pagination example
  async getAllMakawenatForPagination(
    page: number,
    limit: number,
    search?: string,
  ) {
    const currentPage = page;
    const pageSize = limit;

    const where = search
      ? {
          mukwenName: {
            contains: search,
            // mode: 'insensitive' as const,
          },
        }
      : {};

    const [makawenats, totalMakawenat] = await Promise.all([
      this.prisma.makwenat_tab.findMany({
       
        where,
        include: { motabaa_fanya: true,motabaa_Maly:true,motabaa_Qanwn:true,projects:true },
        skip: (currentPage - 1) * pageSize,
        take: pageSize,
        orderBy: { mukwenID: 'desc' },
      }),

      this.prisma.makwenat_tab.count({ where }),
    ]);

    return {
      makawenats,
      totalMakawenat,
      totalPages: Math.ceil(totalMakawenat / pageSize),
      currentPage,
      limit: pageSize,
    };
  }


  //get makawenat by id
  async getMakawenatById(makawenId: number) {
    const makawen = await this.prisma.makwenat_tab.findUnique({
      where: {
        mukwenID: makawenId,
      },
      include: {
        motabaa_fanya: true,
        motabaa_Maly: true,
        motabaa_Qanwn: true,
        projects: true,
      },
    });
    return {
      makawen: makawen,
    };
  }


}