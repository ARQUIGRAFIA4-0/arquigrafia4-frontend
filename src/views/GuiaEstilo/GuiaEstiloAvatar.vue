<template>
  <div class="guia-estilo-avatar">
    <section class="guia-estilo-avatar__secao" data-cy="guia-estilo-avatar">
      <h2>UiAvatar</h2>
      <p>
        Componentes <strong>perfil_individual</strong>,
        <strong>perfil_coletivo</strong> e
        <strong>perfil_individual_menu</strong> do LINA (página Avatar, nó
        2359:498). Arquivo: <code>src/components/ui/UiAvatar.vue</code>.
      </p>
      <p>
        A foto de uma pessoa ou de um coletivo. A pessoa é um quadrado com
        cantos arredondados; o coletivo, um círculo. Sem foto, ou se a imagem
        não carregar, aparece a reserva laranja do Figma.
      </p>

      <div class="table-responsive">
        <table class="table guia-estilo-avatar__escala">
          <thead>
            <tr>
              <th scope="col">Tamanho</th>
              <th scope="col">Pessoa</th>
              <th scope="col">Coletivo</th>
              <th scope="col">Sem foto</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="tamanho in TAMANHOS" :key="tamanho">
              <th scope="row">
                <code>{{ tamanho }}</code>
              </th>
              <td>
                <UiAvatar
                  :data-cy="`guia-estilo-avatar-pessoa-${tamanho}`"
                  :src="fotoPessoa"
                  :tamanho="tamanho"
                  alt="Imagem de exemplo"
                />
              </td>
              <td>
                <UiAvatar
                  :data-cy="`guia-estilo-avatar-coletivo-${tamanho}`"
                  :src="fotoColetivo"
                  tipo="coletivo"
                  :tamanho="tamanho"
                  alt="Imagem de exemplo de um coletivo"
                />
              </td>
              <td class="guia-estilo-avatar__par">
                <UiAvatar :tamanho="tamanho" />
                <UiAvatar tipo="coletivo" :tamanho="tamanho" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <pre class="guia-estilo-avatar__trecho"><code>{{ TRECHO }}</code></pre>

      <div class="table-responsive">
        <table class="table guia-estilo-avatar__api">
          <thead>
            <tr>
              <th scope="col">Figma</th>
              <th scope="col">Código</th>
              <th scope="col">Observação</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="linha in API" :key="linha.codigo">
              <td>{{ linha.figma }}</td>
              <td>
                <code>{{ linha.codigo }}</code>
              </td>
              <td>{{ linha.obs }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="guia-estilo-avatar__secao">
      <h2>Outros usos</h2>
      <div class="guia-estilo-avatar__exemplos">
        <figure
          class="guia-estilo-avatar__exemplo"
          data-cy="guia-estilo-avatar-padrao"
        >
          <div class="guia-estilo-avatar__linha">
            <UiAvatar :src="fotoPessoa" alt="Imagem de exemplo" />
            <UiAvatar :src="fotoColetivo" tipo="coletivo" alt="Exemplo" />
          </div>
          <figcaption>
            Sem <code>tamanho</code>: 70px para pessoa e 50px para coletivo.
          </figcaption>
        </figure>
        <figure
          class="guia-estilo-avatar__exemplo"
          data-cy="guia-estilo-avatar-reserva"
        >
          <div class="guia-estilo-avatar__linha">
            <UiAvatar
              data-cy="guia-estilo-avatar-reserva-pessoa"
              alt="Lina Bo Bardi"
            />
            <UiAvatar
              data-cy="guia-estilo-avatar-reserva-coletivo"
              tipo="coletivo"
              alt="Coletivo ABC"
            />
          </div>
          <figcaption>
            Sem foto: a reserva, que leva o <code>alt</code> como nome.
          </figcaption>
        </figure>
        <figure
          class="guia-estilo-avatar__exemplo"
          data-cy="guia-estilo-avatar-quebrada"
        >
          <div class="guia-estilo-avatar__linha">
            <UiAvatar :src="IMAGEM_QUEBRADA" alt="Foto que não carrega" />
          </div>
          <figcaption>Imagem que não carrega: a reserva no lugar.</figcaption>
        </figure>
        <figure
          class="guia-estilo-avatar__exemplo"
          data-cy="guia-estilo-avatar-nome"
        >
          <div class="guia-estilo-avatar__pessoa">
            <UiAvatar :src="fotoColetivo" :tamanho="50" />
            <span>Lina Bo Bardi</span>
          </div>
          <figcaption>
            Com o nome ao lado, o <code>alt</code> fica vazio.
          </figcaption>
        </figure>
      </div>
    </section>

    <section class="guia-estilo-avatar__secao">
      <h2>
        Escala e forma
        <GuiaEstiloSelo tipo="decidido" decisao="dec-32" />
      </h2>
      <ul>
        <li>
          Tamanhos de 24, 30, 36, 50, 70 e 100px. O Figma desenha 70px (pessoa),
          50 e 30px (coletivo, no desktop e no celular) e 24px (cabeçalho).
        </li>
        <li>
          Pessoa: raio de 3, 5, 6, 8, 8 e 8px, nessa ordem. Coletivo: sempre um
          círculo.
        </li>
        <li>
          A foto cobre o quadro inteiro, cortada no centro (object-fit: cover).
        </li>
        <li>
          Reserva: silhueta em Laranja_M sobre Laranja_E para a pessoa; grupo em
          Branco sobre Laranja_E para o coletivo.
        </li>
      </ul>
    </section>

    <section class="guia-estilo-avatar__secao">
      <h2>Ainda não existe</h2>
      <ul>
        <li>
          O ícone de "não logado" do cabeçalho (person-square em Cinza_M), que
          não é um avatar: fica no cabeçalho.
        </li>
        <li>
          A imagem dos cards de membro e de usuário, com as reservas próprias:
          entra na etapa Cards.
        </li>
        <li>
          Os avatares atuais do site continuam até a troca geral, com o
          resolveAvatarUrl para montar a URL.
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup>
// Imagens que nenhuma tela importa (ou que o guia já compartilhava): assim o
// build com o guia não muda os arquivos das telas.
import fotoColetivo from "@/assets/about_project_img_06.jpg";
import fotoPessoa from "@/assets/casa-com-plantas.jpg";
import GuiaEstiloSelo from "@/components/guiaEstilo/GuiaEstiloSelo.vue";
import UiAvatar from "@/components/ui/UiAvatar.vue";

defineOptions({ name: "GuiaEstiloAvatar" });

const TAMANHOS = [24, 30, 36, 50, 70, 100];

// Um PNG vazio: o navegador não consegue desenhá-lo e dispara o erro.
const IMAGEM_QUEBRADA = "data:image/png;base64,";

const TRECHO = `<UiAvatar :src="resolveAvatarUrl(usuario)" :alt="\`Foto de \${usuario.name}\`" />

<UiAvatar :src="resolveAvatarUrl(coletivo)" tipo="coletivo" :tamanho="36" />

<!-- Com o nome ao lado, sem alt -->
<UiAvatar :src="resolveAvatarUrl(usuario)" :tamanho="50" />
<span>{{ usuario.name }}</span>`;

const API = [
  {
    figma: "perfil_individual",
    codigo: 'tipo="pessoa"',
    obs: "Padrão. Quadrado com cantos arredondados; 70px sem tamanho.",
  },
  {
    figma: "perfil_coletivo (desktop / mobile)",
    codigo: 'tipo="coletivo"',
    obs: "Círculo; 50px sem tamanho (use 30 no celular).",
  },
  {
    figma: "perfil_individual_menu",
    codigo: ':tamanho="24"',
    obs: "A pessoa no tamanho do cabeçalho, com raio 3.",
  },
  {
    figma: "imagem",
    codigo: ':src="url"',
    obs: "Use resolveAvatarUrl(entidade). Sem url, a reserva.",
  },
  {
    figma: "anônimo / exemplo",
    codigo: "(sem src)",
    obs: "Reserva desenhada com ícones; também quando a imagem não carrega.",
  },
  {
    figma: "—",
    codigo: 'alt="Foto de …"',
    obs: "Vazio por padrão, para quando o nome está ao lado.",
  },
];
</script>

<style scoped>
.guia-estilo-avatar {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-xg);
}

