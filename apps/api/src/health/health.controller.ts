import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';

@Controller()
export class HealthController {
  @ApiOperation({
    summary: 'Check API health',
    description: 'Checks whether the API is running.',
  })
  @ApiOkResponse({
    description: 'API is operational.',
    schema: {
      type: 'object',
      properties: {
        status: { type: 'string', example: 'ok' },
      },
      required: ['status'],
    },
  })
  @Get('health')
  getHealth() {
    return { status: 'ok' };
  }
}
