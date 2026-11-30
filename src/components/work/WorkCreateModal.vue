<script setup>
import { ref, computed, watch, onUnmounted, markRaw } from "vue";
import MapLibreMap from "@/components/map/MapLibreMap.vue";
import MapControls from "@/components/map/MapControls.vue";
import UiField from "@/components/ui/UiField.vue";
import UiInput from "@/components/ui/UiInput.vue";
import axios from "@/axios";
import { useWorkForm } from "@/composables/useWorkForm";
import { Marker } from "maplibre-gl";

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  // Texto para pré-preencher o input de título ao abrir (ex.: vindo da busca que
  // sugeriu criar a obra). Fica só no input; não é adicionado como título.
  initialTitle: { type: String, default: "" },
});

const emit = defineEmits(["update:modelValue", "created", "select-existing"]);

// Campos de metadados (passos 2 e 3) — compartilhados com o formulário de sugestão
// de edição da obra. Aqui ficam só o passo 1 (mapa) e a orquestração do wizard.
const {
  locationLabel,
  TITLE_TYPES, titleTypeInput, titleLabelInput, titles, hasPreferredTitle,
  addTitle, removeTitle, titleTypeLabel, titleError,
  AGENT_ROLE_LABELS, agentRoleInput, agentNameInput, agents,
  filteredNameSuggestions, showNameSuggestions, loadContributorNames,
  onAgentNameInput, hideNameSuggestions, addAgent, removeAgent,
  canCreateAgent, createAndAddAgent, onAgentEnter, agentPendingError,
  DATE_TYPES, dateTypeInput, dateYearInput, dateYearEndInput, dateIntervalMode,
  dateCirca, dates, dateError, isDateTypeDisabled, addDate, removeDate, dateTypeLabel,
  formatDateChip,
  descriptionInput,
  VOCAB_FIELDS, onVocabInput, addVocabItem, canCreateVocab, createAndAddVocabItem,
  onVocabEnter, removeVocabItem, hideVocabSuggestions,
  canSubmit, vocabPendingError, commitPendingInputs, buildDraft, reset: resetForm,
} = useWorkForm();

// ── Step management ─────────────────────────────────────────────────────────
const step = ref(1);

// ── Step 1: map ──────────────────────────────────────────────────────────────
const mapStyleUrl = "https://tiles.openfreemap.org/styles/positron";
const INITIAL_MAP_CENTER = [-46.6388, -23.5489]; // São Paulo
const INITIAL_MAP_ZOOM = 12;
// Reativos para preservar a posição da câmera ao navegar entre passos do modal:
// o mapa é destruído/recriado a cada troca (v-if), então remonta lendo daqui.
const mapCenter = ref([...INITIAL_MAP_CENTER]);
const mapZoom = ref(INITIAL_MAP_ZOOM);
const mapInstance = ref(null);
const pickedCoords = ref(null);   // { lng, lat }
const pickedAddress = ref("");
const isReverseGeocoding = ref(false);

// Obras já existentes no viewport atual — para o usuário perceber uma possível
// duplicata antes de criar. Carregadas por bbox a cada movimento do mapa.
const existingWorks = ref([]);
const selectedExistingWork = ref(null); // obra clicada, aguardando confirmação
// Instâncias de Marker do MapLibre — mantidas fora da reatividade do Vue (mesmo
// motivo de mapInstance usar markRaw); recriadas a cada fetch.
let existingMarkers = [];
let worksDebounce = null;

const primaryTitle = (work) => {
  const ts = work?.titles || [];
  return (ts.find((t) => t.pref) || ts[0])?.label || "(sem título)";
};

const clearWorkMarkers = () => {
  for (const marker of existingMarkers) marker.remove();
  existingMarkers = [];
};

const createExistingWorkMarkerElement = () => {
  const element = document.createElement("div");
  // Estilo inline: markers ficam fora da árvore atingida pelo CSS scoped daqui.
  // Círculo cheio terracota — distinto do pin escuro da localização escolhida.
  element.style.cssText =
    "width:18px;height:18px;border-radius:50%;background:#c0563b;" +
    "border:2px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,0.4);" +
    "cursor:pointer;box-sizing:border-box;";
  return element;
};

const renderWorkMarkers = () => {
  const map = mapInstance.value;
  if (!map) return;
  clearWorkMarkers();
  for (const work of existingWorks.value) {
    const lat = parseFloat(work.location?.latitude);
    const lng = parseFloat(work.location?.longitude);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue;
    const element = createExistingWorkMarkerElement();
    element.addEventListener("click", (event) => {
      event.stopPropagation();
      // Escolher uma obra existente descarta a localização avulsa que estivesse
      // marcada no mapa — evita duas seleções competindo (pop-up + endereço).
      pickedCoords.value = null;
      pickedAddress.value = "";
      selectedExistingWork.value = work;
    });
    const marker = new Marker({ element, anchor: "center" })
      .setLngLat([lng, lat])
      .addTo(map);
    existingMarkers.push(marker);
  }
};

