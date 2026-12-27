import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse } from '@nestjs/swagger';
import { AllowAnonymous } from '@thallesp/nestjs-better-auth';
import { HEALTH_PATH, type HealthResponse } from '@zapas/shared';

const healthResponse: HealthResponse = { status: 'ok' };

@Controller()
export class HealthController {
  @AllowAnonymous()
  @Get(HEALTH_PATH)
  @ApiOkResponse({ example: healthResponse })
  getHealth(): HealthResponse {
    return healthResponse;
  }
}
