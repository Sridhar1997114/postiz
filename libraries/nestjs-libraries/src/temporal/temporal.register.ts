import { Global, Injectable, Module, OnModuleInit } from '@nestjs/common';
import { TemporalService } from 'nestjs-temporal-core';
import { Connection } from '@temporalio/client';

@Injectable()
export class TemporalRegister implements OnModuleInit {
  constructor(private _client: TemporalService) {}

  onModuleInit(): void {
    if (process.env.TEMPORAL_TLS === 'true') {
      return;
    }
    // Run connection and registration asynchronously in the background
    // to prevent blocking the NestJS application bootstrap process.
    (async () => {
      try {
        const connection = this._client?.client?.getRawClient()
          ?.connection as Connection;

        if (!connection) {
          return;
        }

        const { customAttributes } =
          await connection.operatorService.listSearchAttributes({
            namespace: process.env.TEMPORAL_NAMESPACE || 'default',
          });

        const neededAttribute = ['organizationId', 'postId'];
        const missingAttributes = neededAttribute.filter(
          (attr) => !customAttributes[attr]
        );

        if (missingAttributes.length > 0) {
          await connection.operatorService.addSearchAttributes({
            namespace: process.env.TEMPORAL_NAMESPACE || 'default',
            searchAttributes: missingAttributes.reduce((all, current) => {
              // @ts-ignore
              all[current] = 1;
              return all;
            }, {}),
          });
        }
      } catch (e) {
        console.warn('Temporal: Could not connect to temporal server to register search attributes. Background queues will be unavailable.', (e as any).message || e);
      }
    })();
  }
}

@Global()
@Module({
  imports: [],
  controllers: [],
  providers: [TemporalRegister],
  get exports() {
    return this.providers;
  },
})
export class TemporalRegisterMissingSearchAttributesModule {}
