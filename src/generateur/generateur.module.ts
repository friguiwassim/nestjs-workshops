import { Module } from '@nestjs/common';
import { GenerateurService } from './generateur.service';
import { GenerateurRepository } from './generateur.repository';
import { GenerateurController } from './generateur.controller';
import { MoteurModule } from '../moteur/moteur.module';

@Module({
  imports: [MoteurModule],
  controllers: [GenerateurController],
  providers: [GenerateurService, GenerateurRepository],
  exports: [GenerateurRepository],
})
export class GenerateurModule {}