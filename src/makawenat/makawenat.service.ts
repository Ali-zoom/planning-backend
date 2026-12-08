import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.servicse.js';
import { EditMakawen } from './DTO/editMakawen.dto.js';

@Injectable()
export class MakawenatService {
  constructor(private readonly prisma: PrismaService) {}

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
        include: {
          motabaa_fanya: true,
          motabaa_Maly: true,
          motabaa_Qanwn: true,
          projects: true,
        },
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

  //edit Makawenat by id
  async editMakawenByID(id: number, data: EditMakawen) {
    const currentMakawen = await this.prisma.makwenat_tab.findUnique({
      where: {
        mukwenID: id,
      },
    });

    if (!currentMakawen) {
      throw new NotFoundException('makawen not found');
    }
    const mkawenEdite = await this.prisma.makwenat_tab.update({
      where: {
        mukwenID: id,
      },
      data: {
        mukwenName: data.mukwenName ?? currentMakawen.mukwenName,
        KulfaTotal: data.KulfaTotal ?? currentMakawen.KulfaTotal,
        txtehala: data.txtehala ?? currentMakawen.txtehala,
        txtcompany: data.txtcompany ?? currentMakawen.txtcompany,
        txtakedNumber: data.txtakedNumber ?? currentMakawen.txtakedNumber,
        dtakedDate: data.dtakedDate ?? currentMakawen.dtakedDate,
        txtContractName: data.txtContractName ?? currentMakawen.txtContractName,
        txtMobashraDate: data.txtMobashraDate ?? currentMakawen.txtMobashraDate,
        txtnotes: data.txtnotes ?? currentMakawen.txtnotes,
      },
    });

    await this.prisma.motabaa_fanya_tab.deleteMany({
      where: {
        mokawenID: id,
      },
    });
    if (data.motabaa_fanya) {
      if (data.motabaa_fanya.length) {
        await this.prisma.motabaa_fanya_tab.createMany({
          data: data.motabaa_fanya.map((m) => ({
            mokawenID: id,
            bookNumber: m.bookNumber,
            bookDate: m.bookDate,
            engazFany: m.engazFany,
            engazMokhatat: m.engazMokhatat,
            mokef: m.mokef,
            notes: m.notes ? m.notes : null,
            nesbatEnheraf: m.nesbatEnheraf ?? null,
            txtEstelamDate: m.txtEstelamDate ?? null,
          })),
        });
      }
    }

    await this.prisma.motabaa_Maly_tab.deleteMany({
      where: {
        mokawenID: id,
      },
    });
    if (data.motabaa_Maly) {
      if (data.motabaa_Maly.length) {
        await this.prisma.motabaa_Maly_tab.createMany({
          data: data.motabaa_Maly.map((m) => ({
            mokawenID: id,
            SanadNumber: m.SanadNumber,
      SanadDate: new Date(m.SanadDate),
            SanadType: m.SanadType,
            MablagMasrof: m.MablagMasrof,

            notes: m.notes ? m.notes : null,
          })),
        });
      }
    }

    await this.prisma.motabaa_Qanwny_tab.deleteMany({
      where: {
        mokawenID: id,
      },
    });
    if (data.motabaa_Qanwn) {
      if (data.motabaa_Qanwn.length) {
        await this.prisma.motabaa_Qanwny_tab.createMany({
          data: data.motabaa_Qanwn.map((m) => ({
            mokawenID: id,
            txtMulhekName: m.txtMulhekName,
            dtBookDate: m.dtBookDate,
            txtBookNumber: m.txtBookNumber,
            txtMablag: m.txtMablag ?? null,
            txtMablagEstehdath: m.txtMablagEstehdath ?? null,
            txtModa: m.txtModa ?? null,
            txtnotes: m.txtnotes ? m.txtnotes : null,
          })),
        });
      }
    }

    return { result: 'Makawen updated successfully' };
  }
}
