task管理API
# tasksデータモデル
-tasks
"id": "1", 
 "title":"買い物",
 "done":"true flse"
 "userId:"1"
 "createdAt":"2026-03-12"

 -users

 "id": 1,
  "name": "Taro",
  "email": "taro@example.com",
  "password": "passw0rd"
  "createdAt": "2026-02-19

   

# エンドポイント一覧

# tasks

目的　　　　　メソッド　　　パス
一覧　　　 　 GET　　　　　`/tasks`
詳細         GET          `/tasks/:id`
作成         POST          `/users`
更新         PUT　　　　　　`/tasks/:id`
削除         DELETE         `/tasks/id`

# users

目的　　　　　メソッド　　　パス
一覧　　　　 GET　　　　　`/tasks`
一件取得     GET          `/tasks/:id`
作成         POST          `/users`
更新         PUT　　　　　　`/tasks/:id`
削除         DELETE         `/tasks/id`



#　レスポンス例

{
  "items": [
    { "id": 1, "name": "Taro", "email": "taro@example.com", "createdAt": "..." }
  ],
  "page": 1,
  "limit": 20,
  "total": 1
}

#　エラー形式
例
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "email is required",
    "details": [
      { "field": "email", "reason": "required" }
    ]
  }
}


#　ステータスコード方針

ケース	　　　　　　　　　　ステータス
一覧/詳細取得成功	　　　　200
作成成功	　　　　　　　　201
更新成功（返すデータあり）	200
削除成功（返すデータなし）	204
入力ミス	　　　　　　　　400
未認証	　　　　　　　　　　401
権限なし	　　　　　　　　403
対象なし	　　　　　　　　404
想定外	　　　　　　　　　　500


# 環境構築

## ①npmの初期化
``` bash
npm init -y
```

## ②依存関係インストール
- ExpressとPrismaClientの導入
``` bash
npm install express @prisma/client
```
## ③開発依存
``` bash
npm install -D prisma typescript ts-node-dev @types/node @types/express
```

## ④TypeScript設定生成
``` bash
npx tsc --init
```
## ⑤Prisma初期化
``` bash
npx prisma init
```


# 動作確認

### サーバー起動
``` bash
npm run dev
```

### 該当エンドポイントを叩く
``` bash
curl xxxxxxxxxxxxxxxxxx
```

### テスト
``` bash
npm run test
```