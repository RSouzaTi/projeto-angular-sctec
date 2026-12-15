// minhas-inscricoes.ts - NOVA PÁGINA (rota /inscricoes). Criada com:
//   ng g c features/inscricoes/minhas-inscricoes
// Ela não conversa com a lista de cursos: as duas leem a MESMA Store. É isso que é estado GLOBAL.
import { Component, computed, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { CursosActions } from '@core/state/cursos.actions';
import { cursosFeature } from '@core/state/cursos.feature';
import { SharedModule, formatarQuantidade } from '@shared';
import { CursosFacade } from '@core/state/cursos-facade';

// TODO S10.6: use a CursosFacade no lugar do Store.
@Component({
  selector: 'app-minhas-inscricoes',
  imports: [SharedModule],
  templateUrl: './minhas-inscricoes.html',
  styleUrl: './minhas-inscricoes.scss',
})
export class MinhasInscricoes {
  private facade = inject(CursosFacade);

  protected readonly cursos = this.facade.cursosInscritos;
  protected readonly total = this.facade.totalInscritos;
  protected readonly cargaHoraria = this.facade.cargaHorariaTotal;

  protected readonly totalEmTexto = computed(() =>
    formatarQuantidade(this.total(), 'curso', 'cursos'),
  );

  cancelar(cursoId: number): void {
    this.facade.cancelar(cursoId);
  }
}
