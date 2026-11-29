import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.servicse.js';
import { CreateProjectDto } from './DTO/createProject.dto.js';
import { EditProjectDto } from './DTO/editProject.dto.js';

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  //pagination example
  async getAllProjectsForPagination(
    page: number,
    limit: number,
    search?: string,
  ) {
    const currentPage = page;
    const pageSize = limit;

    const where = search
      ? {
          proname: {
            contains: search,
            // mode: 'insensitive' as const,
          },
        }
      : {};

    const [projects, totalProjects] = await Promise.all([
      this.prisma.project_tab.findMany({
        where,
        include: { makwenat: true },
        skip: (currentPage - 1) * pageSize,
        take: pageSize,
        orderBy: { proID: 'desc' },
      }),

      this.prisma.project_tab.count({ where }),
    ]);

    return {
      projects,
      totalProjects,
      totalPages: Math.ceil(totalProjects / pageSize),
      currentPage,
      limit: pageSize,
    };
  }

  //get project by id
  async getProjectById(projectID: number) {
    const project = await this.prisma.project_tab.findUnique({
      where: {
        proID: projectID,
      },
      include: {
        makwenat: true,
      },
    });
    return {
      project: project,
    };
  }

  //get project by id
  async createProject(data: CreateProjectDto) {
    const project = await this.prisma.project_tab.create({
      data: {
        Estethmar: data.Estethmar,
        Bab: data.Bab,
        Keshem: data.Keshem,
        Qataa: data.Qataa,
        Mada: data.Mada,
        Nawaa: data.Nawaa,
        Tasalsl: data.Tasalsl,
        proname: data.proname,
        KalfaEdrag: data.KalfaEdrag,
        Jehamostafed: data.Jehamostafed,
        EdragYear: data.EdragYear,
        notes: data.notes,
        currentKulfa: data.currentKulfa,
        makwenat: data.makwenat?.length
          ? {
              createMany: {
                data: data?.makwenat?.map((m) => ({
                  mukwenName: m.mukwenName,
                  KulfaTotal: m.KulfaTotal,
                  txtehala: m.txtehala,
                  txtcompany: m.txtcompany ?? null,
                  txtakedNumber: m.txtakedNumber ?? null,
                  dtakedDate: m.dtakedDate ? m.dtakedDate : null,
                  txtContractName: m.txtContractName ?? null,
                  txtMobashraDate: m.txtMobashraDate ? m.txtMobashraDate : null,
                  txtnotes: m.txtnotes ?? null,
                })),
              },
            }
          : undefined,
      },
      include: { makwenat: true },
    });

    return { result: 'project added successfully' };
  }

  //edit ptoject by id
  //get project by id
  async editProject(id: number, data: EditProjectDto) {
    const project = await this.prisma.project_tab.findUnique({
      where: {
        proID: id,
      },
    });

    if (!project) {
      throw new NotFoundException('project not found');
    }
    const projectedite = await this.prisma.project_tab.update({
      where: {
        proID: id,
      },
      data: {
        Estethmar: data.Estethmar ?? project.Estethmar,
        Bab: data.Bab ?? project.Bab,
        Keshem: data.Keshem ?? project.Keshem,
        Qataa: data.Qataa ?? project.Qataa,
        Mada: data.Mada ?? project.Mada,
        Nawaa: data.Nawaa ?? project.Nawaa,
        Tasalsl: data.Tasalsl ?? project.Tasalsl,
        proname: data.proname ?? project.proname,
        KalfaEdrag: data.KalfaEdrag ?? project.KalfaEdrag,
        Jehamostafed: data.Jehamostafed ?? project.Jehamostafed,
        EdragYear: data.EdragYear ?? project.EdragYear,
        notes: data.notes ?? project.notes,
        currentKulfa: data.currentKulfa ?? project.currentKulfa,
      },
    });

    await this.prisma.makwenat_tab.deleteMany({
      where: {
        projectID: id,
      },
    });
    if (data.makwenat) {
      if (data.makwenat.length) {
        await this.prisma.makwenat_tab.createMany({
          data: data.makwenat.map((m) => ({
            projectID: id,
            mukwenName: m.mukwenName,
            KulfaTotal: m.KulfaTotal,
            txtehala: m.txtehala,
            txtcompany: m.txtcompany ?? null,
            txtakedNumber: m.txtakedNumber ?? null,
            dtakedDate: m.dtakedDate ? m.dtakedDate : null,
            txtContractName: m.txtContractName ?? null,
            txtMobashraDate: m.txtMobashraDate ? m.txtMobashraDate : null,
            txtnotes: m.txtnotes ?? null,
          })),
        });
      }
    }

    return { result: 'project updated successfully' };
  }
}
