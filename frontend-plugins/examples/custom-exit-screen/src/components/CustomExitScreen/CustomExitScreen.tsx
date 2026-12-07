import { useId } from "react";
import type React from "react";

import styles from "./CustomExitScreen.module.css";
import { exitPresentation } from "./exitPresentation";

export const ExitReason = {
  exited: "exited",
  closed: "closed",
  denied: "denied",
  kicked: "kicked",
  left: "left",
  connectError: "connectError",
  sceneError: "sceneError",
} as const;

export type ExitReasonType = (typeof ExitReason)[keyof typeof ExitReason];

export type ExitScreenContent = {
  title: string;
  message: string;
  buttonLabel: string;
  buttonUrl?: string;
};

export type ExitScreenContentByReason = Record<ExitReasonType, ExitScreenContent>;

export type CustomExitScreenProps = {
  reason: ExitReasonType;
  contentByReason: ExitScreenContentByReason;
  onPrimaryAction: () => void;
  logoUrl?: string;
};

export const mfMeta = {
  type: "CustomExitScreen",
  contractVersion: 1,
  supportedReasons: [
    "exited",
    "closed",
    "denied",
    "kicked",
    "left",
    "connectError",
    "sceneError",
  ] as const,
};

export const CustomExitScreen: React.FC<CustomExitScreenProps> = ({
  reason,
  contentByReason,
  onPrimaryAction,
}) => {
  const titleId = useId();
  const messageId = useId();
  const presentation = exitPresentation[reason];
  // Access restrictions may specify a custom notice and sign-in destination.
  const content = reason === ExitReason.denied ? contentByReason.denied : presentation;
  const title = content.title.replace(/。+(?=\s*$)/u, "");
  const message = content.message.trim() ? content.message : presentation.message;

  return (
    <div className={styles.screen} data-reason={reason} lang="ja">
      <div className={styles.panel}>
        <section
          className={styles.card}
          data-tone={presentation.tone}
          aria-labelledby={titleId}
          aria-describedby={message ? messageId : undefined}
        >
          <div className={styles.content}>
            <div className={styles.copy}>
              <p className={styles.status}>{presentation.status}</p>
              <h2 id={titleId} className={styles.title}>
                {title.split(/([\p{Script=Katakana}ー]{2,})/u).map((part, index) =>
                  index % 2 === 0 ? (
                    part
                  ) : (
                    <span key={index} className={styles.titleWord}>
                      {part}
                    </span>
                  ),
                )}
              </h2>
              {message && (
                <p id={messageId} className={styles.message}>
                  {message}
                </p>
              )}
            </div>
            <button className={styles.button} type="button" onClick={onPrimaryAction}>
              {content.buttonLabel}
              <span className={styles.arrow} aria-hidden="true" />
            </button>
          </div>
          <div className={styles.art} aria-hidden="true" />
        </section>
      </div>
    </div>
  );
};

export default CustomExitScreen;
