import { Module } from '@nestjs/common';
import { VocabularyServiceController } from './vocabulary-service.controller';
import { VocabularyServiceService } from './vocabulary-service.service';

@Module({
  imports: [],
  controllers: [VocabularyServiceController],
  providers: [VocabularyServiceService],
})
export class VocabularyServiceModule {}
