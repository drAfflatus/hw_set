import { Team } from './set';
//import { Character } from './heroes';
import { Bowman } from './heroes';
import { Swordsman } from './heroes';
import { Magician } from './heroes';
import { Daemon } from './heroes';
import { Undead } from './heroes';

let team = new Team();
team.add(new Bowman('Vasia'));
team.add(new Swordsman('Vasia'));
// team.add(new Magician('Vasia'));
team.add(new Daemon('Vasia'));
// team.add(new Undead('Vasia'));
// team.add(new Undead('Vasia'));
// team.add(new Bowman('Vasia'));

team.addAll(new Undead('Igor'), new Magician('Petya'), new Magician('Petya'));

console.log(team.toArray());
