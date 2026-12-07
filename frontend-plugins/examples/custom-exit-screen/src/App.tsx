import { useState } from "react";

import styles from "./App.module.css";
import { CustomExitScreen, ExitReason } from "./components/CustomExitScreen";
import type { ExitReasonType } from "./components/CustomExitScreen";
import exitStyles from "./components/CustomExitScreen/CustomExitScreen.module.css";
import { exitPresentation } from "./components/CustomExitScreen/exitPresentation";

const reasonLabels: Record<ExitReasonType, string> = {
  exited: "退出（フォールバック）",
  left: "通常退出",
  closed: "ルーム終了",
  denied: "入室制限",
  kicked: "管理者による退出",
  connectError: "接続エラー",
  sceneError: "読み込みエラー",
};

const signInNotice = {
  title: "入室にはログインが必要です",
  message: "ルームへの参加を続けるには、アカウントにログインしてください。",
  buttonLabel: "ログインする",
};

export const App = () => {
  const [reason, setReason] = useState<ExitReasonType>(ExitReason.left);
  const [signedIn, setSignedIn] = useState(false);
  const [actionTested, setActionTested] = useState(false);

  const contentByReason = {
    ...exitPresentation,
    denied: signedIn ? { ...exitPresentation.denied, message: "" } : signInNotice,
  };

  return (
    <div className={`${styles.page} ${exitStyles.backdrop}`}>
      <header className={styles.header}>
        <h1>退出画面プレビュー</h1>
      </header>
      <main className={styles.preview}>
        <CustomExitScreen
          reason={reason}
          contentByReason={contentByReason}
          onPrimaryAction={() => setActionTested(true)}
        />
      </main>
      <footer className={styles.footer}>
        <div className={styles.controls}>
          <label className={styles.field}>
            退出理由
            <select
              value={reason}
              onChange={(event) => {
                setReason(event.target.value as ExitReasonType);
                setActionTested(false);
              }}
            >
              {Object.values(ExitReason).map((key) => (
                <option key={key} value={key}>
                  {reasonLabels[key]}
                </option>
              ))}
            </select>
          </label>
          {reason === ExitReason.denied && (
            <label className={styles.toggle}>
              <input
                type="checkbox"
                checked={signedIn}
                onChange={(event) => {
                  setSignedIn(event.target.checked);
                  setActionTested(false);
                }}
              />
              ログイン済み
            </label>
          )}
        </div>
        <p className={styles.feedback} role="status">
          {actionTested ? "プレビューでボタンの動作を確認しました。" : ""}
        </p>
      </footer>
    </div>
  );
};
