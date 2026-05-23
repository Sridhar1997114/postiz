console.log('DEBUG: app.module.ts loaded, importing NestJS Global and Module...');
import { Global, Module } from '@nestjs/common';
console.log('DEBUG: Importing DatabaseModule...');
import { DatabaseModule } from '@gitroom/nestjs-libraries/database/prisma/database.module';
console.log('DEBUG: Importing ApiModule...');
import { ApiModule } from '@gitroom/backend/api/api.module';
console.log('DEBUG: Importing APP_GUARD...');
import { APP_GUARD } from '@nestjs/core';
console.log('DEBUG: Importing PoliciesGuard...');
import { PoliciesGuard } from '@gitroom/backend/services/auth/permissions/permissions.guard';
console.log('DEBUG: Importing PublicApiModule...');
import { PublicApiModule } from '@gitroom/backend/public-api/public.api.module';
console.log('DEBUG: Importing ThrottlerBehindProxyGuard...');
import { ThrottlerBehindProxyGuard } from '@gitroom/nestjs-libraries/throttler/throttler.provider';
console.log('DEBUG: Importing ThrottlerModule...');
import { ThrottlerModule } from '@nestjs/throttler';
console.log('DEBUG: Importing AgentModule...');
import { AgentModule } from '@gitroom/nestjs-libraries/agent/agent.module';
console.log('DEBUG: Importing ThirdPartyModule...');
import { ThirdPartyModule } from '@gitroom/nestjs-libraries/3rdparties/thirdparty.module';
console.log('DEBUG: Importing VideoModule...');
import { VideoModule } from '@gitroom/nestjs-libraries/videos/video.module';
console.log('DEBUG: Importing SentryModule...');
import { SentryModule } from '@sentry/nestjs/setup';
console.log('DEBUG: Importing Sentry FILTER...');
import { FILTER } from '@gitroom/nestjs-libraries/sentry/sentry.exception';
console.log('DEBUG: Importing ChatModule...');
import { ChatModule } from '@gitroom/nestjs-libraries/chat/chat.module';
console.log('DEBUG: Importing Temporal modules...');
import { getTemporalModule } from '@gitroom/nestjs-libraries/temporal/temporal.module';
import { TemporalRegisterMissingSearchAttributesModule } from '@gitroom/nestjs-libraries/temporal/temporal.register';
import { InfiniteWorkflowRegisterModule } from '@gitroom/nestjs-libraries/temporal/infinite.workflow.register';
console.log('DEBUG: Importing ThrottlerStorageRedisService and ioRedis...');
import { ThrottlerStorageRedisService } from '@nest-lab/throttler-storage-redis';
import { ioRedis } from '@gitroom/nestjs-libraries/redis/redis.service';

@Global()
@Module({
  imports: [
    SentryModule.forRoot(),
    DatabaseModule,
    ApiModule,
    PublicApiModule,
    AgentModule,
    ThirdPartyModule,
    VideoModule,
    ChatModule,
    getTemporalModule(false),
    TemporalRegisterMissingSearchAttributesModule,
    InfiniteWorkflowRegisterModule,
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 3600000,
          limit: process.env.API_LIMIT ? Number(process.env.API_LIMIT) : 90,
        },
      ],
      storage: new ThrottlerStorageRedisService(ioRedis),
    }),
  ],
  controllers: [],
  providers: [
    FILTER,
    {
      provide: APP_GUARD,
      useClass: ThrottlerBehindProxyGuard,
    },
    {
      provide: APP_GUARD,
      useClass: PoliciesGuard,
    },
  ],
  exports: [
    DatabaseModule,
    ApiModule,
    PublicApiModule,
    AgentModule,
    ThrottlerModule,
    ChatModule,
  ],
})
export class AppModule {}