.guia-estilo-avatar__secao {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-m);
}

.guia-estilo-avatar__secao h2,
.guia-estilo-avatar__secao p,
.guia-estilo-avatar__secao ul {
  margin: 0;
}

.guia-estilo-avatar__secao h2 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--espaco-pp);
}

.guia-estilo-avatar__escala td,
.guia-estilo-avatar__escala th {
  vertical-align: middle;
}

.guia-estilo-avatar__par {
  white-space: nowrap;
}

.guia-estilo-avatar__par > * + * {
  margin-left: var(--espaco-pp);
}

.guia-estilo-avatar__exemplos {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: var(--espaco-gg);
}

.guia-estilo-avatar__exemplo {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-pp);
  margin: 0;
}

.guia-estilo-avatar__linha,
.guia-estilo-avatar__pessoa {
  display: flex;
  align-items: center;
  gap: var(--espaco-p);
}

.guia-estilo-avatar__exemplo figcaption {
  font-size: var(--rotulo-fs);
  line-height: var(--rotulo-lh);
}

.guia-estilo-avatar__trecho {
  margin: 0;
  padding: var(--espaco-m);
  background-color: var(--Off_white);
  font-size: var(--rotulo-fs);
  line-height: var(--rotulo-lh);
}

.guia-estilo-avatar__api {
  font-size: var(--p-fs);
}
</style>
