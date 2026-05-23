console.log('DEBUG: api.module.ts loaded, importing MiddlewareConsumer...');
import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
console.log('DEBUG: Importing AuthController...');
import { AuthController } from '@gitroom/backend/api/routes/auth.controller';
console.log('DEBUG: Importing AuthService...');
import { AuthService } from '@gitroom/backend/services/auth/auth.service';
console.log('DEBUG: Importing UsersController...');
import { UsersController } from '@gitroom/backend/api/routes/users.controller';
console.log('DEBUG: Importing AuthMiddleware...');
import { AuthMiddleware } from '@gitroom/backend/services/auth/auth.middleware';
console.log('DEBUG: Importing StripeController...');
import { StripeController } from '@gitroom/backend/api/routes/stripe.controller';
console.log('DEBUG: Importing StripeService...');
import { StripeService } from '@gitroom/nestjs-libraries/services/stripe.service';
console.log('DEBUG: Importing AnalyticsController...');
import { AnalyticsController } from '@gitroom/backend/api/routes/analytics.controller';
console.log('DEBUG: Importing PoliciesGuard...');
import { PoliciesGuard } from '@gitroom/backend/services/auth/permissions/permissions.guard';
console.log('DEBUG: Importing PermissionsService...');
import { PermissionsService } from '@gitroom/backend/services/auth/permissions/permissions.service';
console.log('DEBUG: Importing IntegrationsController...');
import { IntegrationsController } from '@gitroom/backend/api/routes/integrations.controller';
console.log('DEBUG: Importing IntegrationManager...');
import { IntegrationManager } from '@gitroom/nestjs-libraries/integrations/integration.manager';
console.log('DEBUG: Importing SettingsController...');
import { SettingsController } from '@gitroom/backend/api/routes/settings.controller';
console.log('DEBUG: Importing PostsController...');
import { PostsController } from '@gitroom/backend/api/routes/posts.controller';
console.log('DEBUG: Importing MediaController...');
import { MediaController } from '@gitroom/backend/api/routes/media.controller';
console.log('DEBUG: Importing UploadModule...');
import { UploadModule } from '@gitroom/nestjs-libraries/upload/upload.module';
console.log('DEBUG: Importing BillingController...');
import { BillingController } from '@gitroom/backend/api/routes/billing.controller';
console.log('DEBUG: Importing NotificationsController...');
import { NotificationsController } from '@gitroom/backend/api/routes/notifications.controller';
console.log('DEBUG: Importing OpenaiService...');
import { OpenaiService } from '@gitroom/nestjs-libraries/openai/openai.service';
console.log('DEBUG: Importing ExtractContentService...');
import { ExtractContentService } from '@gitroom/nestjs-libraries/openai/extract.content.service';
console.log('DEBUG: Importing CodesService...');
import { CodesService } from '@gitroom/nestjs-libraries/services/codes.service';
console.log('DEBUG: Importing CopilotController...');
import { CopilotController } from '@gitroom/backend/api/routes/copilot.controller';
console.log('DEBUG: Importing PublicController...');
import { PublicController } from '@gitroom/backend/api/routes/public.controller';
console.log('DEBUG: Importing RootController...');
import { RootController } from '@gitroom/backend/api/routes/root.controller';
console.log('DEBUG: Importing TrackService...');
import { TrackService } from '@gitroom/nestjs-libraries/track/track.service';
console.log('DEBUG: Importing ShortLinkService...');
import { ShortLinkService } from '@gitroom/nestjs-libraries/short-linking/short.link.service';
console.log('DEBUG: Importing Nowpayments...');
import { Nowpayments } from '@gitroom/nestjs-libraries/crypto/nowpayments';
console.log('DEBUG: Importing WebhookController...');
import { WebhookController } from '@gitroom/backend/api/routes/webhooks.controller';
console.log('DEBUG: Importing SignatureController...');
import { SignatureController } from '@gitroom/backend/api/routes/signature.controller';
console.log('DEBUG: Importing AutopostController...');
import { AutopostController } from '@gitroom/backend/api/routes/autopost.controller';
console.log('DEBUG: Importing SetsController...');
import { SetsController } from '@gitroom/backend/api/routes/sets.controller';
console.log('DEBUG: Importing ThirdPartyController...');
import { ThirdPartyController } from '@gitroom/backend/api/routes/third-party.controller';
console.log('DEBUG: Importing MonitorController...');
import { MonitorController } from '@gitroom/backend/api/routes/monitor.controller';
console.log('DEBUG: Importing NoAuthIntegrationsController...');
import { NoAuthIntegrationsController } from '@gitroom/backend/api/routes/no.auth.integrations.controller';
console.log('DEBUG: Importing EnterpriseController...');
import { EnterpriseController } from '@gitroom/backend/api/routes/enterprise.controller';
console.log('DEBUG: Importing OAuthAppController...');
import { OAuthAppController } from '@gitroom/backend/api/routes/oauth-app.controller';
console.log('DEBUG: Importing ApprovedAppsController...');
import { ApprovedAppsController } from '@gitroom/backend/api/routes/approved-apps.controller';
console.log('DEBUG: Importing OAuthController...');
import { OAuthController, OAuthAuthorizedController } from '@gitroom/backend/api/routes/oauth.controller';
console.log('DEBUG: Importing AnnouncementsController...');
import { AnnouncementsController } from '@gitroom/backend/api/routes/announcements.controller';
console.log('DEBUG: Importing AdminController...');
import { AdminController } from '@gitroom/backend/api/routes/admin.controller';
console.log('DEBUG: Importing AuthProviderManager...');
import { AuthProviderManager } from '@gitroom/backend/services/auth/providers/providers.manager';
console.log('DEBUG: Importing GithubProvider...');
import { GithubProvider } from '@gitroom/backend/services/auth/providers/github.provider';
console.log('DEBUG: Importing GoogleProvider...');
import { GoogleProvider } from '@gitroom/backend/services/auth/providers/google.provider';
console.log('DEBUG: Importing FarcasterProvider...');
import { FarcasterProvider } from '@gitroom/backend/services/auth/providers/farcaster.provider';
console.log('DEBUG: Importing WalletProvider...');
import { WalletProvider } from '@gitroom/backend/services/auth/providers/wallet.provider';
console.log('DEBUG: Importing OauthProvider...');
import { OauthProvider } from '@gitroom/backend/services/auth/providers/oauth.provider';

