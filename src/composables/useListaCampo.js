import { computed, ref, watch } from "vue";

const semAcento = (texto) =>
  String(texto)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

// Item ativo da lista de um campo (caixa de opções e caixa com sugestões). O
// foco fica no campo, e o item ativo é indicado por aria-activedescendant.
// itens: ref de [{ texto, inativo? }].
export function useListaCampo(itens) {
  const indiceAtivo = ref(-1);

  const habilitados = computed(() =>
    itens.value.flatMap((item, indice) => (item.inativo ? [] : [indice])),
  );

  const ativar = (indice) => {
    indiceAtivo.value = itens.value[indice]?.inativo ? -1 : indice;
  };

  // Anda pelos itens habilitados, sem dar a volta no fim da lista.
  const mover = (passo) => {
    const lista = habilitados.value;
    if (!lista.length) return;
    const posicao = lista.indexOf(indiceAtivo.value);
    if (posicao === -1) {
      indiceAtivo.value = passo > 0 ? lista[0] : lista[lista.length - 1];
      return;
    }
    const nova = Math.min(Math.max(posicao + passo, 0), lista.length - 1);
    indiceAtivo.value = lista[nova];
  };

  const primeiro = () => {
    indiceAtivo.value = habilitados.value[0] ?? -1;
  };

  const ultimo = () => {
    indiceAtivo.value = habilitados.value[habilitados.value.length - 1] ?? -1;
  };

  // Pula para o próximo item que começa com a letra digitada.
  const buscarInicial = (letra) => {
    const lista = habilitados.value;
    const inicio = lista.indexOf(indiceAtivo.value) + 1;
    const ordem = [...lista.slice(inicio), ...lista.slice(0, inicio)];
    const alvo = ordem.find((indice) =>
      semAcento(itens.value[indice].texto).startsWith(semAcento(letra)),
    );
    if (alvo !== undefined) indiceAtivo.value = alvo;
  };

  watch(itens, () => {
    if (indiceAtivo.value >= itens.value.length) indiceAtivo.value = -1;
  });

  return { indiceAtivo, ativar, mover, primeiro, ultimo, buscarInicial };
}
