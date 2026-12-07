import type { ExitReasonType, ExitScreenContent } from "./CustomExitScreen";

type ExitPresentation = ExitScreenContent & {
  status: string;
  tone: "complete" | "notice" | "error";
};

const normalExit: ExitPresentation = {
  status: "退出完了",
  tone: "complete",
  title: "またここで、\nお会いしましょう",
  message:
    "ご参加ありがとうございました。もう一度参加したくなったら、このページからルームに戻れます。",
  buttonLabel: "ルームに戻る",
};

export const exitPresentation: Record<ExitReasonType, ExitPresentation> = {
  exited: normalExit,
  left: normalExit,
  closed: {
    status: "ルーム終了",
    tone: "notice",
    title: "ルームが\n終了しました",
    message: "このルームでのセッションは終了しました。ご参加ありがとうございました。",
    buttonLabel: "トップページへ戻る",
  },
  denied: {
    status: "入室制限",
    tone: "notice",
    title: "このルームには入室できません",
    message: "入室権限が必要です。参加については、ルームの管理者にお問い合わせください。",
    buttonLabel: "トップページへ戻る",
  },
  kicked: {
    status: "管理者による退出",
    tone: "notice",
    title: "ルームから\n退出しました",
    message:
      "管理者によりルームから退出しました。再入室が必要な場合は、ルームの管理者にお問い合わせください。",
    buttonLabel: "トップページへ戻る",
  },
  connectError: {
    status: "接続エラー",
    tone: "error",
    title: "ルームに接続\nできませんでした",
    message: "インターネット接続を確認してから、もう一度お試しください。",
    buttonLabel: "再接続する",
  },
  sceneError: {
    status: "読み込みエラー",
    tone: "error",
    title: "シーンの読み込みに\n失敗しました",
    message: "3Dシーンの読み込みに失敗しました。ページを再読み込みして、もう一度お試しください。",
    buttonLabel: "再読み込みする",
  },
};
