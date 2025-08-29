### vpn + script
dockerでvpn繋いだコンテナをnetworkにしてコンテナ建てる
今回はnetwork用は簡易的にexpなんたらvpnのを使ってるけど、vpn繋ぐようなコンテナ作れば多分なんでもいい
プロキシで良くねって感じ

設定
```
個人的に使いそうで作っただけなので設定ファイルとか現状ない
変更すべき箇所は

- basenode/docker-compose.yml
// expなんとかvpnのアクティベーションコード
CODE=ABCDEFGHIJKLMNOP  # アクティベーションコード
// node.js動かすコンテナの実行するコマンド
command: sh -c "sleep 5 && node myip.js"

- create_compose.js
// 使うリージョン
  const location = [
    'jpto',
    'jpos',
    'jpsh',
    'jpyo',
    'sgju',
    'th',
    'ausy',
    'hk2'
  ];
```

仕様
```
node create_compose.js
実行したら "const location" に設定されてるのを上から順番に1個使って
compose_listにbasenodeをコピーしたのが生成されるのでそれをbuildしてcompose upすれば良いだけ

node update_compose.js
実行したら作ったcompose_listのnode_scriptディレクトリでgit pull origin mainを実行してからコンテナ再起動するだけ
例だと使わないけどnode_scriptに別のgitで管理されたスクリプト入れてそっちはそっちで更新したりするのや
```

