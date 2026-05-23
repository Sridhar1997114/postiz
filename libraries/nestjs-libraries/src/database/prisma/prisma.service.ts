import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor() {
    super({
      log: [
        {
          emit: 'event',
          level: 'query',
        },
      ],
    });
  }
  async onModuleInit() {
    console.log('DEBUG: PrismaService: connecting to the database...');
    try {
      await this.$connect();
      console.log('DEBUG: PrismaService: successfully connected to the database.');

      const adminEmail = 'admin@admin.com';
      const existingUser = await this.user.findFirst({
        where: { email: adminEmail }
      });

      if (!existingUser) {
        console.log('DEBUG: Seeding default administrator account (admin@localhost)...');
        const { hashSync } = await import('bcrypt');
        const hashedPassword = hashSync('admin', 10);

        await this.$transaction(async (tx) => {
          const user = await tx.user.create({
            data: {
              email: adminEmail,
              password: hashedPassword,
              providerName: 'LOCAL',
              timezone: 0,
              activated: true,
              isSuperAdmin: true,
            }
          });

          const org = await tx.organization.create({
            data: {
              name: 'My Workspace',
            }
          });

          await tx.userOrganization.create({
            data: {
              userId: user.id,
              organizationId: org.id,
              role: 'ADMIN',
            }
          });

          console.log('DEBUG: Seeding default administrator completed successfully.');
        });
      }
    } catch (dbErr) {
      console.error('DEBUG: PrismaService: database connection/seeding failed:', dbErr);
    }
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}

@Injectable()
export class PrismaRepository<T extends keyof PrismaService> {
  public model: Pick<PrismaService, T>;
  constructor(private _prismaService: PrismaService) {
    this.model = this._prismaService;
  }
}

@Injectable()
export class PrismaTransaction {
  public model: Pick<PrismaService, '$transaction'>;
  constructor(private _prismaService: PrismaService) {
    this.model = this._prismaService;
  }
}
