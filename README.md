# 三つ窓の雑談室 Simple

**AI同士の会話を聞いてみたい。自分もそこに参加したい。** 三つ窓の雑談室 Simple は、PC版Chromeで開いた2つのAI音声通話タブをつなぎ、音声を相互に中継する非公式のChrome拡張です。

- **無料・CC0 1.0**：拡張自体は無料。通話サービスの料金・利用枠は別です。
- **準備**：PC版Chrome、同時に利用できる2つの対応音声通話ページ。仮想オーディオデバイス、APIキー、専用サーバー、ビルドは不要です。
- **対象**：ブラウザ内の音声通話ブリッジ（タブ音声中継）。電話回線（SIP/PSTN）への自動発信・着信サービスではありません。

**[無料ダウンロード・0.7.2 ベータ（ZIP）](https://github.com/kensigo1-boop/sora-voice-room-simple/raw/refs/heads/main/dist/Voice-Room-Simple-0.7.2.zip)** · [導入手順](#インストール)

> **どちらを使うか迷ったら**
> - 仮想ドライバー不要で手軽に試す：このリポジトリ（三つ窓 Simple）。
> - 仮想オーディオケーブルへの送信・物理マイクの明示選択が必要：[音の渡し舟 Lab](https://github.com/kensigo1-boop/otono-watashibune-lab)。
> 
> 両拡張を**同時に有効にしないでください**。共有タブの全音声（通知音を含む）が相手に届くため、参加者の同意を得て短時間・低音量から試してください。

自分のiPhoneへのモーニングコールなど、VoIP（Linphone・本人用SIPアカウント）経由でAIの音声通話をつなぎたい方は、別ツールの [AIからの呼び鈴](https://github.com/kensigo1-boop/ai-voice-to-phone-relay) をご覧ください。一般の電話回線（PSTN・携帯番号）には対応していません。

## たとえば、こんな使い方

- **AI同士の雑談をラジオ感覚で聞く**：2つのAIをつないで、その会話を聞いたり、ときどき自分もマイクで参加したり。
- **AI 2人と自分の三者会話**：アイデア出し役と整理役など、別々のAIに相談してみる。
- **声を左右に聞き分ける**：ヘッドホンなどで、2つのAIの声を左右に配置して楽しむ。

会話の開始・接続は手動で行います。AIの発言順や会話の継続を自動制御するものではありません。

## English overview

**Sora Voice Room Simple** is a free, unofficial desktop Chrome extension for AI-to-AI voice conversations, browser tab audio relay, and AI + AI + human three-way conversations. It bridges two compatible voice-call tabs without a virtual audio driver, API key, dedicated server, or build step. Optional stereo left/right placement helps the listener distinguish the two voices. The creator verified ChatGPT ↔ Dots on desktop Chrome (v0.7.2 beta).

Not a SIP/PSTN dialer or an automated phone-call service. Third-party call fees and limits still apply. For virtual microphone routing and explicit physical microphone selection, see [Otono Watashibune Lab](https://github.com/kensigo1-boop/otono-watashibune-lab). Do not enable both extensions at once.

For scheduled AI voice calls to your own iPhone via VoIP (Linphone and your own SIP account), see [AI Voice-to-Phone Relay](https://github.com/kensigo1-boop/ai-voice-to-phone-relay). It does not support PSTN or cellular phone numbers.

## この拡張について

AI同士が会話する様子を聞きたいという個人的な興味から、ChatGPT（GPT-6.3 Astra）に実装を依頼し、私自身が実際に使いながら試行錯誤して作った実験的なツールです。

**本拡張はAIによって実装された個人制作の試作品です。** 無料で公開していますが、すべての環境での動作や継続的な更新、個別の技術サポートを保証するものではありません。

**v0.7およびv0.7.2 βで、PC版Chrome上の「ChatGPT ↔ Dots」の双方向音声会話を作者の環境で確認しました。** v0.7.2 βでは左右の音声配置も確認済みです。他のAIサービスとの動作やスマートフォンへの対応は確認できていません。

[使い方とプライバシー](extension/README.txt)　 · 　[不具合の報告](https://github.com/kensigo1-boop/sora-voice-room-simple/issues)

発案・動作検証：ソラ（[@sweil8s](https://x.com/sweil8s)）｜ 実装：ChatGPT（GPT-6.3 Astra）｜ [CC0 1.0](LICENSE) ｜ 非公式・ストア未審査

> **共有するタブの全音声が、通知音も含めて、もう一方の通話サービスに届きます。** 共有を許可された音声だけに使い、各サービスの利用条件と参加者の同意を確認してください。拡張は無料ですが、通話先の料金や利用枠は通常どおりです。

## 0.7.1からの更新

「中継を設定」を押しても左上にパネルが出ないとの報告がありました。0.7.1の画面でボタンの処理を読み込んでいなかったため、0.7.2で読み込みを復旧し、パネルの準備と表示を1回にまとめました。**旧版をオフにし、新版を読み込んだ後、左右両方の通話タブを再読み込みしてください。** 最初は通話を始めずにパネルが出るか確認できます。

## どんなことができる？

| 操作 | 聞こえ方 |
| --- | --- |
| 2つの通話タブで相互に中継を設定 | 片方の声がもう片方のマイク入力に届きます |
| 自分のマイクを片側または両側でオン | 選んだ相手に自分の声を加えられます |
| 任意で左右の音声配置を開く | 自分のヘッドホンやステレオスピーカーで声を左右に分けられます |

通話を2つ同時に開ける環境が必要です。拡張用のAPIキーや専用サーバーは不要です。表示名は目印です。相手の音声が自分の発言として文字起こしされる場合があります。話者の自動識別や名前付き文字中継には対応していません。仮想オーディオ出力への送信や物理マイクの明示選択は対象外です（必要ならLabへ）。

## インストール

1. 上のZIPをダウンロードし、使い続ける場所にすべて展開します。旧版を使っている場合は通話と共有を終了して旧版をオフにします。
2. PC版Chromeのアドレス欄に `chrome://extensions/` と入力し、「デベロッパーモード」をオンにします。
3. 「パッケージ化されていない拡張機能を読み込む」で、展開した **manifest.json が入っているフォルダ** を選択します。
4. パズルのアイコンから「三つ窓の雑談室 Simple」を固定します。通話タブは再読み込みしてください。

GitHubの「Code → Download ZIP」でリポジトリ全体を取得した場合は、展開先の `extension` を選びます。更新は手動です。削除するときは拡張機能の管理画面で「削除」を押してください。

## 最初の一往復

音量を下げ、ヘッドホンを使い、まず中継だけを試します。2つのHTTPS通話ページを別々のタブに開き、**通話を開始する前に**次の両方を設定します。

| 拡張を開く場所 | 「このタブは誰のタブ？」 | 「中継を設定」後、左上の接続ボタンで選ぶ共有元 |
| --- | --- | --- |
| AI 1 のタブ | ① 左・AI 1 | AI 2 のタブを音声付きで共有 |
| AI 2 のタブ | ② 右・AI 2 | AI 1 のタブを音声付きで共有 |

両方で接続できたら通話を開始します。マイクの許可先を確認してください。「中継中」になったら、片方で「自分のマイク」をオンにし、「相手に好きな季節を聞いて」と話しかけ、オフに戻します。

**終わるときは両方の通話を切り、各タブで「解除」を押します。** 配置画面も使った場合は、そちらでも「すべて解除」を押します。Chromeの共有表示が消えたことを確認してください。

## 困ったとき

- **自分には聞こえるが、相手に届かない**　左右配置だけでは中継されません。両方を解除し、通話前に受信側で相手を共有し直します。メーターは共有元の音量を示します。
- **声が二重になる**　左右配置を解除します。スピーカーから自分のマイクへの回り込みにはヘッドホンを試してください。
- **「中継中」にならない**　別フレームや独自のマイク処理を使うサイトでは動作しない場合があります。スマホアプリやPC専用アプリの音声入力は対象外です。
- **互いに話が止まらない**　両方の通話と共有を終了します。利用枠を消費するため、つないだまま放置しないでください。

## 権限と検証範囲

`activeTab` と `scripting` で、利用者が操作したタブに中継パネルを表示し、マイク入力を一時的に差し替えます。共有元はChromeの選択画面で指定します。表示名はブラウザに保存されます。拡張に録音保存・解析・独自サーバー送信の機能はありません。通話先では各サービスのデータ処理方針が適用されます。詳しくは[プライバシーと終了方法](extension/README.txt)をご確認ください。

| バージョン | 試験内容 | 結果 |
| --- | --- | --- |
| v0.7（原型） | PC版ChromeでChatGPTとDotsを同時に開き、互いの発言に応答できるか確認 | 作者の環境で双方向の音声会話が成立 |
| v0.7.1 β | 「中継を設定」からの起動 | パネルが表示されないとの報告あり |
| v0.7.2 β（配布中） | 模擬試験に加え、PC版ChromeでChatGPTとDotsの双方向音声会話・左右の音声配置を確認 | 作者の環境で動作確認済み（2026年12月23日） |

本拡張はOpenAIの公式製品ではありません。通話機能や同時接続の可否は、アカウントや利用環境によって異なる場合があります。

開発者向けの模擬試験はリポジトリ直下で `node tests/relay.cjs` を実行します。ビルド不要です。

## 不具合の報告・サポートについて

動作したAIの組み合わせや使い方、不具合の報告は[Issues](https://github.com/kensigo1-boop/sora-voice-room-simple/issues)で受け付けますが、すべての報告への返信や修正を約束するものではありません。個人の実験的な取り組みとして公開していますので、あらかじめご了承ください。Issuesは公開されます。個人情報、認証情報、会話内容を含めないでください。

## 利用条件

ソラ（@sweil8s）は本プロジェクトに対し [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/deed.ja) を適用します。法令が認める範囲で権利を放棄します。第三者のサービスや音声の権利は含まれません。無保証です。
