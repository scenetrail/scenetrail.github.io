#!/usr/bin/env bash
# 試作品を家の中の LAN から開けるように出す（http://192.168.1.77:8781/）。
# 引用の画像（docs/ui/prototype/quotes → 非公開の置き場）も出るので、インターネットに開かない（ルーターのポート開放をしない）。
# 家の中の IP 以外は 403（serve_lan.py）。二重起動しない。止めるときは logs/prototype.pid の PID だけを kill する。
set -euo pipefail
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
DIR="$ROOT/docs/ui/prototype"
PORT="${PORT:-8781}"
LOG_DIR="$ROOT/logs"
PID_FILE="$LOG_DIR/prototype.pid"
mkdir -p "$LOG_DIR"

[ -f "$DIR/index.html" ] || { echo "試作品がありません（docs/ui ブランチで動かす）: $DIR" >&2; exit 1; }
if [ -f "$PID_FILE" ] && kill -0 "$(cat "$PID_FILE")" 2>/dev/null; then
  echo "もう動いています（PID $(cat "$PID_FILE")）"; exit 0
fi
cd "$DIR"
nohup /usr/bin/python3 "$SCRIPT_DIR/serve_lan.py" --port "$PORT" >> "$LOG_DIR/prototype_$(date +%Y%m%d).log" 2>&1 &
echo $! > "$PID_FILE"
echo "起動しました（PID $!）: http://$(hostname -I | awk '{print $1}'):$PORT/"
