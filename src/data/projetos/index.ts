import type { Area, Projeto } from '../tipos';
import { genieops } from './genieops';
import { meeting } from './meeting';
import { energia } from './energia';
import { controleDeVida } from './controle-de-vida';
import { quemFica } from './quem-fica';
import { helian } from './helian';
import { extrato } from './extrato';
import { diaRedondo } from './dia-redondo';
import { vamosConversar } from './vamos-conversar';

/** A ordem desta lista é a ordem no site. */
const todos: Projeto[] = [
  genieops,
  meeting,
  energia,
  controleDeVida,
  quemFica,
  helian,
  extrato,
  diaRedondo,
  vamosConversar,
];

export const projetos = todos.filter((projeto) => projeto.publicado);

export const projetosDaArea = (area: Area) => projetos.filter((projeto) => projeto.area === area);
