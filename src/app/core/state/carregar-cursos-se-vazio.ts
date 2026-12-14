// carregar-cursos-se-vazio.ts - a Store funciona como cache: só busca se ainda não tem nada.
// TODO S9.2 (DUPLICAÇÃO ENTRE PÁGINAS): o mesmo "if" está em lista-cursos e painel-admin.
//   a) mova a regra para cá (leia cursosFeature.selectLista e, se vazia, despache carregar)
//   b) nas duas páginas, o ngOnInit passa a ter só: carregarCursosSeVazio(this.store);
import { Store } from '@ngrx/store';
import { CursosActions } from './cursos.actions';
import { cursosFeature } from './cursos.feature';

export function carregarCursosSeVazio(store: Store): void {
  const cursos = store.selectSignal(cursosFeature.selectLista);
  if (cursos().length === 0) {
    store.dispatch(CursosActions.carregar());
  }
}