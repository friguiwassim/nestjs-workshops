import { Module } from '@nestjs/common';
import { VehiculeService } from './vehicule.service';
import { VehiculeRepository } from './vehicule.repository';
import { VehiculeController } from './vehicule.controller';
import { PhareModule } from '../phare/phare.module';
import { AudioModule } from '../audio/audio.module';

@Module({
  imports: [PhareModule, AudioModule],
  controllers: [VehiculeController],
  providers: [VehiculeService, VehiculeRepository],
})
export class VehiculeModule {}