const fetchWorksInView = async () => {
  const map = mapInstance.value;
  if (!map) return;
  const bounds = map.getBounds();
  // Ordem exigida pelo backend: west,south,east,north — exatamente 4 valores.
  // Menos que isso e o backend ignora o filtro e devolve a lista inteira.
  const bbox = [
    bounds.getWest(),
    bounds.getSouth(),
    bounds.getEast(),
    bounds.getNorth(),
  ].join(",");
  try {
    const res = await axios.get("/api/vrac-works", {
      params: { bbox, per_page: -1 },
    });
    existingWorks.value = res.data?.data ?? [];
    renderWorkMarkers();
  } catch {
    // Não-fatal: o mapa de seleção segue funcionando sem as obras existentes.
  }
};

const fetchWorksInViewDebounced = () => {
  if (worksDebounce) clearTimeout(worksDebounce);
  worksDebounce = setTimeout(fetchWorksInView, 300);
};

const confirmExistingWork = () => {
  const work = selectedExistingWork.value;
  if (!work) return;
  emit("select-existing", work);
  close();
};

const handleMapReady = (map) => {
  mapInstance.value = markRaw(map);
  // A cada abertura o mapa nasce do zero (v-if no template), então religar o
  // listener e disparar o fetch inicial aqui é seguro e auto-limpante.
  map.on("moveend", fetchWorksInViewDebounced);
  fetchWorksInView();
};

const handleMapClick = async ({ lng, lat }) => {
  // Escolher outra localização (clicando no mapa ou vindo de um resultado da
  // busca) descarta a confirmação de obra existente que estivesse aberta.
  selectedExistingWork.value = null;
  pickedCoords.value = { lng, lat };
  isReverseGeocoding.value = true;
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`,
      { headers: { "Accept-Language": "pt-BR,pt" } }
    );
    const data = await res.json();
    pickedAddress.value = data.display_name || "";
  } catch {
    pickedAddress.value = "";
  } finally {
    isReverseGeocoding.value = false;
  }
};

const canAdvance = computed(() => pickedCoords.value !== null && !isReverseGeocoding.value);

const searchQuery = ref("");
const searchSuggestions = ref([]);
const isForwardGeocoding = ref(false);

const onSearchInput = async () => {
  const q = searchQuery.value.trim();
  if (!q) { searchSuggestions.value = []; return; }
  isForwardGeocoding.value = true;
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(q)}&format=json&limit=5`,
      { headers: { "Accept-Language": "pt-BR,pt" } }
    );
    searchSuggestions.value = await res.json();
  } catch {
    searchSuggestions.value = [];
  } finally {
    isForwardGeocoding.value = false;
  }
};

let searchDebounce = null;
const onSearchInputDebounced = () => {
  if (searchDebounce) clearTimeout(searchDebounce);
  searchDebounce = setTimeout(onSearchInput, 350);
};

const selectSearchResult = async (result) => {
  const lng = parseFloat(result.lon);
  const lat = parseFloat(result.lat);
  searchQuery.value = "";
  searchSuggestions.value = [];
  mapInstance.value?.flyTo({ center: [lng, lat], zoom: 16 });
  await handleMapClick({ lng, lat });
};

const goToStep2 = () => {
  if (!canAdvance.value) return;
  // Guarda a posição atual da câmera antes de destruir o mapa, para que voltar
  // ao passo 1 reabra na mesma vista (e não recentralize em São Paulo).
  const map = mapInstance.value;
  if (map) {
    const center = map.getCenter();
    mapCenter.value = [center.lng, center.lat];
    mapZoom.value = map.getZoom();
  }
  locationLabel.value = pickedAddress.value;
  step.value = 2;
};

// O campo de autoria vive no passo 2: segurar o avanço é o que torna o aviso
// visível, já que no passo 3 ele ficaria fora da tela.
const goToStep3 = () => {
  commitPendingInputs();
  if (agentPendingError.value) return;
  step.value = 3;
};

// --- Submit ---
const errorMessage = ref("");

const handleSubmit = () => {
  // Aproveita o que ficou digitado sem virar chip, em vez de descartar em silêncio.
  commitPendingInputs();
  // Vocabulário ou autoria com texto pendente seguram o envio: o que foi
  // digitado não vira chip sozinho, então sair daqui agora o perderia.
  if (vocabPendingError.value || agentPendingError.value) return;
  if (!canSubmit.value) return;
  // As coordenadas vêm do passo 1, que é exclusivo deste modal.
  const draft = buildDraft(pickedCoords.value);
  close();
  emit("created", draft);
};

// ── Lifecycle ─────────────────────────────────────────────────────────────────
const reset = () => {
  step.value = 1;
  mapCenter.value = [...INITIAL_MAP_CENTER];
  mapZoom.value = INITIAL_MAP_ZOOM;
  pickedCoords.value = null;
  pickedAddress.value = "";
  errorMessage.value = "";
  searchQuery.value = "";
  searchSuggestions.value = [];
  existingWorks.value = [];
  selectedExistingWork.value = null;
  clearWorkMarkers();
  if (worksDebounce) clearTimeout(worksDebounce);
  resetForm();
};

