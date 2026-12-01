/**
 * Indica se o usuário pode editar os metadados da imagem.
 *
 * Espelha `UpdateImageRequest::authorize` do backend: pode editar quem enviou
 * a imagem ou qualquer membro (admin ou não) do coletivo dono dela.
 * `user.collectives` vem de `/api/me`; `image` é o objeto de `getImageDetails`.
 *
 * Aceitar/rejeitar sugestões continua restrito a quem enviou a imagem:
 * para isso, compare direto com `image.uploader.id`.
 */
export function canEditImage(user, image) {
  if (!user || !image) return false;
  if (user.id === image.uploader?.id) return true;

  const collectiveId = image.collective?.id;
  return (
    !!collectiveId &&
    Array.isArray(user.collectives) &&
    user.collectives.some((collective) => collective.id === collectiveId)
  );
}
