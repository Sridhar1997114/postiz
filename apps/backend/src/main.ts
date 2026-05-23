console.log('DEBUG: main.ts loaded, initializing Sentry...');
import { initializeSentry } from '@gitroom/nestjs-libraries/sentry/initialize.sentry';
initializeSentry('backend', true);
console.log('DEBUG: Sentry initialized successfully. Loading compression...');
import compression from 'compression';

console.log('DEBUG: Loading Swagger helpers...');
import { loadSwagger } from '@gitroom/helpers/swagger/load.swagger';
console.log('DEBUG: Loading Express json...');
import { json } from 'express';
console.log('DEBUG: Loading Temporal worker Runtime...');
import { Runtime } from '@temporalio/worker';
Runtime.install({ shutdownSignals: [] });

process.env.TZ = 'UTC';

console.log('DEBUG: Loading cookie-parser...');
import cookieParser from 'cookie-parser';
console.log('DEBUG: Loading NestJS common...');
import { Logger, ValidationPipe } from '@nestjs/common';
console.log('DEBUG: Loading NestJS core...');
import { NestFactory } from '@nestjs/core';
console.log('DEBUG: Loading AppModule...');
import { AppModule } from './app.module';

console.log('DEBUG: Loading exception filters...');
import { SubscriptionExceptionFilter } from '@gitroom/backend/services/auth/permissions/subscription.exception';
import { HttpExceptionFilter } from '@gitroom/nestjs-libraries/services/exception.filter';
console.log('DEBUG: Loading configuration checker...');
import { ConfigurationChecker } from '@gitroom/helpers/configuration/configuration.checker';
console.log('DEBUG: Loading startMcp...');
import { startMcp } from '@gitroom/nestjs-libraries/chat/start.mcp';

async function start() {
  console.log('DEBUG: start() called. Creating Nest application...');
  const app = await NestFactory.create(AppModule, {
    rawBody: true,
    cors: {
      ...(!process.env.NOT_SECURED ? { credentials: true } : {}),
      allowedHeaders: [
        'Content-Type',
        'Authorization',
        'auth',
        'showorg',
        'impersonate',
        'x-copilotkit-runtime-client-gql-version',
      ],
      exposedHeaders: [
        'reload',
        'onboarding',
        'activate',
        'x-copilotkit-runtime-client-gql-version',
        ...(process.env.NOT_SECURED ? ['auth', 'showorg', 'impersonate'] : []),
      ],
      origin: [
        process.env.FRONTEND_URL,
        'http://localhost:6274',
        ...(process.env.MAIN_URL ? [process.env.MAIN_URL] : []),
      ],
    },
  });
  if (process.env.ENABLE_MCP === 'true') {
    console.log('DEBUG: Nest application created successfully. Starting MCP in the background...');
    startMcp(app).then(() => {
      console.log('DEBUG: MCP background initialization completed successfully.');
    }).catch((err) => {
      console.error('DEBUG: MCP background initialization failed:', err);
    });
  } else {
    console.log('DEBUG: Nest application created successfully. MCP is disabled by default.');
  }
  console.log('DEBUG: Registering global pipes...');
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
    })
  );
  console.log('DEBUG: Global pipes registered successfully.');

  console.log('DEBUG: Registering copilot/posts route handler...');
  app.use(['/copilot/{*splat}', '/posts'], (req: any, res: any, next: any) => {
    json({ limit: '50mb' })(req, res, next);
  });
  console.log('DEBUG: Route handler registered.');

  console.log('DEBUG: Registering cookieParser...');
  app.use(cookieParser());
  console.log('DEBUG: cookieParser registered.');

  console.log('DEBUG: Registering compression...');
  app.use(compression());
  console.log('DEBUG: compression registered.');

  console.log('DEBUG: Registering SubscriptionExceptionFilter...');
  app.useGlobalFilters(new SubscriptionExceptionFilter());
  console.log('DEBUG: SubscriptionExceptionFilter registered.');

  console.log('DEBUG: Registering HttpExceptionFilter...');
  app.useGlobalFilters(new HttpExceptionFilter());
  console.log('DEBUG: HttpExceptionFilter registered.');

  if (process.env.ENABLE_SWAGGER === 'true') {
    console.log('DEBUG: Calling loadSwagger...');
    try {
      loadSwagger(app);
      console.log('DEBUG: loadSwagger completed successfully.');
    } catch (swaggerError) {
      console.error('DEBUG: loadSwagger failed:', swaggerError);
    }
  } else {
    console.log('DEBUG: Skipping Swagger initialization (set ENABLE_SWAGGER=true to enable).');
  }

  const port = process.env.PORT || 3000;

  try {
    console.log(`DEBUG: Listening on port ${port}...`);
    await app.listen(port);
    console.log('Backend started successfully on port ' + port);

    checkConfiguration(); // Do this last, so that users will see obvious issues at the end of the startup log without having to scroll up.

    Logger.log(`🚀 Backend is running on: http://localhost:${port}`);
  } catch (e) {
    Logger.error(`Backend failed to start on port ${port}`, e);
  }
}

function checkConfiguration() {
  const checker = new ConfigurationChecker();
  checker.readEnvFromProcess();
  checker.check();

  if (checker.hasIssues()) {
    for (const issue of checker.getIssues()) {
      Logger.warn(issue, 'Configuration issue');
    }

    Logger.warn('Configuration issues found: ' + checker.getIssuesCount());
  } else {
    Logger.log('Configuration check completed without any issues');
  }
}

start();