const authenticatedController = [
  UsersController,
  AnalyticsController,
  IntegrationsController,
  SettingsController,
  PostsController,
  MediaController,
  BillingController,
  NotificationsController,
  CopilotController,
  WebhookController,
  SignatureController,
  AutopostController,
  SetsController,
  ThirdPartyController,
  OAuthAppController,
  ApprovedAppsController,
  OAuthAuthorizedController,
  AnnouncementsController,
  AdminController,
];
@Module({
  imports: [UploadModule],
  controllers: [
    RootController,
    StripeController,
    AuthController,
    PublicController,
    MonitorController,
    EnterpriseController,
    NoAuthIntegrationsController,
    OAuthController,
    ...authenticatedController,
  ],
  providers: [
    AuthService,
    StripeService,
    OpenaiService,
    ExtractContentService,
    AuthMiddleware,
    PoliciesGuard,
    PermissionsService,
    CodesService,
    IntegrationManager,
    TrackService,
    ShortLinkService,
    Nowpayments,
    AuthProviderManager,
    GithubProvider,
    GoogleProvider,
    FarcasterProvider,
    WalletProvider,
    OauthProvider,
  ],
  get exports() {
    return [...this.imports, ...this.providers];
  },
})
export class ApiModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthMiddleware).forRoutes(...authenticatedController);
  }
}
