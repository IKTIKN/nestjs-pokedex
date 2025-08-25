import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { PokemonService } from './pokemon/service/pokemon.service';
import * as fs from 'fs';
import * as path from 'path';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const pokemonService = app.get(PokemonService);

  // Load JSON file
  const filePath = path.join(__dirname, 'data', 'pokedex-seed-data.json');
  const rawData = fs.readFileSync(filePath, 'utf-8');
  const pokemons = JSON.parse(rawData);

  // Insert into MongoDB
  for (const p of pokemons) {
    const exists = await pokemonService.findOne(p.id);
    if (!exists) {
      await pokemonService.create(p);
      console.log(`Inserted Pokémon: ${p.name.english}`);
    } else {
      console.log(`Skipped (already exists): ${p.name.english}`);
    }
  }

  await app.close();
}

bootstrap();
