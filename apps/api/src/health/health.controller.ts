import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse } from '@nestjs/swagger';
import { AllowAnonymous } from '@thallesp/nestjs-better-auth';

const healthResponse = { status: 'ok' } as const;

@Controller()
export class HealthController {
  @AllowAnonymous()
  @Get('health')
  @ApiOkResponse({ example: healthResponse })
  getHealth() {
    return healthResponse;
  }
}
