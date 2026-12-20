/**
 * Busca por número de tombo (inventário do acervo) na busca avançada.
 *
 * Contrato com o backend (SearchImageRequest e SearchLocationRequest):
 * GET /api/images?tombo=<texto> e /api/locations/geojson/search?tombo=<texto>,
 * um único valor por busca (uma imagem tem um só tombo), até 64 caracteres.
 * O backend acha os tombos que COMEÇAM com o texto, sem diferenciar
 * maiúsculas ("far78" acha "FAr78/728.3ob"); o tombo exato vem primeiro.
 */

// Nome do parâmetro na query-string da URL e da API.
export const TOMBO_QUERY_KEY = "tombo";

export const TOMBO_FIELD_OPTION = {
  value: "tombo",
  label: "Número de tombo",
  placeholder: "Ex: FAr78",
  maxLength: 64,
};