const close = () => {
  emit("update:modelValue", false);
};

watch(
  () => props.modelValue,
  async (open) => {
    if (!open) { reset(); return; }

    // Pré-preenche o input de título com o texto que originou a sugestão de criar.
    if (props.initialTitle) {
      titleLabelInput.value = props.initialTitle;
    }

    await loadContributorNames();
  }
);

// Os timers do formulário (autoria e vocabulários) são limpos pelo próprio
// composable; aqui ficam só os do passo 1.
onUnmounted(() => {
  if (searchDebounce) clearTimeout(searchDebounce);
  if (worksDebounce) clearTimeout(worksDebounce);
  clearWorkMarkers();
});
</script>

<template>
  <!-- Fora da árvore da página, o modal escapa do estilo de quem o abre: em
       `.metadata-geral__field` os campos vinham com 30px. -->
  <Teleport to="body">
  <transition name="fade-modal">
    <div
      v-if="modelValue"
      class="work-modal__backdrop"
      @click.self="close"
    >
      <div class="work-modal__panel" role="dialog" aria-modal="true">

        <!-- ── Step 1: map ───────────────────────────────────────────────── -->
        <template v-if="step === 1">
          <div class="work-modal__header">
            <p class="work-modal__title">Localização da obra</p>
            <p class="work-modal__subtitle">
              Busque o endereço ou clique no mapa para marcar onde a obra fica.
            </p>
          </div>

          <div class="work-modal__map-wrapper">
            <!-- Busca de endereço: fora do mapa, entre o título e ele. -->
            <div class="work-modal__search-box">
              <div
                class="work-modal__search-group"
                :class="{ 'work-modal__search-group--has-clear': Boolean(searchQuery) }"
              >
                <UiInput
                  v-model="searchQuery"
                  type="text"
                  class="work-modal__search-input"
                  :class="{ 'border-end-0': Boolean(searchQuery) }"
                  placeholder="Buscar endereço..."
                  autocomplete="off"
                  aria-label="Buscar endereço"
                  @input="onSearchInputDebounced"
                  @keydown.escape="searchQuery = ''; searchSuggestions = []"
                />
                <button
                  v-if="searchQuery"
                  type="button"
                  class="work-modal__search-clear"
                  aria-label="Limpar busca"
                  @click="searchQuery = ''; searchSuggestions = []"
                >
                  <i class="bi bi-x-lg" />
                </button>
              </div>
              <ul
                v-if="searchSuggestions.length || isForwardGeocoding"
                class="work-modal__search-results"
              >
                <li
                  v-if="isForwardGeocoding"
                  class="work-modal__search-result text-muted fst-italic"
                >
                  Buscando...
                </li>
                <li
                  v-for="r in searchSuggestions"
                  :key="r.place_id"
                  class="work-modal__search-result"
                  @click="selectSearchResult(r)"
                >
                  {{ r.display_name }}
                </li>
              </ul>
            </div>

            <div class="work-modal__map-container">
              <MapLibreMap
                :style-url="mapStyleUrl"
                :center="mapCenter"
                :zoom="mapZoom"
                :clickable="true"
                :marker-position="pickedCoords"
                marker-variant="building"
                @map-ready="handleMapReady"
                @click="handleMapClick"
              />
              <!-- O botão de busca some: o campo agora vive acima do mapa, sempre visível. -->
              <MapControls
                class="work-modal__map-controls"
                :show-search="false"
                @zoom-in="mapInstance?.zoomIn()"
                @zoom-out="mapInstance?.zoomOut()"
              />

              <!-- Endereço do ponto escolhido, sobreposto ao mapa: aparecer e sumir
                   não empurra mais o resto do modal. Mesmo tratamento do mapa da
                   submissão de imagem. -->
              <span v-if="isReverseGeocoding" class="work-modal__map-badge">
                Buscando o endereço deste ponto…
              </span>
              <span v-else-if="pickedAddress" class="work-modal__map-badge">
                {{ pickedAddress }}
              </span>

              <div
                v-if="selectedExistingWork"
                class="work-modal__existing-confirm"
                data-cy="existing-work-confirm"
              >
                <p class="work-modal__existing-confirm-title">Usar esta obra?</p>
                <p class="work-modal__existing-confirm-name">
                  {{ primaryTitle(selectedExistingWork) }}
                </p>
                <p
                  v-if="selectedExistingWork.location?.label"
                  class="work-modal__existing-confirm-address text-muted"
                >
                  {{ selectedExistingWork.location.label }}
                </p>
                <div class="work-modal__existing-confirm-actions">
                  <button
                    type="button"
                    class="work-modal__btn work-modal__btn--secondary"
                    @click="selectedExistingWork = null"
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    class="work-modal__btn work-modal__btn--primary"
                    data-cy="existing-work-confirm-use"
                    @click="confirmExistingWork"
                  >
                    Usar esta obra
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div class="work-modal__footer">
            <button type="button" class="work-modal__btn work-modal__btn--secondary" @click="close">
              Cancelar
            </button>
            <button
              type="button"
              class="work-modal__btn work-modal__btn--primary"
              :disabled="!canAdvance"
              @click="goToStep2"
            >
              Próximo
            </button>
          </div>
        </template>

        <!-- ── Step 2: metadata ─────────────────────────────────────────── -->
        <template v-else-if="step === 2">
          <div class="work-modal__header">
            <p class="work-modal__title">Dados gerais</p>
          </div>

          <div class="work-modal__body">

            <!-- Location label -->
            <div class="mb-3">
              <UiField label="Localização" explain="Endereço ou nome do local da obra">
                <template #default="{ id }">
                  <UiInput
                    :id="id"
                    v-model="locationLabel"
                    type="text"
                    placeholder="Endereço da obra"
                  />
                  <p class="text-muted small fst-italic mt-1 mb-0">
                    A etapa anterior definiu a latitude/longitude da obra. Este campo
                    serve para ajustar o texto do endereço sugerido, caso você julgue necessário.
                  </p>
                </template>
              </UiField>
            </div>

            <!-- Titles -->
            <div class="mb-3">
              <UiField label="Título da obra" explain="Adicione ao menos um título principal">
                <div class="input-group work-modal__combo">
                  <button
                    class="btn btn-primary dropdown-toggle bg-cinza-m border-preto fw-normal rounded-end-0"
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    {{ titleTypeLabel(titleTypeInput) }}
                  </button>
                  <ul class="dropdown-menu menu-light">
                    <li v-for="t in TITLE_TYPES" :key="t.value">
                      <button
                        class="dropdown-item"
                        :disabled="t.value === 'other' && hasPreferredTitle"
                        @click.prevent="titleTypeInput = t.value"
                      >
                        {{ t.label }}
                        <span
                          v-if="t.value === 'other' && hasPreferredTitle"
                          class="text-muted small ms-1"
                        ></span>
                      </button>
                    </li>
                  </ul>
                  <UiInput
                    v-model="titleLabelInput"
                    type="text"
                    class="border-end-0"
                    placeholder="Título"
                    @keydown.enter.prevent="addTitle"
                  />
                  <button
                    type="button"
                    class="btn btn-light border-preto border-start-0 bg-transparent btn-enlarge-40"
                    aria-label="Adicionar título"
                    @click="addTitle"
                  >
                    <i class="bi bi-plus-square-fill" />
                  </button>
                </div>
                <p v-if="titleError" class="text-danger small mt-1 mb-0">{{ titleError }}</p>
                <p v-else-if="titles.length === 0" class="text-muted small fst-italic mt-1 mb-0">
                  Adicione ao menos um título principal.
                </p>
                <div class="d-flex flex-wrap gap-2 mt-2">
                  <button
                    v-for="(t, i) in titles"
                    :key="i"
                    type="button"
                    class="btn btn-primary btn-sm btn-tag"
                  >
                    {{ titleTypeLabel(t.type) }}: {{ t.label }}
                    <button type="button" class="btn-close ms-2" aria-label="Remover" @click.stop="removeTitle(i)" />
                  </button>
                </div>
              </UiField>
            </div>

            <!-- Agents -->
            <div class="mb-3">
              <UiField label="Autoria da obra" explain="Informe os responsáveis pela obra e seus papéis">
                <div class="input-group work-modal__combo position-relative">
                  <button
                    class="btn btn-primary dropdown-toggle bg-cinza-m border-preto fw-normal rounded-end-0"
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    {{ agentRoleInput }}
                  </button>
                  <ul class="dropdown-menu menu-light">
                    <li v-for="r in AGENT_ROLE_LABELS" :key="r">
                      <button class="dropdown-item" @click.prevent="agentRoleInput = r">
                        {{ r }}
                      </button>
                    </li>
                  </ul>
                  <UiInput
                    v-model="agentNameInput"
                    type="text"
                    class="border-preto"
                    placeholder="Nome"
                    autocomplete="off"
                    @input="onAgentNameInput"
                    @focus="showNameSuggestions = true"
                    @blur="hideNameSuggestions"
                    @keydown.enter.prevent="onAgentEnter()"
                  />
                  <div
                    v-if="showNameSuggestions && (filteredNameSuggestions.length > 0 || canCreateAgent())"
                    class="dropdown-menu w-100 show position-absolute top-100 start-0 mt-1"
                    style="z-index: 1500; max-height: 220px; overflow-y: auto"
                  >
                    <button
                      v-for="c in filteredNameSuggestions"
                      :key="c.id"
                      type="button"
                      class="dropdown-item"
                      @click="addAgent(c)"
                    >
                      {{ c.name }}
                    </button>
                    <button
                      v-if="canCreateAgent()"
                      type="button"
                      class="dropdown-item text-primary d-flex align-items-center gap-1"
                      @click="createAndAddAgent()"
                    >
                      <i class="bi bi-plus-circle" />
                      <span>Criar "{{ agentNameInput.trim() }}"</span>
                    </button>
                  </div>
                </div>
                <p v-if="agentPendingError" class="text-danger small mt-1 mb-0">{{ agentPendingError }}</p>
                <div class="d-flex flex-wrap gap-2 mt-2">
                  <button
                    v-for="(a, i) in agents"
                    :key="i"
                    type="button"
                    class="btn btn-primary btn-sm btn-tag"
                  >
                    {{ a.roleLabel }}: {{ a.contributorName }}
                    <button type="button" class="btn-close ms-2" aria-label="Remover" @click.stop="removeAgent(i)" />
                  </button>
                </div>
              </UiField>
            </div>

            <!-- Dates -->
            <div class="mb-3">
              <UiField label="Datas" explain="Informe as datas relevantes da obra (criação, reforma, etc.)">
                <div class="d-flex flex-column gap-2">
                  <div class="input-group work-modal__combo work-modal__date-group"
                    :class="{ 'work-modal__date-group--interval': dateIntervalMode === 'interval' }">
                    <button
                      class="btn btn-primary dropdown-toggle bg-cinza-m border-preto fw-normal rounded-end-0"
                      type="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      {{ dateTypeLabel(dateTypeInput) }}
                    </button>
                    <ul class="dropdown-menu menu-light">
                      <li v-for="d in DATE_TYPES" :key="d.value">
                        <button
                          class="dropdown-item"
                          :disabled="isDateTypeDisabled(d.value)"
                          @click.prevent="dateTypeInput = d.value"
                        >
                          {{ d.label }}
                          <span v-if="isDateTypeDisabled(d.value)" class="text-muted small ms-1">
                            (já adicionada)
                          </span>
                        </button>
                      </li>
                    </ul>
                    <UiInput
                      v-model="dateYearInput"
                      type="text"
                      inputmode="numeric"
                      maxlength="4"
                      class="work-modal__date-year"
                      :class="{ 'border-end-0': dateIntervalMode === 'interval' }"
                      placeholder="Ano"
                      @keydown.enter.prevent="addDate"
                    />
                    <template v-if="dateIntervalMode === 'interval'">
                      <span class="input-group-text border-preto bg-transparent">até</span>
                      <UiInput
                        v-model="dateYearEndInput"
                        type="text"
                        inputmode="numeric"
                        maxlength="4"
                        class="work-modal__date-year border-end-0"
                        placeholder="Ano"
                        @keydown.enter.prevent="addDate"
                      />
                    </template>
                    <button
                      type="button"
                      class="btn btn-light border-preto border-start-0 bg-transparent btn-enlarge-40"
                      aria-label="Adicionar data"
                      @click="addDate"
                    >
                      <i class="bi bi-plus-square-fill" />
                    </button>
                  </div>

                  <div class="d-flex gap-4">
                    <div class="form-check">
                      <input class="form-check-input" type="radio" id="dateModeSingle" v-model="dateIntervalMode" value="single" />
                      <label class="form-check-label" for="dateModeSingle">Ano</label>
                    </div>
                    <div class="form-check">
                      <input class="form-check-input" type="radio" id="dateModeInterval" v-model="dateIntervalMode" value="interval" />
                      <label class="form-check-label" for="dateModeInterval">Intervalo</label>
                    </div>
                  </div>

                  <div class="form-check">
                    <input class="form-check-input" type="checkbox" id="dateCirca" v-model="dateCirca" />
                    <label class="form-check-label" for="dateCirca">Data aproximada</label>
                  </div>
                </div>
                <p v-if="dateError" class="text-danger small mt-1 mb-0">{{ dateError }}</p>
                <div class="d-flex flex-wrap gap-2 mt-2">
                  <button
                    v-for="(d, i) in dates"
                    :key="i"
                    type="button"
                    class="btn btn-primary btn-sm btn-tag"
                  >
                    {{ formatDateChip(d) }}
                    <button type="button" class="btn-close ms-2" aria-label="Remover" @click.stop="removeDate(i)" />
                  </button>
                </div>
              </UiField>
            </div>

            <!-- Description -->
            <div class="mb-3">
              <UiField label="Descrição da obra" explain="Descreva brevemente a obra">
                <template #default="{ id }">
                  <UiInput
                    :id="id"
                    v-model="descriptionInput"
                    multiline
                    :rows="4"
                    placeholder="Texto exemplo"
                    maxlength="500"
                  />
                </template>
              </UiField>
              <div class="text-end text-muted small mt-1">Máximo 500 caracteres.</div>
            </div>

            <!-- Error -->
            <p v-if="errorMessage" class="text-danger small">{{ errorMessage }}</p>

          </div>

          <div class="work-modal__footer">
            <button type="button" class="work-modal__btn work-modal__btn--secondary" @click="step = 1">
              Voltar
            </button>
            <button
              type="button"
              class="work-modal__btn work-modal__btn--primary"
              :disabled="!hasPreferredTitle"
              @click="goToStep3"
            >
              Próximo
            </button>
          </div>
        </template>

        <!-- ── Step 3: complementary data ──────────────────────────────── -->
        <template v-else>
          <div class="work-modal__header">
            <p class="work-modal__title">Dados complementares</p>
            <!-- No cabeçalho, que não rola: no corpo o aviso ficava abaixo do
                 último campo e quem preencheu só os primeiros não o via. -->
            <p v-if="vocabPendingError" class="work-modal__alert">{{ vocabPendingError }}</p>
          </div>

          <div class="work-modal__body">

            <div v-for="vf in VOCAB_FIELDS" :key="vf.label" class="mb-3">
              <UiField :label="vf.label" :explain="vf.explain">
                <div class="position-relative">
                  <UiInput
                    v-model="vf.field.input.value"
                    type="text"
                    :placeholder="`Adicione ${vf.label.toLowerCase()}`"
                    autocomplete="off"
                    @input="onVocabInput(vf)"
                    @focus="vf.field.showSuggestions.value = true"
                    @blur="hideVocabSuggestions(vf.field)"
                    @keydown.enter.prevent="onVocabEnter(vf)"
                  />
                  <div
                    v-if="vf.field.showSuggestions.value && (vf.field.loading.value || vf.field.suggestions.value.length > 0 || canCreateVocab(vf))"
                    class="dropdown-menu w-100 show position-absolute top-100 start-0 mt-1"
                    style="z-index: 1500; max-height: 220px; overflow-y: auto"
                  >
                    <span
                      v-if="vf.field.loading.value"
                      class="dropdown-item-text text-muted fst-italic small"
                    >
                      Buscando...
                    </span>
                    <button
                      v-for="item in vf.field.suggestions.value"
                      :key="item.id"
                      type="button"
                      class="dropdown-item"
                      @click="addVocabItem(vf.field, item)"
                    >
                      {{ item[vf.labelKey] }}
                    </button>
                    <button
                      v-if="canCreateVocab(vf)"
                      type="button"
                      class="dropdown-item text-primary d-flex align-items-center gap-1"
                      @click="createAndAddVocabItem(vf)"
                    >
                      <i class="bi bi-plus-circle" />
                      <span>Criar "{{ vf.field.input.value.trim() }}"</span>
                    </button>
                  </div>
                </div>
                <div class="d-flex flex-wrap gap-2 mt-2">
                  <button
                    v-for="(item, i) in vf.field.selected.value"
                    :key="item.id"
                    type="button"
                    class="btn btn-primary btn-sm btn-tag"
                  >
                    {{ item.label }}
                    <button type="button" class="btn-close ms-2" aria-label="Remover" @click.stop="removeVocabItem(vf.field, i)" />
                  </button>
                </div>
              </UiField>
            </div>

            <!-- Error -->
            <p v-if="errorMessage" class="text-danger small">{{ errorMessage }}</p>

          </div>

          <div class="work-modal__footer">
            <button type="button" class="work-modal__btn work-modal__btn--secondary" @click="step = 2">
              Voltar
            </button>
            <button
              type="button"
              class="work-modal__btn work-modal__btn--primary"
              :disabled="!canSubmit"
              @click="handleSubmit"
            >
              Salvar e continuar
            </button>
          </div>
        </template>

      </div>
    </div>
  </transition>
  </Teleport>
