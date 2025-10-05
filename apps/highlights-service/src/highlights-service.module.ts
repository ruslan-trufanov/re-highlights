import { Module } from '@nestjs/common';
import { HighlightsServiceController } from './highlights-service.controller';
import { HighlightsServiceService } from './highlights-service.service';

@Module({
  imports: [],
  controllers: [HighlightsServiceController],
  providers: [HighlightsServiceService],
})
export class HighlightsServiceModule {}
