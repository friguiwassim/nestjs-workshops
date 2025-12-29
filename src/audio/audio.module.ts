import { Module } from '@nestjs/common';
import { AudioService } from './audio.service';
import { AudioRepository } from './audio.repository';
import { AudioController } from './audio.controller';
import { GenerateurModule } from '../generateur/generateur.module';

@Module({
  imports: [GenerateurModule],
  controllers: [AudioController],
  providers: [AudioService, AudioRepository],
  exports: [AudioRepository],
})
export class AudioModule {}