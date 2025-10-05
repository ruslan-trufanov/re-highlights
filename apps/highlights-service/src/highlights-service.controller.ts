import { Controller, Get } from '@nestjs/common';
import { HighlightsServiceService } from './highlights-service.service';

@Controller()
export class HighlightsServiceController {
  constructor(private readonly highlightsServiceService: HighlightsServiceService) {}

  @Get()
  getHello(): string {
    return this.highlightsServiceService.getHello();
  }
}
