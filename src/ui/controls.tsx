import { Button, Modal } from "@deepseek-ai/dsh-client-ui-primitives/client";
import type { WorkBuddyTranslate } from "./labels.ts";
import css from "./controls.module.css";

export interface ConfirmRequest {
  /** Localized sentence stating the consequence. */
  message: string;
  /** Action requested by the affirmative button. */
  confirmLabel: string;
  /** Called only after the user accepts the dialog. */
  onConfirm: () => void;
}

/**
 * Shared confirmation dialog backed by the DSH Modal primitive. The render site
 * owns the localized name for the confirming action.
 */
export function ConfirmDialog({ t, request, onClose }: {
  t: WorkBuddyTranslate;
  request: ConfirmRequest | null;
  onClose: () => void;
}) {
  return (
    <Modal
      open={request !== null}
      onClose={onClose}
      title={t("confirm.title")}
      closeLabel={t("confirm.cancel")}
      description={request?.message}
      footer={request === null ? undefined : (
        <>
          <Button variant="outline" data-modal-autofocus onClick={onClose}>{t("confirm.cancel")}</Button>
          <Button variant="outline" className={css.confirmDanger} onClick={() => { request.onConfirm(); onClose(); }}>
            {request.confirmLabel}
          </Button>
        </>
      )}
    />
  );
}