</template>

<style lang="scss" scoped>
.fade-modal-enter-active { transition: opacity 0.2s ease; }
.fade-modal-leave-active { transition: opacity 0.2s ease 0.1s; }
.fade-modal-enter-from,
.fade-modal-leave-to    { opacity: 0; }

.work-modal__backdrop {
  position: fixed;
  inset: 0;
  z-index: 1200;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.5);
  padding: 16px;
  box-sizing: border-box;
}

.work-modal__panel {
  display: grid;
  grid-template-rows: auto 1fr auto;
  width: 600px;
  max-width: calc(100vw - 32px);
  height: calc(100dvh - 32px);
  max-height: 760px;
  box-sizing: border-box;
  border-radius: 16px;
  background: var(--Off_white);
  box-shadow: 4px 4px 8px 0 rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.work-modal__header {
  padding: 24px 32px 8px;
}

.work-modal__title {
  margin: 0;
  font-family: "DM Sans", sans-serif;
  font-size: 20px;
  font-weight: 500;
  color: var(--Cinza_E);
}

.work-modal__alert {
  margin: 8px 0 0;
  color: var(--Negativo_E);
  font-size: 12px;
  line-height: 130%;
}

.work-modal__subtitle {
  margin: 4px 0 0;
  font-size: 0.875rem;
  line-height: 1.4;
  color: var(--Cinza_M, #636262);
}

.work-modal__map-wrapper {
  min-height: 0;
  display: flex;
  flex-direction: column;
  /* Mesma margem lateral do header e do footer (32px). */
  padding: 0 32px;
  gap: 0;
}

.work-modal__map-container {
  position: relative;
  flex: 1 1 0;
  /* Piso de altura: com o teclado aberto no celular a viewport encolhe e, sem
     isso, o mapa era espremido a quase nada — restando um modal só de campos. */
  min-height: 220px;
  overflow: hidden;
  border: 1px solid var(--Preto);
}

.work-modal__map-controls {
  position: absolute;
  bottom: 12px;
  left: 12px;
  z-index: 10;
}

/* Fora do mapa, entre o título e ele. `relative` para a lista de sugestões
   flutuar sobre o mapa sem alargar o modal. */
.work-modal__search-box {
  position: relative;
  flex-shrink: 0;
  margin: 0 0 10px;
  z-index: 20;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
}

.work-modal__search-group {
  display: flex;
  flex-wrap: nowrap;
  align-items: stretch;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  height: 30px;
  box-sizing: border-box;
}

.work-modal__search-group :deep(.ui-input.work-modal__search-input) {
  flex: 1 1 auto;
  width: auto !important;
  min-width: 0;
  max-width: 100%;
  height: 30px;
  min-height: 30px;
  box-sizing: border-box;
}

.work-modal__search-group--has-clear :deep(.ui-input.work-modal__search-input) {
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}

.work-modal__search-clear {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 30px;
  width: 30px;
  height: 30px;
  min-height: 30px;
  max-height: 30px;
  padding: 0;
  margin: 0;
  box-sizing: border-box;
  border: 0.75px solid var(--Preto, #1f1f1f);
  border-left: 0;
  border-radius: 0 5px 5px 0;
  background: var(--Off_white, #faf9f9);
  color: var(--Preto, #1f1f1f);
  line-height: 1;
  cursor: pointer;
}

.work-modal__search-clear :deep(.bi),
.work-modal__search-clear .bi {
  font-size: 12px;
  line-height: 1;
}

.work-modal__search-clear:hover,
.work-modal__search-clear:focus {
  background-color: var(--Preto, #1f1f1f);
  border-color: var(--Preto, #1f1f1f);
  color: var(--Branco, #fff);
  outline: none;
}

/* Endereço sobreposto ao mapa — mesmo tratamento do mapa de submissão de imagem:
   informa sem empurrar o restante do modal ao aparecer e sumir. */
.work-modal__map-badge {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 10;
  max-width: calc(100% - 16px);
  margin: 8px;
  padding: 8px 12px;
  border: 1px solid var(--Cinza_C);
  border-radius: 4px;
  background-color: var(--Branco);
  color: var(--Preto);
  font-size: 0.8125rem;
  line-height: 1.35;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.work-modal__search-results {
  /* Flutua sobre o mapa em vez de empurrá-lo. */
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: 30;
  list-style: none;
  margin: 2px 0 0;
  padding: 0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
  background: var(--Branco);
  border: 1px solid #ccc;
  border-radius: 4px;
  max-height: 200px;
  overflow-y: auto;
}

.work-modal__search-result {
  padding: 6px 10px;
  font-size: 13px;
  cursor: pointer;
  line-height: 1.3;

  &:hover { background: #f5f5f5; }
}

.work-modal__existing-confirm {
  position: absolute;
  bottom: 12px;
  left: 12px;
  right: 12px;
  z-index: 30;
  padding: 12px 16px;
  border-radius: 8px;
  background: var(--Branco);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

.work-modal__existing-confirm-title {
  margin: 0 0 2px;
  font-size: 13px;
  font-weight: 500;
  color: var(--Cinza_E);
}

.work-modal__existing-confirm-name {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: var(--Cinza_E);
}

.work-modal__existing-confirm-address {
  margin: 2px 0 0;
  font-size: 12px;
}

.work-modal__existing-confirm-actions {
  display: flex;
  gap: 12px;
  margin-top: 10px;
}

.work-modal__body {
  min-height: 0;
  overflow-y: auto;
  padding: 8px 32px 16px;
  -webkit-overflow-scrolling: touch;
}

.btn-enlarge-40 {
  padding: 0 0.5rem;
}

.btn-enlarge-40 > i.bi {
  display: block;
  font-size: 1.6rem;
  line-height: 1;
  transform: translateY(1px);
}

.work-modal__combo {
  display: flex;
  flex-wrap: nowrap;
  align-items: stretch;
  width: 100%;
}

.work-modal__combo > .dropdown-toggle {
  flex: 0 0 auto;
  width: auto;
  max-width: 42%;
}

.work-modal__combo > .form-control,
.work-modal__combo :deep(.ui-input) {
  flex: 1 1 auto;
  width: 1%;
  min-width: 0;
  height: var(--control-height-desk, 38px);
  min-height: var(--control-height-desk, 38px);
}

.work-modal__combo > .btn,
.work-modal__combo > .input-group-text {
  flex: 0 0 auto;
  height: var(--control-height-desk, 38px);
  min-height: var(--control-height-desk, 38px);
}

.work-modal__combo > .btn:not(.dropdown-toggle) {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 0.5rem;
}

/* Ano estica como Título/Autoria, para o "+" ficar na mesma coluna. */
.work-modal__date-group:not(.work-modal__date-group--interval)
  :deep(.ui-input.work-modal__date-year) {
  flex: 1 1 auto !important;
  width: 1% !important;
  max-width: none !important;
}

/* Intervalo: os dois anos dividem o espaço entre dropdown e "+". */
.work-modal__date-group--interval :deep(.ui-input.work-modal__date-year) {
  flex: 1 1 0 !important;
  width: auto !important;
  max-width: none !important;
  min-width: 0;
}

.work-modal__footer {
  flex-shrink: 0;
  display: flex;
  gap: 16px;
  /* O 24px final espelha o respiro do topo do modal (header). */
  padding: 16px 32px 24px;
  background: var(--Off_white);
}

.work-modal__btn {
  flex: 1 0 0;
  padding: 4px 14px;
  border-radius: 5px;
  border-style: solid;
  border-width: 1px;
  font-family: "DM Sans", sans-serif;
  font-size: 14px;
  font-weight: 400;
  cursor: pointer;
  text-align: center;
  box-sizing: border-box;

  &:disabled { opacity: 0.4; cursor: not-allowed; }

  &--secondary {
    background: var(--Off_white);
    border-color: var(--Cinza_E);
    color: var(--Cinza_E);
  }

  &--primary {
    background: var(--Cinza_E);
    border-color: var(--Cinza_E);
    color: var(--Branco);
  }
}

@media (max-width: 767px) {
  .work-modal__backdrop {
    padding: 0;
    align-items: stretch;
  }

  .work-modal__panel {
    width: 100vw;
    max-width: 100vw;
    height: 100dvh;
    max-height: 100dvh;
    border-radius: 0;
  }

  .work-modal__header {
    padding: 20px 16px 8px;
  }

  .work-modal__body {
    padding: 8px 16px 0;
  }

  .work-modal__map-wrapper {
    padding: 0 16px;
  }

  .work-modal__footer {
    padding: 12px 16px calc(20px + env(safe-area-inset-bottom));
    /* reverse para o botão principal ficar em cima sem mexer na ordem do HTML. */
    flex-direction: column-reverse;
  }

  /* No celular o mapa rola junto com o dedo; o modal inteiro não deve rolar
     por baixo dele. */
  .work-modal__map-wrapper {
    overscroll-behavior: contain;
  }

  /* Alvos de toque: 44px é o mínimo confortável. */
  .work-modal__search-group {
    height: 44px;
  }

  .work-modal__search-group :deep(.ui-input.work-modal__search-input) {
    height: 44px;
    min-height: 44px;
    width: auto !important;
    font-size: 16px;
  }

  .work-modal__search-clear {
    flex: 0 0 44px;
    width: 44px;
    height: 44px;
    min-height: 44px;
    max-height: 44px;
  }

  .work-modal__btn {
    min-height: 44px;
  }

  /* A lista não pode passar do mapa: o painel tem overflow hidden e cortaria
     as últimas sugestões. */
  .work-modal__search-results {
    max-height: min(200px, 30vh);
  }

  .work-modal__body {
    padding-bottom: 16px;
    .form-control,
    .form-select {
      font-size: 16px;
    }
  }

  /* Mesma trava de altura do desktop, no valor de toque do celular. */
  .work-modal__combo > .form-control,
  .work-modal__combo :deep(.ui-input),
  .work-modal__combo > .btn,
  .work-modal__combo > .input-group-text {
    height: var(--control-height-mobile, 48px);
    min-height: var(--control-height-mobile, 48px);
  }

  .work-modal__date-group--interval {
    flex-wrap: wrap;
  }

  .work-modal__date-group--interval > .dropdown-toggle {
    width: 100%;
    justify-content: space-between;
    border-top-left-radius: 5px;
    border-top-right-radius: 5px !important;
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0 !important;
  }

  .work-modal__date-group--interval > .form-control,
  .work-modal__date-group--interval :deep(.ui-input),
  .work-modal__date-group--interval > .input-group-text,
  .work-modal__date-group--interval > .btn:not(.dropdown-toggle) {
    margin-top: -1px;
  }

  .work-modal__date-group--interval > .form-control:first-of-type,
  .work-modal__date-group--interval :deep(.ui-input.work-modal__date-year:first-of-type) {
    border-bottom-left-radius: 5px;
  }

  .work-modal__date-group--interval > .btn:last-child {
    border-bottom-right-radius: 5px;
  }

  .work-modal__date-group--interval > .form-control,
  .work-modal__date-group--interval :deep(.ui-input) {
    max-width: none !important;
    flex: 1 1 0 !important;
    width: 1% !important;
    min-width: 0;
  }

  .work-modal__body .dropdown-menu {
    max-height: min(220px, 40vh);
    overflow-y: auto;
  }
}
</style>
