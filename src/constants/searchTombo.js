/**
 * Busca por número de tombo (inventário do acervo) na busca avançada.
 *
 * Contrato combinado com o backend: GET /api/images?tombo=<texto>, um único
 * valor por busca (uma imagem tem um só tombo). Enquanto o backend não aceitar
 * esse parâmetro em SearchImageRequest, o Laravel o descarta em silêncio e a
 * API devolve o acervo sem filtrar.
 */

// Nome do parâmetro na query-string da URL e da API.
export const TOMBO_QUERY_KEY = "tombo";

export const TOMBO_FIELD_OPTION = {
  value: "tombo",
  label: "Número de tombo",
  placeholder: "Ex: 1234",
};
