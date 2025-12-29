import { Module } from '@nestjs/common';
import { VehiculeModule } from './vehicule/vehicule.module';
import { MoteurModule } from './moteur/moteur.module';
import { GenerateurModule } from './generateur/generateur.module';
import { PhareModule } from './phare/phare.module';
import { AudioModule } from './audio/audio.module';

@Module({
  imports: [
    VehiculeModule,
    MoteurModule,
    GenerateurModule,
    PhareModule,
    AudioModule,
  ],
})
export class AppModule {}